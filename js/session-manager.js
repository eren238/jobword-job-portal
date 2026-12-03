/**
 * RemotelyAligned Session & Account Manager
 * Strict 3-Portal Isolation: Candidate (client/), Recruiter (recruiter/), Administrator (admin/)
 * Each portal maintains its own independent authentication session and access guards.
 */

const DEFAULT_PORTAL_USERS = [
  {
    id: "usr-candidate-1",
    name: "Alexander Vance",
    email: "alexander.vance@executive.io",
    password: "SecurePass2026!",
    role: "candidate",
    company: "",
    title: "Cloud Architect & SRE Lead",
    avatar: "AV",
    createdAt: "2026-01-15T10:00:00Z"
  },
  {
    id: "usr-employer-1",
    name: "Claire Beaumont",
    email: "recruiting@apexglobal.tech",
    password: "EmployerPass2026!",
    role: "employer",
    company: "Apex Global Technologies",
    title: "VP of Executive Talent Acquisition",
    avatar: "CB",
    createdAt: "2026-02-01T10:00:00Z"
  },
  {
    id: "usr-admin-1",
    name: "Director Marcus Sterling",
    email: "admin@remotelyaligned.com",
    password: "AdminPass2026!",
    role: "admin",
    company: "RemotelyAligned",
    title: "Managing Director of Operations",
    avatar: "MS",
    createdAt: "2026-01-01T08:00:00Z"
  }
];

const SessionManager = {
  USERS_KEY: "remotelyaligned_users_v2",
  SESSION_KEYS: {
    candidate: "remotelyaligned_candidate_session",
    employer: "remotelyaligned_recruiter_session",
    recruiter: "remotelyaligned_recruiter_session",
    admin: "remotelyaligned_admin_session"
  },

  getPortalContext() {
    if (typeof window === "undefined") return "candidate";
    const p = window.location.pathname.toLowerCase();
    if (p.includes("/admin/")) return "admin";
    if (p.includes("/recruiter/")) return "recruiter";
    return "candidate";
  },

  getRoleForPortal(portal) {
    if (portal === "admin") return "admin";
    if (portal === "recruiter" || portal === "employer") return "employer";
    return "candidate";
  },

  getSessionKey(portal = null) {
    const ctx = portal || this.getPortalContext();
    return this.SESSION_KEYS[ctx] || this.SESSION_KEYS.candidate;
  },

  getUsers() {
    try {
      const raw = localStorage.getItem(this.USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    localStorage.setItem(this.USERS_KEY, JSON.stringify(DEFAULT_PORTAL_USERS));
    return [...DEFAULT_PORTAL_USERS];
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    return users;
  },

  findUserByEmail(email, expectedRole = null) {
    if (!email) return null;
    const lower = email.trim().toLowerCase();
    const account = this.getUsers().find(u => u.email.toLowerCase() === lower) || null;
    if (!account) return null;
    if (expectedRole && account.role !== expectedRole) return null;
    return account;
  },

  computeAvatar(name) {
    const words = (name || "RA").trim().split(/\s+/);
    if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
    return (name || "RA").substring(0, 2).toUpperCase();
  },

  authenticate(email, password, portalRole = null) {
    const expectedRole = portalRole ? this.getRoleForPortal(portalRole) : this.getRoleForPortal(this.getPortalContext());
    const cleanEmail = (email || "").trim().toLowerCase();

    if (!cleanEmail || !password) {
      return { success: false, message: "Please enter both your email address and password." };
    }

    const users = this.getUsers();
    const account = users.find(u => u.email.toLowerCase() === cleanEmail && u.role === expectedRole);

    if (!account) {
      return {
        success: false,
        message: "Invalid credentials or account not registered for this portal."
      };
    }

    if (account.password !== password) {
      return {
        success: false,
        message: "Incorrect password. Please try again or use Forgot Password to reset your credentials."
      };
    }

    const sessionUser = {
      isLoggedIn: true,
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      company: account.company || "",
      title: account.title || "",
      avatar: account.avatar || this.computeAvatar(account.name),
      token: "ra_jwt_" + Date.now(),
      loggedInAt: new Date().toISOString()
    };

    const sessionKey = this.getSessionKey(expectedRole);
    localStorage.setItem(sessionKey, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  },

  registerUser({ name, email, password, role = "candidate", company = "", title = "" }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanName = (name || "").trim();

    if (!cleanName || !cleanEmail || !password) {
      return { success: false, message: "All required registration fields must be completed." };
    }

    if (password.length < 8) {
      return { success: false, message: "Password must be at least 8 characters long." };
    }

    // Strict portal isolation: Candidate registration only creates candidate; Recruiter registration only creates employer
    const safeRole = role === "employer" || role === "recruiter" ? "employer" : "candidate";
    const users = this.getUsers();

    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: "An account with this email address already exists. Please sign in instead." };
    }

    const newAccount = {
      id: "usr-" + Date.now(),
      name: cleanName,
      email: cleanEmail,
      password: password,
      role: safeRole,
      company: safeRole === "employer" ? (company.trim() || "Verified Employer") : "",
      title: title.trim() || (safeRole === "employer" ? "Talent Acquisition Lead" : "Candidate Member"),
      avatar: this.computeAvatar(cleanName),
      createdAt: new Date().toISOString()
    };

    users.push(newAccount);
    this.saveUsers(users);

    if (safeRole === "employer" && company.trim() && typeof CompanyStorage !== "undefined") {
      CompanyStorage.addCompany({ name: company.trim() });
    }

    const sessionUser = {
      isLoggedIn: true,
      id: newAccount.id,
      name: newAccount.name,
      email: newAccount.email,
      role: newAccount.role,
      company: newAccount.company,
      title: newAccount.title,
      avatar: newAccount.avatar,
      token: "ra_jwt_" + Date.now(),
      loggedInAt: new Date().toISOString()
    };

    localStorage.setItem(this.getSessionKey(safeRole), JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  },

  updatePassword(email, newPassword, expectedRole = null) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const users = this.getUsers();
    const idx = users.findIndex(u =>
      u.email.toLowerCase() === cleanEmail && (!expectedRole || u.role === expectedRole)
    );
    if (idx === -1) return false;
    users[idx].password = newPassword;
    this.saveUsers(users);
    return true;
  },

  getCurrentUser(portal = null) {
    try {
      const ctx = portal || this.getPortalContext();
      const expectedRole = this.getRoleForPortal(ctx);
      const raw = localStorage.getItem(this.getSessionKey(ctx));
      if (!raw) return null;
      const user = JSON.parse(raw);
      if (user && user.isLoggedIn && user.role === expectedRole) {
        return user;
      }
      return null;
    } catch (e) {
      return null;
    }
  },

  isLoggedIn(portal = null) {
    const user = this.getCurrentUser(portal);
    return !!(user && user.isLoggedIn);
  },

  isAdmin() {
    return this.isLoggedIn("admin");
  },

  isRecruiter() {
    return this.isLoggedIn("recruiter");
  },

  logout(redirectTarget = null) {
    const ctx = this.getPortalContext();
    localStorage.removeItem(this.getSessionKey(ctx));
    // Also clean legacy shared session key if present
    localStorage.removeItem("remotelyaligned_session_user");
    localStorage.removeItem("jobword_session_user");

    window.location.href = redirectTarget || "login.html";
  },

  // Strict Route Guards (Never cross portals!)
  requireCandidate() {
    const user = this.getCurrentUser("candidate");
    if (!user || !user.isLoggedIn || user.role !== "candidate") {
      if (document.documentElement) document.documentElement.style.display = "none";
      const currentUrl = encodeURIComponent(window.location.href);
      window.location.replace(`login.html?redirect=${currentUrl}&reason=auth_required`);
      return false;
    }
    return true;
  },

  requireRecruiter() {
    const user = this.getCurrentUser("recruiter");
    if (!user || !user.isLoggedIn || user.role !== "employer") {
      if (document.documentElement) document.documentElement.style.display = "none";
      const currentUrl = encodeURIComponent(window.location.href);
      window.location.replace(`login.html?redirect=${currentUrl}&reason=recruiter_required`);
      return false;
    }
    return true;
  },

  requireAdmin() {
    const user = this.getCurrentUser("admin");
    if (!user || !user.isLoggedIn || user.role !== "admin") {
      if (document.documentElement) document.documentElement.style.display = "none";
      const currentUrl = encodeURIComponent(window.location.href);
      window.location.replace(`login.html?redirect=${currentUrl}&reason=admin_required`);
      return false;
    }
    return true;
  },

  requireAuth(requiredRole = null) {
    if (requiredRole === "admin") return this.requireAdmin();
    if (requiredRole === "employer" || requiredRole === "recruiter") return this.requireRecruiter();
    return this.requireCandidate();
  },

  syncNavbars() {
    const ctx = this.getPortalContext();
    const user = this.getCurrentUser(ctx);
    const navActions = document.querySelectorAll(".nav-actions");
    const topBarRights = document.querySelectorAll(".top-bar-right");

    // 1. Sync Candidate Portal Navigation (Zero links to Recruiter or Admin portals!)
    if (ctx === "candidate") {
      navActions.forEach(container => {
        if (!user) {
          container.innerHTML = `
            <a href="login.html" class="btn btn-outline btn-sm">Sign In</a>
            <a href="register.html" class="btn btn-primary btn-sm">Get Started</a>
          `;
        } else {
          container.innerHTML = `
            <div class="user-nav-profile" style="display: flex; align-items: center; gap: 0.75rem;">
              <a href="dashboard.html" class="user-nav-badge" style="display: flex; align-items: center; gap: 0.5rem; text-decoration: none; color: var(--primary-900, #0f1c3f); font-weight: 600; font-size: 0.875rem;">
                <div class="user-nav-avatar" style="width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #1e3a8a 0%, #12959f 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; box-shadow: 0 2px 6px rgba(18, 149, 159, 0.3);">
                  ${user.avatar}
                </div>
                <span class="user-nav-name" style="max-width: 140px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${user.name}</span>
              </a>
              <button type="button" class="btn btn-outline btn-sm logout-btn" onclick="SessionManager.logout()" style="padding: 0.3rem 0.65rem; font-size: 0.775rem;">
                Sign Out
              </button>
            </div>
          `;
        }
      });

      topBarRights.forEach(bar => {
        if (!user) {
          bar.innerHTML = `
            <a href="jobs.html">Browse Jobs</a>
            <a href="dashboard.html">Candidate Dashboard</a>
            <a href="login.html">Sign In</a>
          `;
        } else {
          bar.innerHTML = `
            <span>Signed in as <strong>${user.name}</strong></span>
            <a href="dashboard.html">My Dashboard</a>
            <a href="#" onclick="event.preventDefault(); SessionManager.logout();" style="color: #f87171;">Sign Out</a>
          `;
        }
      });

      document.querySelectorAll(".nav-menu a").forEach(link => {
        if (link.textContent.trim().toLowerCase() === "dashboard" && !user) {
          link.href = "login.html?redirect=dashboard.html&reason=auth_required";
        }
      });
    }

    // 2. Sync Recruiter Portal Navigation (Standalone Recruiter portal)
    if (ctx === "recruiter") {
      navActions.forEach(container => {
        if (!user) {
          container.innerHTML = `
            <a href="login.html" class="btn btn-outline btn-sm">Recruiter Sign In</a>
            <a href="register.html" class="btn btn-primary btn-sm">Register Firm</a>
          `;
        } else {
          container.innerHTML = `
            <div class="user-nav-profile" style="display: flex; align-items: center; gap: 0.75rem;">
              <a href="post-job.html" class="btn btn-primary btn-sm">+ Post a Job</a>
              <a href="dashboard.html" class="user-nav-badge" style="display: flex; align-items: center; gap: 0.5rem; text-decoration: none; color: var(--primary-900, #0f1c3f); font-weight: 600; font-size: 0.875rem;">
                <div class="user-nav-avatar" style="width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #1e3a8a 0%, #0284c7 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700;">
                  ${user.avatar}
                </div>
                <span class="user-nav-name">${user.name}</span>
              </a>
              <button type="button" class="btn btn-outline btn-sm" onclick="SessionManager.logout()" style="padding: 0.3rem 0.65rem; font-size: 0.775rem;">Sign Out</button>
            </div>
          `;
        }
      });
    }

    // 3. Sync Admin Portal Navigation (Standalone Admin portal)
    if (ctx === "admin" && user) {
      topBarRights.forEach(bar => {
        bar.innerHTML = `
          <span>Signed in as <strong>${user.name}</strong> (ADMIN)</span>
          <a href="post-job.html">+ Add Requisition</a>
          <a href="#" onclick="event.preventDefault(); SessionManager.logout();" style="color: #f87171;">Sign Out</a>
        `;
      });
    }
  }
};

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    SessionManager.syncNavbars();
  });
}
