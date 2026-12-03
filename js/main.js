/**
 * RemotelyAligned - Enterprise Job Portal Main JavaScript
 * Interactive controllers for authentication, live job search, pagination, applications, dashboards, and directories
 */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileNavigation();
  initBookmarkListeners();
  initPasswordToggles();
  initToast();
  initHomeJobs();
  initJobsPage();
  initJobDetailPage();
  initPostJobPage();
  initCompaniesPage();
  initContactPage();
  initDashboardPage();
  initAuthPage();
  initRegisterPage();
  initCategoryCarousel();
});

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = "success") {
  let toast = document.getElementById("remotelyaligned-toast") || document.getElementById("jobword-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "remotelyaligned-toast";
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }

  const icon = type === "success" ? "✓" : (type === "error" ? "✕" : "ℹ");
  const iconColor = type === "error" ? "#f87171" : "#38bdf8";
  toast.className = `toast-notice ${type} show`;
  toast.innerHTML = `<span style="font-weight: 800; color: ${iconColor};">${icon}</span> <span>${message}</span>`;

  clearTimeout(window.__raToastTimer);
  window.__raToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3600);
}

function initToast() {}

/* ==========================================================================
   Password Visibility Toggle Controller
   ========================================================================== */
function initPasswordToggles() {
  document.querySelectorAll(".password-toggle-trigger").forEach(btn => {
    if (btn.dataset.boundToggle) return;
    btn.dataset.boundToggle = "1";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const wrapper = btn.parentElement;
      const input = wrapper ? wrapper.querySelector("input") : null;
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
}

/* ==========================================================================
   Sticky Header & Mobile Navigation
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function initMobileNavigation() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const isOpen = navMenu.classList.contains("open");
    toggleBtn.setAttribute("aria-expanded", isOpen);
    toggleBtn.innerHTML = isOpen ? "✕" : "☰";
  });

  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target) && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      toggleBtn.innerHTML = "☰";
    }
  });
}

/* ==========================================================================
   Job Card HTML Generator & Bookmark Delegation
   ========================================================================== */
function createJobCardHTML(job) {
  const isSaved = typeof JobStorage !== "undefined" && JobStorage.isJobSaved(job.id);
  const bookmarkClass = isSaved ? "saved" : "";
  const bookmarkIcon = isSaved ? "★" : "☆";

  return `
    <div class="job-card ${job.isUrgent ? 'featured-card' : ''}" data-id="${job.id}">
      <div class="job-card-header">
        <div class="company-logo" style="background-color: ${job.logoBg || '#1e3a8a'}; color: #ffffff;">
          ${job.logoText || 'RA'}
        </div>
        <div class="job-header-info">
          <div class="job-company-name">
            ${job.company}
            ${job.isUrgent ? '<span class="badge badge-urgent">Urgent</span>' : ''}
          </div>
          <h3 class="job-title">
            <a href="job-detail.html?id=${job.id}">${job.title}</a>
          </h3>
        </div>
        <button class="bookmark-btn ${bookmarkClass}" data-job-id="${job.id}" title="Save Job" aria-label="Save Job">
          ${bookmarkIcon}
        </button>
      </div>

      <div class="job-card-meta">
        <div class="meta-item">
          <span style="color: var(--accent-blue); font-weight: bold;">📍</span>
          <span>${job.location}</span>
        </div>
        <div class="meta-item">
          <span style="color: var(--accent-blue); font-weight: bold;">💼</span>
          <span>${job.type}</span>
        </div>
        <div class="meta-item">
          <span style="color: var(--accent-blue); font-weight: bold;">⏱</span>
          <span>${job.postedDate}</span>
        </div>
      </div>

      <div class="job-card-footer">
        <div class="job-tags">
          <span class="badge badge-fulltime">${job.categoryName}</span>
          <span class="badge badge-${job.badgeType || 'fulltime'}">${job.experience}</span>
        </div>
        <div class="job-salary">
          ${job.salaryDisplay}
        </div>
      </div>
    </div>
  `;
}

function initBookmarkListeners() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".bookmark-btn");
    if (!btn) return;
    e.preventDefault();

    const jobId = btn.dataset.jobId;
    if (!jobId || typeof JobStorage === "undefined") return;

    const isNowSaved = JobStorage.toggleSaveJob(jobId);
    document.querySelectorAll(`.bookmark-btn[data-job-id="${jobId}"]`).forEach(el => {
      el.classList.toggle("saved", isNowSaved);
      el.innerHTML = isNowSaved ? "★" : "☆";
    });

    showToast(isNowSaved ? "Job opportunity saved to your profile shortlist." : "Job removed from saved listings.", isNowSaved ? "success" : "info");

    if (document.getElementById("dashboard-saved-container")) {
      renderDashboardSavedJobs();
    }
  });
}

/* ==========================================================================
   Homepage Controller (index.html)
   ========================================================================== */
function initHomeJobs() {
  const container = document.getElementById("home-featured-jobs");
  if (!container || typeof JobStorage === "undefined") return;

  const jobs = JobStorage.getJobs();
  container.innerHTML = jobs.slice(0, 6).map(createJobCardHTML).join("");

  const tabs = document.querySelectorAll(".home-job-tabs .tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const currentJobs = JobStorage.getJobs();
      const filterType = tab.dataset.filter;
      let filtered = currentJobs;

      if (filterType === "recent") {
        filtered = currentJobs.slice(0, 6);
      } else if (filterType === "remote") {
        filtered = currentJobs.filter(j =>
          j.type.toLowerCase().includes("remote") || j.location.toLowerCase().includes("remote")
        ).slice(0, 6);
      } else if (filterType === "fulltime") {
        filtered = currentJobs.filter(j =>
          j.type.toLowerCase().includes("full time") ||
          (j.classification && j.classification.toLowerCase().includes("full-time"))
        ).slice(0, 6);
      }

      container.innerHTML = filtered.map(createJobCardHTML).join("");
    });
  });
}

/* ==========================================================================
   Jobs Listing Page Controller with Live Counts & Real Pagination (jobs.html)
   ========================================================================== */
function initJobsPage() {
  const container = document.getElementById("jobs-page-listing");
  if (!container || typeof JobStorage === "undefined") return;

  const searchInput = document.getElementById("filter-keyword");
  const locationInput = document.getElementById("filter-location");
  const salaryRange = document.getElementById("salary-range");
  const salaryValueDisplay = document.getElementById("salary-val-display");
  const categoryCheckboxes = document.querySelectorAll(".category-filter-checkbox");
  const typeCheckboxes = document.querySelectorAll(".type-filter-checkbox");
  const sortSelect = document.getElementById("sort-select");
  const viewToggleButtons = document.querySelectorAll(".view-toggle-btn");
  const resultsCount = document.getElementById("results-count-number");
  const resetBtn = document.getElementById("reset-filters-btn");
  const paginationEl = document.getElementById("jobs-pagination");

  const PAGE_SIZE = 6;
  let currentPage = 1;

  function matchesJobType(job, typeFilterVal) {
    const t = (job.type || "").toLowerCase();
    const loc = (job.location || "").toLowerCase();
    const cls = (job.classification || "").toLowerCase();
    if (typeFilterVal === "full time") return t.includes("full time") || cls.includes("full-time");
    if (typeFilterVal === "remote") return t.includes("remote") || loc.includes("remote");
    if (typeFilterVal === "contract") return t.includes("contract") || cls.includes("retainer");
    return t.includes(typeFilterVal);
  }

  function updateSidebarCounts(allJobs) {
    document.querySelectorAll("[data-cat-count]").forEach(badge => {
      const cat = badge.dataset.catCount;
      badge.textContent = allJobs.filter(j => j.category === cat).length;
    });
    document.querySelectorAll("[data-type-count]").forEach(badge => {
      const typeVal = badge.dataset.typeCount;
      badge.textContent = allJobs.filter(j => matchesJobType(j, typeVal)).length;
    });
  }

  // Pre-fill from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const initialKeyword = urlParams.get("keyword");
  const initialCategory = urlParams.get("category");
  const initialLocation = urlParams.get("location");

  if (initialKeyword && searchInput) searchInput.value = initialKeyword;
  if (initialLocation && locationInput) locationInput.value = initialLocation;
  if (initialCategory) {
    categoryCheckboxes.forEach(cb => {
      if (cb.value === initialCategory) cb.checked = true;
    });
  }

  function renderPagination(totalItems) {
    if (!paginationEl) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (totalPages <= 1) {
      paginationEl.innerHTML = "";
      return;
    }

    let html = `<button class="page-btn" data-page="${Math.max(1, currentPage - 1)}" ${currentPage === 1 ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""} aria-label="Previous page">←</button>`;
    for (let p = 1; p <= totalPages; p++) {
      html += `<button class="page-btn ${p === currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
    }
    html += `<button class="page-btn" data-page="${Math.min(totalPages, currentPage + 1)}" ${currentPage === totalPages ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""} aria-label="Next page">→</button>`;

    paginationEl.innerHTML = html;
    paginationEl.querySelectorAll(".page-btn:not([disabled])").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextPage = parseInt(btn.dataset.page, 10);
        if (nextPage && nextPage !== currentPage) {
          currentPage = nextPage;
          applyFilters(false);
          window.scrollTo({ top: 180, behavior: "smooth" });
        }
      });
    });
  }

  function applyFilters(resetPage = true) {
    if (resetPage) currentPage = 1;

    const allJobs = JobStorage.getJobs();
    updateSidebarCounts(allJobs);

    const keyword = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const locationVal = (locationInput ? locationInput.value : "").trim().toLowerCase();
    const minSalary = salaryRange ? parseInt(salaryRange.value, 10) : 0;

    const selectedCategories = Array.from(categoryCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    const selectedTypes = Array.from(typeCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value.toLowerCase());

    let results = allJobs.filter(job => {
      const matchesKeyword = !keyword ||
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword) ||
        job.categoryName.toLowerCase().includes(keyword) ||
        job.overview.toLowerCase().includes(keyword);

      const matchesLocation = !locationVal ||
        job.location.toLowerCase().includes(locationVal);

      const matchesCategory = selectedCategories.length === 0 ||
        selectedCategories.includes(job.category);

      const matchesType = selectedTypes.length === 0 ||
        selectedTypes.some(t => matchesJobType(job, t));

      const matchesSalary = job.salaryMax >= minSalary;

      return matchesKeyword && matchesLocation && matchesCategory && matchesType && matchesSalary;
    });

    const sortVal = sortSelect ? sortSelect.value : "newest";
    if (sortVal === "salary-high") {
      results.sort((a, b) => b.salaryMax - a.salaryMax);
    } else if (sortVal === "salary-low") {
      results.sort((a, b) => a.salaryMin - b.salaryMin);
    }

    if (resultsCount) resultsCount.textContent = results.length;

    const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pagedResults = results.slice(startIdx, startIdx + PAGE_SIZE);

    if (results.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
          <div style="font-size: 2.5rem; color: var(--primary); margin-bottom: 1rem;">🔍</div>
          <h3 style="margin-bottom: 0.5rem;">No Opportunities Matching Criteria</h3>
          <p style="color: var(--text-muted); max-width: 480px; margin: 0 auto 1.5rem;">
            Try adjusting your salary threshold, removing specific category constraints, or searching with broader keywords.
          </p>
          <button id="empty-reset-btn" class="btn btn-outline">Clear All Filter Parameters</button>
        </div>
      `;
      const emptyReset = document.getElementById("empty-reset-btn");
      if (emptyReset) emptyReset.addEventListener("click", resetAllFilters);
      if (paginationEl) paginationEl.innerHTML = "";
    } else {
      container.innerHTML = pagedResults.map(createJobCardHTML).join("");
      renderPagination(results.length);
    }
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (locationInput) locationInput.value = "";
    if (salaryRange) {
      salaryRange.value = 50000;
      if (salaryValueDisplay) salaryValueDisplay.textContent = "$50k+";
    }
    categoryCheckboxes.forEach(cb => cb.checked = false);
    typeCheckboxes.forEach(cb => cb.checked = false);
    if (sortSelect) sortSelect.value = "newest";
    applyFilters(true);
  }

  if (searchInput) searchInput.addEventListener("input", () => applyFilters(true));
  if (locationInput) locationInput.addEventListener("input", () => applyFilters(true));
  if (sortSelect) sortSelect.addEventListener("change", () => applyFilters(true));
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  if (salaryRange && salaryValueDisplay) {
    salaryRange.addEventListener("input", () => {
      const val = parseInt(salaryRange.value, 10);
      salaryValueDisplay.textContent = `$${Math.round(val / 1000)}k+`;
      applyFilters(true);
    });
  }

  categoryCheckboxes.forEach(cb => cb.addEventListener("change", () => applyFilters(true)));
  typeCheckboxes.forEach(cb => cb.addEventListener("change", () => applyFilters(true)));

  viewToggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      viewToggleButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      container.classList.toggle("grid-view", btn.dataset.mode === "grid");
    });
  });

  applyFilters(true);
}

/* ==========================================================================
   Job Detail Page & Real Application Submission (job-detail.html)
   ========================================================================== */
function initJobDetailPage() {
  const detailTitle = document.getElementById("job-detail-title");
  if (!detailTitle || typeof JobStorage === "undefined") return;

  const urlParams = new URLSearchParams(window.location.search);
  const jobId = urlParams.get("id") || "job-101";
  const job = JobStorage.getJobById(jobId);

  detailTitle.textContent = job.title;
  document.title = `${job.title} | RemotelyAligned`;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };

  setText("job-detail-company", job.company);
  setText("job-detail-location", job.location);
  setText("job-detail-type", job.type);
  setText("job-detail-salary", job.salaryDisplay);
  setText("job-detail-date", job.postedDate);
  setText("job-detail-overview", job.overview);
  setText("job-detail-classification", job.classification || job.type);
  setText("job-detail-experience", job.experience);
  setText("job-detail-clearance", job.clearance || "Enterprise Vetted");
  setText("job-detail-policy", job.workplacePolicy || job.location);

  const logoEl = document.getElementById("job-detail-logo");
  if (logoEl) {
    logoEl.textContent = job.logoText;
    logoEl.style.backgroundColor = job.logoBg;
    logoEl.style.color = "#ffffff";
  }

  // Employer info card dynamically populated
  if (typeof CompanyStorage !== "undefined") {
    const comp = CompanyStorage.getCompanyByName(job.company);
    if (comp) {
      setText("job-employer-about", comp.description);
      setText("job-employer-industry", comp.sector);
      setText("job-employer-size", comp.size);
      setText("job-employer-founded", comp.founded);
      const empLink = document.getElementById("job-employer-link");
      if (empLink) empLink.href = `jobs.html?keyword=${encodeURIComponent(comp.name)}`;
    }
  }

  const respContainer = document.getElementById("job-detail-responsibilities");
  if (respContainer && Array.isArray(job.responsibilities)) {
    respContainer.innerHTML = job.responsibilities.map(r => `<li>${r}</li>`).join("");
  }
  const reqContainer = document.getElementById("job-detail-requirements");
  if (reqContainer && Array.isArray(job.requirements)) {
    reqContainer.innerHTML = job.requirements.map(r => `<li>${r}</li>`).join("");
  }
  const benContainer = document.getElementById("job-detail-benefits");
  if (benContainer && Array.isArray(job.benefits)) {
    benContainer.innerHTML = job.benefits.map(b => `<li>${b}</li>`).join("");
  }

  // Save Role Button
  const saveBtn = document.getElementById("job-detail-save-btn");
  if (saveBtn) {
    const updateSaveState = () => {
      const saved = JobStorage.isJobSaved(job.id);
      saveBtn.innerHTML = saved ? "★ Saved in Shortlist" : "☆ Save Role";
      saveBtn.style.borderColor = saved ? "var(--primary)" : "";
      saveBtn.style.color = saved ? "var(--primary)" : "";
    };
    updateSaveState();
    saveBtn.addEventListener("click", () => {
      const isNowSaved = JobStorage.toggleSaveJob(job.id);
      updateSaveState();
      showToast(isNowSaved ? "Saved to your dashboard shortlist." : "Removed from shortlist.", isNowSaved ? "success" : "info");
    });
  }

  // Share Opportunity Clipboard Copy
  const shareBtn = document.getElementById("job-share-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          showToast("Job opportunity URL copied to clipboard.");
        }).catch(() => showToast("Link ready: " + url, "info"));
      } else {
        showToast("Share URL copied: " + url, "info");
      }
    });
  }

  // Apply Modal & Duplicate Guard
  const openModalBtn = document.getElementById("open-apply-modal-btn");
  const modal = document.getElementById("apply-job-modal");
  const applyForm = document.getElementById("apply-job-form");

  const currentUser = typeof SessionManager !== "undefined" ? SessionManager.getCurrentUser() : null;
  if (openModalBtn && currentUser && JobStorage.hasApplied(job.id, currentUser.email)) {
    openModalBtn.innerHTML = "Application Submitted ✓";
    openModalBtn.disabled = true;
    openModalBtn.style.opacity = "0.75";
    openModalBtn.style.cursor = "default";
  }

  if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => {
      if (typeof SessionManager !== "undefined" && !SessionManager.isLoggedIn()) {
        showToast("Please sign in to submit your application.", "info");
        setTimeout(() => {
          const currentUrl = encodeURIComponent(window.location.href);
          window.location.href = `login.html?redirect=${currentUrl}&reason=auth_required`;
        }, 1000);
        return;
      }

      const user = SessionManager.getCurrentUser();
      if (user) {
        if (JobStorage.hasApplied(job.id, user.email)) {
          showToast("You have already submitted an application for this position.", "info");
          return;
        }
        const profile = JobStorage.getProfile(user.email);
        const nameInput = document.getElementById("applicant-name");
        const emailInput = document.getElementById("applicant-email");
        const phoneInput = document.getElementById("applicant-phone");
        const linkedinInput = document.getElementById("applicant-linkedin");
        if (nameInput && !nameInput.value) nameInput.value = user.name;
        if (emailInput && !emailInput.value) emailInput.value = user.email;
        if (phoneInput && !phoneInput.value && profile.phone) phoneInput.value = profile.phone;
        if (linkedinInput && !linkedinInput.value && profile.linkedin) linkedinInput.value = profile.linkedin;
      }

      ModalHandler.open("apply-job-modal");
    });
  }

  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const applicantName = document.getElementById("applicant-name").value.trim();
      const applicantEmail = document.getElementById("applicant-email").value.trim();
      const applicantPhone = document.getElementById("applicant-phone").value.trim();
      const applicantLinkedin = document.getElementById("applicant-linkedin").value.trim();
      const applicantNotes = document.getElementById("applicant-notes").value.trim();
      const resumeInput = document.getElementById("applicant-resume");
      const resumeFile = resumeInput && resumeInput.files && resumeInput.files[0]
        ? resumeInput.files[0].name
        : "Executive_Resume.pdf";

      JobStorage.addApplication({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        candidateName: applicantName,
        candidateEmail: applicantEmail,
        phone: applicantPhone,
        linkedin: applicantLinkedin,
        resumeName: resumeFile,
        notes: applicantNotes
      });

      // Also save phone/linkedin/resume on candidate profile
      JobStorage.saveProfile(applicantEmail, {
        phone: applicantPhone,
        linkedin: applicantLinkedin,
        resumeName: resumeFile,
        resumeDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      });

      ModalHandler.close("apply-job-modal");
      showToast(`Application successfully transmitted to ${job.company}!`);
      applyForm.reset();

      if (openModalBtn) {
        openModalBtn.innerHTML = "Application Submitted ✓";
        openModalBtn.disabled = true;
        openModalBtn.style.opacity = "0.75";
      }
    });
  }

  const relatedContainer = document.getElementById("related-jobs-container");
  if (relatedContainer) {
    const all = JobStorage.getJobs();
    const related = all.filter(j => j.id !== job.id && j.category === job.category);
    const list = related.length >= 2 ? related.slice(0, 2) : all.filter(j => j.id !== job.id).slice(0, 2);
    relatedContainer.innerHTML = list.map(createJobCardHTML).join("");
  }
}

/* ==========================================================================
   Post A Job Page (post-job.html)
   ========================================================================== */
function initPostJobPage() {
  const form = document.getElementById("post-job-form");
  if (!form || typeof JobStorage === "undefined") return;

  // Pre-fill employer account info if signed in
  const user = typeof SessionManager !== "undefined" ? SessionManager.getCurrentUser() : null;
  if (user) {
    const compInput = document.getElementById("company-name");
    const emailInput = document.getElementById("recruiter-email");
    if (compInput && !compInput.value && user.company) compInput.value = user.company;
    if (emailInput && !emailInput.value && user.email) emailInput.value = user.email;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("job-post-title").value.trim();
    const category = document.getElementById("job-category").value;
    const type = document.getElementById("job-type").value;
    const location = document.getElementById("job-location").value.trim();
    const experience = document.getElementById("job-exp").value;
    const salaryMin = document.getElementById("salary-min").value;
    const salaryMax = document.getElementById("salary-max").value;
    const company = document.getElementById("company-name").value.trim();
    const website = document.getElementById("company-website").value.trim();
    const recruiterEmail = document.getElementById("recruiter-email").value.trim();
    const overview = document.getElementById("job-desc").value.trim();
    const requirements = document.getElementById("job-reqs").value.trim();

    if (parseInt(salaryMax, 10) < parseInt(salaryMin, 10)) {
      showToast("Maximum compensation must be greater than minimum compensation.", "error");
      return;
    }

    const createdJob = JobStorage.addJob({
      title,
      category,
      type,
      location,
      experience,
      salaryMin,
      salaryMax,
      company,
      website,
      postedByEmail: recruiterEmail,
      overview,
      requirements
    });

    showToast(`Requisition "${title}" published live for ${company}!`);
    setTimeout(() => {
      window.location.href = `job-detail.html?id=${createdJob.id}`;
    }, 1100);
  });
}

/* ==========================================================================
   Companies Directory Page (companies.html)
   ========================================================================== */
function initCompaniesPage() {
  const grid = document.getElementById("companies-directory-grid");
  if (!grid || typeof CompanyStorage === "undefined") return;

  const searchInput = document.getElementById("company-search-input");
  const sectorSelect = document.getElementById("company-industry-select");
  const filterBtn = document.getElementById("company-filter-btn");

  function renderCompanies() {
    const companies = CompanyStorage.getCompanies();
    const liveJobs = typeof JobStorage !== "undefined" ? JobStorage.getJobs() : [];

    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const sector = sectorSelect ? sectorSelect.value : "";

    const filtered = companies.filter(comp => {
      const matchQuery = !query ||
        comp.name.toLowerCase().includes(query) ||
        comp.sector.toLowerCase().includes(query) ||
        comp.location.toLowerCase().includes(query);
      const matchSector = !sector || comp.sectorKey === sector;
      return matchQuery && matchSector;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 2rem; background: #fff; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
          <h3>No Matching Hiring Partners</h3>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">Try broadening your keyword or sector selection.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-comp-filters">Reset Directory Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-comp-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          if (searchInput) searchInput.value = "";
          if (sectorSelect) sectorSelect.value = "";
          renderCompanies();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(comp => {
      const openCount = liveJobs.filter(j => j.company.toLowerCase() === comp.name.toLowerCase()).length;
      return `
        <div class="company-card" style="text-align: left; padding: 2rem; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.25rem;">
              <div style="display: flex; align-items: center; gap: 1rem;">
                <div class="company-avatar" style="margin: 0; background: ${comp.logoBg}; color: #fff;">${comp.logoText}</div>
                <div>
                  <h3 class="company-name" style="margin: 0;">${comp.name}</h3>
                  <span style="font-size: 0.8125rem; color: var(--text-muted);">${comp.sector}</span>
                </div>
              </div>
            </div>
            <p style="font-size: 0.875rem; color: var(--text-body); margin-bottom: 1.25rem; line-height: 1.55;">
              ${comp.description}
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-subtle); padding-top: 1rem; flex-wrap: wrap; gap: 0.5rem;">
            <span style="font-size: 0.8125rem; color: var(--text-muted);">📍 ${comp.location}</span>
            <div style="display: flex; gap: 0.75rem; align-items: center;">
              <button type="button" class="btn btn-outline btn-sm view-company-btn" data-comp-id="${comp.id}">Profile</button>
              <a href="jobs.html?keyword=${encodeURIComponent(comp.name)}" class="company-openings">${openCount} Active ${openCount === 1 ? 'Role' : 'Roles'} →</a>
            </div>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".view-company-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const comp = companies.find(c => c.id === btn.dataset.compId);
        if (!comp) return;
        const openCount = liveJobs.filter(j => j.company.toLowerCase() === comp.name.toLowerCase()).length;

        const avatar = document.getElementById("comp-modal-avatar");
        if (avatar) {
          avatar.textContent = comp.logoText;
          avatar.style.background = comp.logoBg;
          avatar.style.color = "#fff";
        }
        document.getElementById("comp-modal-name").textContent = comp.name;
        document.getElementById("comp-modal-sector").textContent = comp.sector;
        document.getElementById("comp-modal-tier").textContent = comp.tier;
        document.getElementById("comp-modal-desc").textContent = comp.description;
        document.getElementById("comp-modal-location").textContent = comp.location;
        document.getElementById("comp-modal-size").textContent = comp.size;
        document.getElementById("comp-modal-founded").textContent = comp.founded;
        document.getElementById("comp-modal-openings").textContent = `${openCount} Open Requisition${openCount === 1 ? '' : 's'}`;
        document.getElementById("comp-modal-jobs-link").href = `jobs.html?keyword=${encodeURIComponent(comp.name)}`;

        ModalHandler.open("company-profile-modal");
      });
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderCompanies);
  if (sectorSelect) sectorSelect.addEventListener("change", renderCompanies);
  if (filterBtn) filterBtn.addEventListener("click", () => {
    renderCompanies();
    showToast("Hiring partner directory updated.", "info");
  });

  renderCompanies();
}

/* ==========================================================================
   Contact Page Controller (contact.html)
   ========================================================================== */
function initContactPage() {
  const form = document.getElementById("contact-inquiry-form");
  if (!form || typeof JobStorage === "undefined") return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const record = JobStorage.addInquiry({
      name: document.getElementById("c-name").value.trim(),
      email: document.getElementById("c-email").value.trim(),
      org: document.getElementById("c-org").value.trim(),
      type: document.getElementById("c-inquiry-type").value,
      message: document.getElementById("c-message").value.trim()
    });

    const box = document.getElementById("contact-ticket-confirmation");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `<strong>✓ Inquiry Transmitted (Ref: ${record.id})</strong><br>Thank you, ${record.name}. A senior executive placement advisor will respond within 4 business hours.`;
    }
    showToast(`Inquiry #${record.id} received by executive desk.`);
    form.reset();
  });
}

/* ==========================================================================
   Candidate & Employer Dashboard Controller (dashboard.html)
   ========================================================================== */
function initDashboardPage() {
  const appTableBody = document.getElementById("dashboard-applications-body");
  if (!appTableBody || typeof JobStorage === "undefined") return;

  const user = typeof SessionManager !== "undefined" ? SessionManager.getCurrentUser() : null;
  if (!user) return;

  const isEmployer = user.role === "employer";

  // Populate sidebar profile
  const nameEl = document.querySelector(".dashboard-user-name");
  const avatarEl = document.querySelector(".dashboard-avatar");
  const roleEl = document.querySelector(".dashboard-user-role");
  const profile = JobStorage.getProfile(user.email);

  if (nameEl) nameEl.textContent = user.name;
  if (avatarEl) avatarEl.textContent = user.avatar;
  if (roleEl) {
    roleEl.textContent = isEmployer
      ? `${user.company || 'Enterprise Partner'} • Recruiter`
      : (profile.headline || user.title || "Executive Talent Member");
  }

  // Employer Mode vs Candidate Mode UI adaptation
  if (isEmployer) {
    document.getElementById("dashboard-banner-title").textContent = `${user.company || "Employer"} Recruiting Console`;
    document.getElementById("dashboard-banner-subtitle").textContent = "Manage your posted job requisitions, review incoming candidates, and schedule interviews.";

    document.getElementById("tab-applications-heading").textContent = "Candidate Pipeline for Your Organization";
    const cta = document.getElementById("tab-applications-cta");
    if (cta) {
      cta.textContent = "+ Post New Job";
      cta.href = "post-job.html";
    }

    const menuApps = document.querySelector('.dash-menu-link[data-tab="tab-applications"]');
    if (menuApps) menuApps.innerHTML = `<span>👥</span> Applicant Pipeline`;

    const menuSaved = document.querySelector('.dash-menu-link[data-tab="tab-saved"]');
    if (menuSaved) menuSaved.innerHTML = `<span>💼</span> Posted Requisitions`;

    renderEmployerDashboard(user);
  } else {
    renderCandidateDashboard(user);
  }

  // Tab switcher
  const navTabs = document.querySelectorAll(".dash-menu-link[data-tab]");
  navTabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      navTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.dataset.tab;
      document.querySelectorAll(".dashboard-tab-content").forEach(c => c.style.display = "none");
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.style.display = "block";
    });
  });

  // Edit Profile Modal handlers
  const editProfileForm = document.getElementById("edit-profile-form");
  if (editProfileForm) {
    document.getElementById("prof-headline").value = profile.headline || user.title || "";
    document.getElementById("prof-phone").value = profile.phone || "";
    document.getElementById("prof-location").value = profile.location || "";
    document.getElementById("prof-linkedin").value = profile.linkedin || "";
    document.getElementById("prof-clearance").value = profile.clearance || "";
    document.getElementById("prof-github").value = profile.github || "";

    editProfileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const updated = JobStorage.saveProfile(user.email, {
        headline: document.getElementById("prof-headline").value.trim(),
        phone: document.getElementById("prof-phone").value.trim(),
        location: document.getElementById("prof-location").value.trim(),
        linkedin: document.getElementById("prof-linkedin").value.trim(),
        clearance: document.getElementById("prof-clearance").value.trim(),
        github: document.getElementById("prof-github").value.trim()
      });

      if (roleEl && !isEmployer) roleEl.textContent = updated.headline || "Executive Talent Member";
      updateProfileStrengthUI(updated);
      ModalHandler.close("edit-profile-modal");
      showToast("Executive profile saved and verified.");
    });
  }

  // Resume Upload handler in Tab 4
  const cvInput = document.getElementById("cv-upload-input");
  if (cvInput) {
    cvInput.addEventListener("change", () => {
      const file = cvInput.files && cvInput.files[0];
      if (!file) return;
      const sizeKb = Math.max(1, Math.round(file.size / 1024)) + " KB";
      const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const updated = JobStorage.saveProfile(user.email, {
        resumeName: file.name,
        resumeSize: sizeKb,
        resumeDate: today
      });
      renderActiveResumeCard(updated, user);
      updateProfileStrengthUI(updated);
      showToast(`Document "${file.name}" (${sizeKb}) uploaded & attached to your profile.`);
    });
  }

  updateProfileStrengthUI(profile);
  renderActiveResumeCard(profile, user);
}

function updateProfileStrengthUI(profile) {
  let score = 40;
  if (profile.headline) score += 15;
  if (profile.phone) score += 10;
  if (profile.linkedin) score += 15;
  if (profile.clearance || profile.github) score += 10;
  if (profile.resumeName) score += 10;
  score = Math.min(100, score);

  const textEl = document.getElementById("profile-strength-text");
  const barEl = document.getElementById("profile-strength-bar");
  const badgeEl = document.getElementById("profile-tier-badge");
  const tipEl = document.getElementById("profile-strength-tip");

  if (textEl) textEl.textContent = `Executive Profile Strength: ${score}%`;
  if (barEl) barEl.style.width = `${score}%`;
  if (badgeEl) badgeEl.textContent = score >= 90 ? "Priority Direct Verified" : "Tier-1 Qualified";
  if (tipEl) {
    tipEl.textContent = score >= 100
      ? "Your dossier is 100% complete and prioritized across RemotelyAligned executive search committees."
      : "Complete your security clearance, LinkedIn URL, and resume upload to reach 100% recruiter visibility.";
  }
}

function renderActiveResumeCard(profile, user) {
  const card = document.getElementById("active-resume-card");
  if (!card) return;

  if (!profile.resumeName) {
    card.innerHTML = `<div style="color: var(--text-muted); font-size: 0.9rem;">No executive resume uploaded yet. Select a PDF or DOCX file above to attach to your profile.</div>`;
    return;
  }

  card.innerHTML = `
    <div style="display: flex; align-items: center; gap: 0.75rem; min-width: 0; max-width: 100%;">
      <span style="font-size: 1.5rem; flex-shrink: 0;">📄</span>
      <div style="min-width: 0; word-break: break-all;">
        <strong>${profile.resumeName}</strong>
        <div style="font-size: 0.75rem; color: var(--text-muted);">Verified on ${profile.resumeDate || 'Nov 2026'} • ${profile.resumeSize || '240 KB'}</div>
      </div>
    </div>
    <button type="button" class="btn btn-outline btn-sm" id="download-resume-summary-btn">Download Summary</button>
  `;

  const dlBtn = document.getElementById("download-resume-summary-btn");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const content = `REMOTELYALIGNED CANDIDATE CREDENTIAL SUMMARY\nName: ${user.name}\nEmail: ${user.email}\nHeadline: ${profile.headline}\nLocation: ${profile.location}\nLinkedIn: ${profile.linkedin}\nDocument on File: ${profile.resumeName} (${profile.resumeSize})\n`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${user.name.replace(/\s+/g, "_")}_Credential_Summary.txt`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Executive credential summary downloaded.");
    });
  }
}

function renderCandidateDashboard(user) {
  renderDashboardApplications(user);
  renderDashboardSavedJobs();
}

function renderDashboardApplications(user) {
  const overviewTbody = document.getElementById("dashboard-applications-body");
  const allTbody = document.getElementById("dashboard-all-applications-body");
  if (!overviewTbody || typeof JobStorage === "undefined") return;

  const activeUser = user || SessionManager.getCurrentUser();
  const applications = JobStorage.getApplications(activeUser ? activeUser.email : null);

  const countApplied = document.getElementById("dash-stat-applied");
  const countInterviews = document.getElementById("dash-stat-interviews");
  if (countApplied) countApplied.textContent = applications.length;
  if (countInterviews) {
    countInterviews.textContent = applications.filter(a =>
      a.status === "Interview Scheduled" || a.status === "Offered"
    ).length;
  }

  const rowRenderer = (app) => `
    <tr>
      <td><strong><a href="job-detail.html?id=${app.jobId || 'job-101'}" style="color: inherit;">${app.jobTitle}</a></strong></td>
      <td>${app.company}</td>
      <td>${app.appliedDate}</td>
      <td><span class="badge ${app.statusClass}">${app.status}</span></td>
      <td>
        <button type="button" class="btn btn-outline btn-sm view-app-detail-btn" data-app-id="${app.id}">
          View Details
        </button>
      </td>
    </tr>
  `;

  if (applications.length === 0) {
    const emptyRow = `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">No applications submitted yet. <a href="jobs.html" style="color: var(--accent-blue); font-weight: 600;">Browse active opportunities →</a></td></tr>`;
    overviewTbody.innerHTML = emptyRow;
    if (allTbody) allTbody.innerHTML = emptyRow;
    return;
  }

  overviewTbody.innerHTML = applications.slice(0, 5).map(rowRenderer).join("");
  if (allTbody) allTbody.innerHTML = applications.map(rowRenderer).join("");

  document.querySelectorAll(".view-app-detail-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const app = applications.find(a => a.id === btn.dataset.appId);
      if (!app) return;

      document.getElementById("app-modal-title").textContent = app.jobTitle;
      document.getElementById("app-modal-company").textContent = app.company;
      const badge = document.getElementById("app-modal-status-badge");
      badge.textContent = app.status;
      badge.className = `badge ${app.statusClass}`;
      document.getElementById("app-modal-date").textContent = app.appliedDate;
      document.getElementById("app-modal-resume").textContent = app.resumeName || "Executive_Resume.pdf";
      document.getElementById("app-modal-notes").textContent = app.notes || "Direct executive application submission.";
      document.getElementById("app-modal-update").textContent = app.interviewDetails || "Application under committee review.";

      const withdrawBtn = document.getElementById("app-modal-withdraw-btn");
      if (withdrawBtn) {
        withdrawBtn.onclick = () => {
          JobStorage.withdrawApplication(app.id);
          ModalHandler.close("app-detail-modal");
          showToast("Application withdrawn from consideration.", "info");
          renderDashboardApplications(activeUser);
        };
      }
      ModalHandler.open("app-detail-modal");
    });
  });
}

function renderDashboardSavedJobs() {
  const container = document.getElementById("dashboard-saved-container");
  if (!container || typeof JobStorage === "undefined") return;

  const savedIds = JobStorage.getSavedJobs();
  const countEl = document.getElementById("dash-stat-saved");
  if (countEl) countEl.textContent = savedIds.length;

  const savedJobs = JobStorage.getJobs().filter(j => savedIds.includes(j.id));
  if (savedJobs.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); padding: 1.5rem 0;">No opportunities saved yet. <a href="jobs.html" style="color: var(--accent-blue); font-weight: 600;">Browse openings</a> to add listings to your shortlist.</p>`;
  } else {
    container.innerHTML = savedJobs.map(createJobCardHTML).join("");
  }
}

function renderEmployerDashboard(user) {
  const overviewTbody = document.getElementById("dashboard-applications-body");
  const allTbody = document.getElementById("dashboard-all-applications-body");
  const savedContainer = document.getElementById("dashboard-saved-container");
  if (!overviewTbody || typeof JobStorage === "undefined") return;

  const orgName = (user.company || "Apex Global").toLowerCase();
  const allJobs = JobStorage.getAllJobs();
  const orgJobs = allJobs.filter(j =>
    j.company.toLowerCase().includes(orgName) ||
    (j.postedByEmail && j.postedByEmail.toLowerCase() === user.email.toLowerCase())
  );
  const allApps = JobStorage.getApplications();
  const orgApps = allApps.filter(a => a.company.toLowerCase().includes(orgName));
  const displayApps = orgApps.length > 0 ? orgApps : allApps;

  document.getElementById("dash-stat-applied").textContent = orgJobs.length;
  const lbl1 = document.querySelector("#dash-stat-applied + .lbl");
  if (lbl1) lbl1.textContent = "Active Requisitions";
  document.getElementById("dash-stat-interviews").textContent = displayApps.length;
  document.getElementById("dash-lbl-2").textContent = "Candidate Applicants";
  document.getElementById("dash-stat-saved").textContent = displayApps.filter(a => a.status === "Interview Scheduled" || a.status === "Offered").length;
  document.getElementById("dash-lbl-3").textContent = "Active Interviews & Offers";

  const thead = document.getElementById("tab-applications-thead");
  if (thead) {
    thead.innerHTML = `<th>Candidate</th><th>Target Role</th><th>Applied</th><th>Status</th><th>Action</th>`;
  }

  const renderAppRow = (app) => `
    <tr>
      <td><strong>${app.candidateName}</strong><div style="font-size:0.75rem;color:var(--text-muted);">${app.candidateEmail || ''}</div></td>
      <td>${app.jobTitle}</td>
      <td>${app.appliedDate}</td>
      <td><span class="badge ${app.statusClass}">${app.status}</span></td>
      <td>
        <select class="form-control employer-stage-select" data-app-id="${app.id}" style="padding: 0.3rem 0.5rem; font-size: 0.8rem; width: auto;">
          <option value="Submitted" ${app.status === "Submitted" ? "selected" : ""}>Submitted</option>
          <option value="Under Review" ${app.status === "Under Review" ? "selected" : ""}>Under Review</option>
          <option value="Interview Scheduled" ${app.status === "Interview Scheduled" ? "selected" : ""}>Interview Scheduled</option>
          <option value="Offered" ${app.status === "Offered" ? "selected" : ""}>Offered</option>
          <option value="Declined" ${app.status === "Declined" ? "selected" : ""}>Declined</option>
        </select>
      </td>
    </tr>
  `;

  overviewTbody.innerHTML = displayApps.slice(0, 5).map(renderAppRow).join("");
  if (allTbody) allTbody.innerHTML = displayApps.map(renderAppRow).join("");

  document.querySelectorAll(".employer-stage-select").forEach(sel => {
    sel.addEventListener("change", () => {
      JobStorage.updateApplicationStatus(sel.dataset.appId, sel.value);
      showToast(`Candidate pipeline status updated to "${sel.value}".`);
      renderEmployerDashboard(user);
    });
  });

  if (savedContainer) {
    savedContainer.innerHTML = orgJobs.length > 0
      ? orgJobs.map(createJobCardHTML).join("")
      : `<p style="color: var(--text-muted);">No requisitions posted under ${user.company || 'your organization'} yet. <a href="post-job.html" style="color: var(--accent-blue); font-weight: 600;">Publish a position →</a></p>`;
  }
}

/* ==========================================================================
   Authentication & Registration Controllers (login.html & register.html)
   ========================================================================== */
function initAuthPage() {
  const authForm = document.getElementById("auth-login-form");
  if (!authForm) return;

  const urlParams = new URLSearchParams(window.location.search);
  const redirectTarget = urlParams.get("redirect");
  const requestedRole = urlParams.get("role");
  const authReason = urlParams.get("reason");
  const resetSuccess = urlParams.get("reset");

  if (resetSuccess === "success") {
    setTimeout(() => {
      showToast("Password updated successfully! Please sign in with your new credentials.");
    }, 300);
  }

  const authHeader = document.querySelector(".auth-header");
  if (authHeader && authReason && !document.getElementById("auth-guard-notice")) {
    const notice = document.createElement("div");
    notice.id = "auth-guard-notice";
    notice.style.cssText = "background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; border-radius: 8px; padding: 0.85rem 1rem; margin-top: 1rem; font-size: 0.875rem; text-align: left; display: flex; align-items: center; gap: 0.5rem;";

    if (authReason === "admin_required" || requestedRole === "admin") {
      notice.innerHTML = `<i class="bi bi-shield-lock-fill" style="font-size: 1.1rem; color: #2563eb;"></i> <span><strong>Administrator Credentials Required:</strong> Sign in with director credentials to enter the executive console.</span>`;
    } else if (authReason === "employer_required") {
      notice.innerHTML = `<i class="bi bi-briefcase-fill" style="font-size: 1.1rem; color: #2563eb;"></i> <span><strong>Recruiter Account Required:</strong> Sign in as an Employer or Recruiter to publish job requisitions.</span>`;
    } else {
      notice.innerHTML = `<i class="bi bi-lock-fill" style="font-size: 1.1rem; color: #2563eb;"></i> <span><strong>Sign In Required:</strong> Please authenticate to access your executive dashboard and applications.</span>`;
    }
    authHeader.appendChild(notice);
  }

  const roleButtons = document.querySelectorAll(".auth-role-btn");
  const forgotLink = document.getElementById("forgot-password-link");
  const errorBox = document.getElementById("auth-login-error");
  let activeRole = "candidate";

  function updateRoleUI(role) {
    activeRole = role;
    roleButtons.forEach(b => b.classList.toggle("active", b.dataset.role === role));
    const title = document.getElementById("auth-form-title");
    if (title) {
      if (role === "admin") title.textContent = "Executive Administrator Sign In";
      else if (role === "employer") title.textContent = "Employer & Recruiter Sign In";
      else title.textContent = "Candidate Account Login";
    }
    if (forgotLink) {
      forgotLink.href = role === "admin" ? "../admin/forgot-password.html" : `forgot-password.html?role=${role}`;
    }
    if (errorBox) errorBox.style.display = "none";
  }

  if (requestedRole) {
    updateRoleUI(requestedRole);
  }

  roleButtons.forEach(btn => {
    btn.addEventListener("click", () => updateRoleUI(btn.dataset.role));
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorBox) errorBox.style.display = "none";

    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;

    const result = SessionManager.authenticate(email, password, activeRole);
    if (!result.success) {
      if (errorBox) {
        errorBox.textContent = result.message;
        errorBox.style.display = "block";
      } else {
        showToast(result.message, "error");
      }
      return;
    }

    showToast(`Access granted. Welcome back, ${result.user.name}!`);

    setTimeout(() => {
      if (redirectTarget) {
        window.location.href = decodeURIComponent(redirectTarget);
      } else if (result.user.role === "admin") {
        window.location.href = "../admin/dashboard.html";
      } else {
        window.location.href = "dashboard.html";
      }
    }, 700);
  });
}

function initRegisterPage() {
  const regForm = document.getElementById("auth-register-form");
  if (!regForm || typeof SessionManager === "undefined") return;

  const roleButtons = document.querySelectorAll(".auth-role-btn");
  const companyGroup = document.getElementById("reg-company-group");
  const companyInput = document.getElementById("reg-company");
  const titleEl = document.getElementById("reg-form-title");
  const errorBox = document.getElementById("auth-register-error");
  let activeRole = "candidate";

  roleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      roleButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeRole = btn.dataset.role;

      if (titleEl) {
        titleEl.textContent = activeRole === "employer" ? "Create Employer / Recruiter Account" : "Create Candidate Account";
      }
      if (companyGroup && companyInput) {
        const isEmp = activeRole === "employer";
        companyGroup.style.display = isEmp ? "block" : "none";
        companyInput.required = isEmp;
      }
      if (errorBox) errorBox.style.display = "none";
    });
  });

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorBox) errorBox.style.display = "none";

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const company = companyInput ? companyInput.value.trim() : "";
    const title = document.getElementById("reg-title").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm-password").value;

    if (password !== confirmPassword) {
      if (errorBox) {
        errorBox.textContent = "Passwords do not match. Please enter identical passwords.";
        errorBox.style.display = "block";
      }
      return;
    }

    const res = SessionManager.registerUser({
      name,
      email,
      password,
      role: activeRole,
      company,
      title
    });

    if (!res.success) {
      if (errorBox) {
        errorBox.textContent = res.message;
        errorBox.style.display = "block";
      }
      return;
    }

    showToast(`Account created! Welcome to RemotelyAligned, ${res.user.name}.`);
    setTimeout(() => {
      window.location.href = res.user.role === "employer" ? "post-job.html" : "dashboard.html";
    }, 850);
  });
}

/* ==========================================================================
   Category Carousel & Non-Stop Moving Marquee Controller
   ========================================================================== */
function initCategoryCarousel() {
  const track = document.getElementById("categories-track");
  const wrapper = document.getElementById("categories-marquee");
  const prevBtn = document.getElementById("cat-prev-btn");
  const nextBtn = document.getElementById("cat-next-btn");

  if (!track || !wrapper) return;

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      wrapper.scrollBy({ left: 320, behavior: "smooth" });
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      wrapper.scrollBy({ left: -320, behavior: "smooth" });
    });
  }
}
