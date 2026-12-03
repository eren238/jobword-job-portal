/**
 * RemotelyAligned Session & Account Manager
 * Real credential authentication, user registration, password recovery persistence, and route guarding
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
  SESSION_KEY: "remotelyaligned_session_user",
  USERS_KEY: "remotelyaligned_users_v2",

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

  findUserByEmail(email) {
    if (!email) return null;
    const lower = email.trim().toLowerCase();
    return this.getUsers().find(u => u.email.toLowerCase() === lower) || null;
  },

  computeAvatar(name) {
    const words = (name || "RA").trim().split(/\s+/);
    if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
    return (name || "RA").substring(0, 2).toUpperCase();
  },

  authenticate(email, password, selectedRole = "candidate") {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { success: false, message: "Please enter both your corporate email and password." };
    }

    const users = this.getUsers();
    const account = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!account) {
      return {
        success: false,
        message: "No account found with this email address. Please verify or create a new account."
      };
    }

    if (account.password !== password) {
      return {
        success: false,
        message: "Incorrect password. Please try again or use Forgot Password to reset your credentials."
      };
    }

    if (selectedRole && account.role !== selectedRole) {
      const roleLabels = { candidate: "Candidate", employer: "Recruiter", admin: "Administrator" };
      return {
        success: false,
        message: `This account is registered as ${roleLabels[account.role] || account.role}. Switch to the ${roleLabels[account.role]} tab to sign in.`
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

    localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionUser));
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

    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: "An account with this email address already exists. Please sign in instead." };
    }

    // Only candidate or employer can self-register
    const safeRole = role === "employer" ? "employer" : "candidate";

    const newAccount = {
      id: "usr-" + Date.now(),
      name: cleanName,
      email: cleanEmail,
      password: password,
      role: safeRole,
      company: safeRole === "employer" ? (company.trim() || "Verified Employer") : "",
      title: title.trim() || (safeRole === "employer" ? "Talent Acquisition Lead" : "Executive Candidate"),
      avatar: this.computeAvatar(cleanName),
      createdAt: new Date().toISOString()
    };

    users.push(newAccount);
    this.saveUsers(users);

    // If employer registered a new company, register in CompanyStorage if available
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

    localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  },

  updatePassword(email, newPassword) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const users = this.getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === cleanEmail);
    if (idx === -1) return false;
    users[idx].password = newPassword;
    this.saveUsers(users);
    return true;
  },

  // Backward-compatible direct login helper if invoked externally
  login(email, password, role = "candidate") {
    const res = this.authenticate(email, password, role);
    if (res.success) return res.user;
    return null;
  },

  getCurrentUser() {
    try {
      const raw = localStorage.getItem(this.SESSION_KEY);
      if (!raw) return null;
      const user = JSON.parse(raw);
      if (user && user.isLoggedIn) return user;
      return null;
    } catch (e) {
      return null;
    }
  },

  isLoggedIn() {
    const user = this.getCurrentUser();
    return !!(user && user.isLoggedIn);
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return !!(user && user.isLoggedIn && user.role === "admin");
  },

  logout(redirectTarget = null) {
    localStorage.removeItem(this.SESSION_KEY);
    const isInAdmin = window.location.pathname.includes("/admin/");
    const defaultRedirect = isInAdmin ? "../client/login.html" : "login.html";
    window.location.href = redirectTarget || defaultRedirect;
  },

  // Route guard for protected candidate / employer / admin pages
  requireAuth(requiredRole = null) {
    const user = this.getCurrentUser();
    const isInAdmin = window.location.pathname.includes("/admin/");
    const loginPath = isInAdmin ? "../client/login.html" : "login.html";

    if (!user || !user.isLoggedIn) {
      if (document.documentElement) {
        document.documentElement.style.display = "none";
      }
      const currentUrl = encodeURIComponent(window.location.href);
      const roleParam = requiredRole ? `&role=${requiredRole}` : "";
      window.location.replace(`${loginPath}?redirect=${currentUrl}${roleParam}&reason=auth_required`);
      return false;
    }

    if (requiredRole === "admin" && user.role !== "admin") {
      if (document.documentElement) {
        document.documentElement.style.display = "none";
      }
      window.location.replace(`${loginPath}?role=admin&reason=admin_required`);
      return false;
    }

    // Employers and Admins can both access employer post-job page
    if (requiredRole === "employer" && user.role !== "employer" && user.role !== "admin") {
      if (document.documentElement) {
        document.documentElement.style.display = "none";
      }
      const currentUrl = encodeURIComponent(window.location.href);
      window.location.replace(`${loginPath}?redirect=${currentUrl}&role=employer&reason=employer_required`);
      return false;
    }

    return true;
  },

  requireAdmin() {
    return this.requireAuth("admin");
  },

  syncNavbars() {
    const user = this.getCurrentUser();
    const navActions = document.querySelectorAll(".nav-actions");
    const topBarRights = document.querySelectorAll(".top-bar-right");
    const isInAdmin = window.location.pathname.includes("/admin/");

    navActions.forEach(container => {
      if (!user || !user.isLoggedIn) {
        container.innerHTML = `
          <a href="${isInAdmin ? '../client/login.html' : 'login.html'}" class="btn btn-outline btn-sm">Sign In</a>
          <a href="${isInAdmin ? '../client/register.html' : 'register.html'}" class="btn btn-primary btn-sm">Get Started</a>
        `;
      } else {
        const targetDash = user.role === "admin"
          ? (isInAdmin ? "dashboard.html" : "../admin/dashboard.html")
          : (isInAdmin ? "../client/dashboard.html" : "dashboard.html");

        const postJobBtn = (user.role === "employer" || user.role === "admin")
          ? `<a href="${isInAdmin ? 'post-job.html' : 'post-job.html'}" class="btn btn-primary btn-sm">+ Post a Job</a>`
          : "";

        container.innerHTML = `
          <div class="user-nav-profile" style="display: flex; align-items: center; gap: 0.75rem;">
            ${postJobBtn}
            <a href="${targetDash}" class="user-nav-badge" style="display: flex; align-items: center; gap: 0.5rem; text-decoration: none; color: var(--primary-900, #0f1c3f); font-weight: 600; font-size: 0.875rem;">
              <div class="user-nav-avatar" style="width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #1e3a8a 0%, #12959f 100%); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; box-shadow: 0 2px 6px rgba(18, 149, 159, 0.3);">
                ${user.avatar}
              </div>
              <span class="user-nav-name" style="max-width: 130px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${user.name}</span>
            </a>
            <button type="button" class="btn btn-outline btn-sm logout-btn" onclick="SessionManager.logout()" style="padding: 0.3rem 0.65rem; font-size: 0.775rem;">
              Sign Out
            </button>
          </div>
        `;
      }
    });

    topBarRights.forEach(bar => {
      if (!user || !user.isLoggedIn) {
        bar.innerHTML = `
          <a href="${isInAdmin ? '../client/post-job.html' : 'post-job.html'}">For Employers</a>
          <a href="${isInAdmin ? '../client/dashboard.html' : 'dashboard.html'}">Candidate Portal</a>
          <a href="${isInAdmin ? '../client/login.html?role=admin' : 'login.html?role=admin'}" style="color: #60a5fa; font-weight: 700;">⚙ Admin Console</a>
          <a href="${isInAdmin ? '../client/login.html' : 'login.html'}">Sign In</a>
        `;
      } else {
        const isAdm = user.role === "admin";
        const roleTag = user.role === "employer" ? "RECRUITER" : user.role.toUpperCase();
        bar.innerHTML = `
          <span>Signed in as <strong>${user.name}</strong> (${roleTag})</span>
          ${isAdm
            ? `<a href="${isInAdmin ? 'dashboard.html' : '../admin/dashboard.html'}" style="color: #60a5fa; font-weight: 700;">Admin Console</a>`
            : `<a href="${isInAdmin ? '../client/dashboard.html' : 'dashboard.html'}">My Dashboard</a>`}
          <a href="#" onclick="event.preventDefault(); SessionManager.logout();" style="color: #f87171;">Sign Out</a>
        `;
      }
    });

    const menuLinks = document.querySelectorAll(".nav-menu a");
    menuLinks.forEach(link => {
      const txt = link.textContent.trim().toLowerCase();
      if (txt === "dashboard" && (!user || !user.isLoggedIn)) {
        link.href = isInAdmin ? "../client/login.html?redirect=dashboard.html" : "login.html?redirect=dashboard.html";
      }
    });
  }
};

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    SessionManager.syncNavbars();
  });
}
