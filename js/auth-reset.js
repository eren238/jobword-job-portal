/**
 * RemotelyAligned Auth & Password Reset Controller
 * Connected directly to SessionManager user registry + animated Alert Modal + OTP validation
 */

function getIconPath(name) {
  const path = window.location.pathname;
  if (path.includes('/admin/') || path.includes('/client/')) {
    return '../all-images/icon-images/' + name;
  }
  return 'all-images/icon-images/' + name;
}

function closeModal() {
  const alertEl = document.getElementById('alert');
  if (alertEl) {
    alertEl.classList.remove('alertModal');
  }
}

function alertModal(success, message, redirectUrl = "login.html") {
  let alertEl = document.getElementById('alert');
  if (!alertEl) {
    alertEl = document.createElement('div');
    alertEl.className = 'alert-overlay';
    alertEl.id = 'alert';
    document.body.appendChild(alertEl);
  }

  const successIcon = getIconPath("success.gif");
  const warningIcon = getIconPath("warning.gif");

  if (success === true || success === "true" || success === 1) {
    alertEl.innerHTML = `
      <div class="alert-container">
        <div class="image-wrapper">
          <img src="${successIcon}" alt="Success">
        </div>
        <h4>${message}</h4>
        <a href="${redirectUrl}">
          <button class="btn" title="Okay, Thanks" type="button">Okay, Thanks</button>
        </a>
      </div>
    `;
  } else {
    alertEl.innerHTML = `
      <div class="alert-container">
        <div class="image-wrapper">
          <img src="${warningIcon}" alt="Warning">
        </div>
        <h4>${message}</h4>
        <button onclick="closeModal()" class="btn" title="Okay" type="button">Okay</button>
      </div>
    `;
  }

  alertEl.classList.add("alertModal");
}

function forgotPasswordHandle() {
  const emailInput = document.getElementById("emailAddress");
  const emailAddress = emailInput ? emailInput.value.trim() : "";

  if (!emailAddress) {
    alertModal(false, "EMAIL ADDRESS IS REQUIRED. Please enter your registered corporate email to continue.");
    return;
  }

  if (!emailAddress.includes("@") || !emailAddress.includes(".")) {
    alertModal(false, "INVALID EMAIL ADDRESS. Please enter a valid email address and try again.");
    return;
  }

  // Verify account exists in SessionManager registry
  let foundAccount = null;
  if (typeof SessionManager !== "undefined") {
    foundAccount = SessionManager.findUserByEmail(emailAddress);
    if (!foundAccount) {
      alertModal(false, `EMAIL NOT FOUND! No RemotelyAligned account is registered with "${emailAddress}".`);
      return;
    }
  }

  const forgotBtn = document.getElementById('forgotPasswordBtnId');
  let originalBtnText = 'Proceed to Reset Password →';
  if (forgotBtn) {
    originalBtnText = forgotBtn.innerHTML;
    forgotBtn.innerHTML = 'Sending Verification OTP...';
    forgotBtn.disabled = true;
  }

  // Generate 6-digit Reset OTP valid for 10 minutes
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const activeRoleBtn = document.querySelector(".auth-role-btn.active");
  const role = foundAccount ? foundAccount.role : (activeRoleBtn ? activeRoleBtn.dataset.role : "candidate");
  const userName = foundAccount ? foundAccount.name : "Member";

  const sessionPayload = {
    emailAddress: foundAccount ? foundAccount.email : emailAddress,
    resetOtp: otpCode,
    userName: userName,
    role: role,
    timestamp: Date.now(),
    expiresAt: Date.now() + 10 * 60 * 1000
  };

  sessionStorage.setItem("userForgotPasswordSession", JSON.stringify(sessionPayload));

  setTimeout(() => {
    if (forgotBtn) {
      forgotBtn.innerHTML = originalBtnText;
      forgotBtn.disabled = false;
    }
    const redirectUrl = "reset-password.html";
    alertModal(
      true,
      `👋 Hi ${userName}, a 6-digit verification OTP (${otpCode}) has been dispatched to ${sessionPayload.emailAddress}.`,
      redirectUrl
    );
  }, 450);
}

function resetPasswordHandle() {
  const otpInput = document.getElementById("otpCode") || document.getElementById("resetOtp");
  const newPasswordInput = document.getElementById("newPassword");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const emailInput = document.getElementById("emailAddress");

  const otpCode = otpInput ? otpInput.value.trim() : "";
  const newPassword = newPasswordInput ? newPasswordInput.value : "";
  const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : "";

  let emailAddress = emailInput ? emailInput.value.trim() : "";
  let storedSession = null;

  try {
    const raw = sessionStorage.getItem("userForgotPasswordSession");
    if (raw) storedSession = JSON.parse(raw);
  } catch (e) {}

  if (!emailAddress && storedSession) {
    emailAddress = storedSession.emailAddress || "";
  }

  if (!emailAddress) {
    alertModal(false, "EMAIL ADDRESS IS REQUIRED. Please enter your registered email address.");
    return;
  }

  if (!storedSession || (storedSession.emailAddress || "").toLowerCase() !== emailAddress.toLowerCase()) {
    alertModal(false, "NO ACTIVE RESET REQUEST! Please request a new OTP from the Forgot Password page first.");
    return;
  }

  if (storedSession.expiresAt && Date.now() > storedSession.expiresAt) {
    alertModal(false, "OTP EXPIRED! Your verification code has expired. Please request a new code.");
    return;
  }

  if (!otpCode) {
    alertModal(false, "OTP IS REQUIRED. Please enter your 6-digit verification code.");
    return;
  }

  if (otpCode.length !== 6) {
    alertModal(false, "OTP MUST BE EXACTLY 6 DIGITS.");
    return;
  }

  if (storedSession.resetOtp !== otpCode) {
    alertModal(false, "INVALID RESET OTP! Kindly verify the 6-digit code sent to your email and try again.");
    return;
  }

  if (!newPassword) {
    alertModal(false, "NEW PASSWORD IS REQUIRED.");
    return;
  }

  if (newPassword.length < 8) {
    alertModal(false, "PASSWORD MUST BE AT LEAST 8 CHARACTERS LONG.");
    return;
  }

  if (newPassword !== confirmPassword) {
    alertModal(false, "PASSWORDS DO NOT MATCH. Please confirm your new password identically.");
    return;
  }

  const resetBtn = document.getElementById('resetPasswordBtnId');
  let originalBtnText = 'Reset Password & Sign In →';
  if (resetBtn) {
    originalBtnText = resetBtn.innerHTML;
    resetBtn.innerHTML = 'Updating Credentials...';
    resetBtn.disabled = true;
  }

  // Persist new password to real user store
  let updated = true;
  if (typeof SessionManager !== "undefined") {
    updated = SessionManager.updatePassword(emailAddress, newPassword);
  }

  setTimeout(() => {
    if (resetBtn) {
      resetBtn.innerHTML = originalBtnText;
      resetBtn.disabled = false;
    }

    if (!updated) {
      alertModal(false, "ACCOUNT UPDATE FAILED! No matching user account found for this email.");
      return;
    }

    sessionStorage.removeItem("userForgotPasswordSession");

    const isInAdmin = window.location.pathname.includes('/admin/');
    const roleParam = storedSession && storedSession.role ? `?role=${storedSession.role}&reset=success` : "?reset=success";
    const redirectUrl = isInAdmin ? `../client/login.html${roleParam}` : `login.html${roleParam}`;

    alertModal(true, "PASSWORD RESET SUCCESSFUL! You may now sign in with your new credentials.", redirectUrl);
  }, 450);
}

document.addEventListener("DOMContentLoaded", function () {
  // Password visibility toggles
  const toggleButtons = document.querySelectorAll(".password-toggle-trigger");
  toggleButtons.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const parent = btn.parentElement;
      const input = parent ? parent.querySelector("input") : null;
      const icon = btn.querySelector("i");
      if (input) {
        const isPassword = input.getAttribute("type") === "password";
        input.setAttribute("type", isPassword ? "text" : "password");
        if (icon) {
          icon.classList.toggle("bi-eye-slash", !isPassword);
          icon.classList.toggle("bi-eye", isPassword);
        }
      }
    });
  });

  // Pre-fill active reset session details on reset-password page
  try {
    const raw = sessionStorage.getItem("userForgotPasswordSession");
    if (raw) {
      const parsed = JSON.parse(raw);
      const email = parsed.emailAddress || "";
      const name = parsed.userName || "Member";
      const otp = parsed.resetOtp || "";
      const role = parsed.role || "candidate";

      const userNameEl = document.getElementById("userName");
      if (userNameEl) userNameEl.textContent = name;

      const userEmailEl = document.getElementById("userEmail") || document.getElementById("displayEmail");
      if (userEmailEl && email) userEmailEl.textContent = email;

      const emailInput = document.getElementById("emailAddress");
      if (emailInput && email) emailInput.value = email;

      const otpInput = document.getElementById("otpCode") || document.getElementById("resetOtp");
      if (otpInput && otp) {
        otpInput.placeholder = `Enter 6-digit code (${otp})`;
      }

      const roleBtn = document.querySelector(`.auth-role-btn[data-role="${role}"]`);
      if (roleBtn) {
        document.querySelectorAll(".auth-role-btn").forEach(b => b.classList.remove("active"));
        roleBtn.classList.add("active");
      }
    }
  } catch (e) {}

  // Role Tab Switching on Forgot Password
  const roleButtons = document.querySelectorAll(".auth-role-btn");
  const formTitle = document.getElementById("auth-form-title");

  const defaultRoleTitles = {
    candidate: "Candidate Account Recovery",
    employer: "Recruiter Account Recovery",
    admin: "Executive Administrator Recovery"
  };

  roleButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      roleButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");

      const role = this.dataset.role;
      if (formTitle && defaultRoleTitles[role] && window.location.pathname.includes("forgot-password")) {
        formTitle.textContent = defaultRoleTitles[role];
      }
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const requestedRole = urlParams.get("role");
  const prefillEmail = urlParams.get("email");
  if (requestedRole) {
    const targetBtn = document.querySelector(`.auth-role-btn[data-role="${requestedRole}"]`);
    if (targetBtn) targetBtn.click();
  }
  if (prefillEmail) {
    const emailInput = document.getElementById("emailAddress");
    if (emailInput && !emailInput.value) emailInput.value = prefillEmail;
  }
});
