/**
 * RemotelyAligned Admin Portal Management
 * Real Administrative Operations Console backed by persistent JobStorage & CompanyStorage
 */

document.addEventListener("DOMContentLoaded", () => {
  initAdminDashboard();
  initAdminJobsTable();
  initAdminApplicantsTable();
  initAdminCompaniesTable();
  initAdminInquiriesTable();
  initAdminPostJobForm();
});

function initAdminDashboard() {
  if (typeof JobStorage === "undefined") return;

  const jobs = JobStorage.getAllJobs();
  const activeJobs = jobs.filter(j => !j.status || j.status === "Active");
  const apps = JobStorage.getApplications();
  const comps = typeof CompanyStorage !== "undefined" ? CompanyStorage.getCompanies() : [];

  const statsApplied = document.getElementById("admin-total-applicants");
  const statsJobs = document.getElementById("admin-active-jobs");
  const statsCompanies = document.getElementById("admin-total-companies");
  const statsAvgSalary = document.getElementById("admin-avg-salary");

  if (statsApplied) statsApplied.textContent = apps.length;
  if (statsJobs) statsJobs.textContent = activeJobs.length;
  if (statsCompanies) statsCompanies.textContent = comps.length;

  if (statsAvgSalary && activeJobs.length > 0) {
    const avg = activeJobs.reduce((sum, j) => sum + ((j.salaryMin + j.salaryMax) / 2), 0) / activeJobs.length;
    statsAvgSalary.textContent = `$${Math.round(avg / 1000)}k`;
  }
}

function initAdminJobsTable() {
  const tbody = document.getElementById("admin-jobs-tbody");
  if (!tbody || typeof JobStorage === "undefined") return;

  const searchInput = document.getElementById("admin-jobs-search");

  function renderJobsTable() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const allJobs = JobStorage.getAllJobs().filter(j =>
      !query ||
      j.title.toLowerCase().includes(query) ||
      j.company.toLowerCase().includes(query) ||
      j.categoryName.toLowerCase().includes(query)
    );

    if (allJobs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">No matching requisitions found.</td></tr>`;
      return;
    }

    tbody.innerHTML = allJobs.map(job => {
      const status = job.status || "Active";
      const badgeClass = status === "Active" ? "badge-remote" : (status === "Paused" ? "badge-contract" : "badge-urgent");
      const statusText = status === "Active" ? "Active Approved" : status;

      return `
        <tr id="admin-job-row-${job.id}">
          <td>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div class="company-logo" style="width: 38px; height: 38px; font-size: 0.9rem; background-color: ${job.logoBg}; color: #ffffff;">
                ${job.logoText}
              </div>
              <div>
                <strong><a href="../client/job-detail.html?id=${job.id}" style="color: inherit;">${job.title}</a></strong>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${job.categoryName} • ${job.location}</div>
              </div>
            </div>
          </td>
          <td>${job.company}</td>
          <td>${job.salaryDisplay}</td>
          <td><span class="badge ${badgeClass}">${statusText}</span></td>
          <td>
            <div style="display: flex; gap: 0.4rem;">
              <button type="button" class="btn btn-outline btn-sm edit-admin-job-btn" data-job-id="${job.id}">Edit</button>
              <button type="button" class="btn btn-outline btn-sm delete-admin-job-btn" data-job-id="${job.id}" style="color: #dc2626; border-color: #fca5a5;">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".edit-admin-job-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const job = JobStorage.getJobById(btn.dataset.jobId);
        if (!job) return;
        document.getElementById("edit-job-id").value = job.id;
        document.getElementById("edit-job-title").value = job.title;
        document.getElementById("edit-job-location").value = job.location;
        document.getElementById("edit-job-status").value = job.status || "Active";
        document.getElementById("edit-job-salary-min").value = job.salaryMin;
        document.getElementById("edit-job-salary-max").value = job.salaryMax;
        ModalHandler.open("admin-edit-job-modal");
      });
    });

    tbody.querySelectorAll(".delete-admin-job-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const jobId = btn.dataset.jobId;
        JobStorage.deleteJob(jobId);
        renderJobsTable();
        initAdminDashboard();
        showToast("Requisition permanently delisted from portal.");
      });
    });
  }

  const editForm = document.getElementById("admin-edit-job-form");
  if (editForm) {
    editForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const jobId = document.getElementById("edit-job-id").value;
      JobStorage.updateJob(jobId, {
        title: document.getElementById("edit-job-title").value.trim(),
        location: document.getElementById("edit-job-location").value.trim(),
        status: document.getElementById("edit-job-status").value,
        salaryMin: document.getElementById("edit-job-salary-min").value,
        salaryMax: document.getElementById("edit-job-salary-max").value
      });
      ModalHandler.close("admin-edit-job-modal");
      renderJobsTable();
      initAdminDashboard();
      showToast("Requisition changes saved to live directory.");
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderJobsTable);
  renderJobsTable();
}

function initAdminApplicantsTable() {
  const tbody = document.getElementById("admin-applicants-tbody");
  if (!tbody || typeof JobStorage === "undefined") return;

  const searchInput = document.getElementById("admin-applicants-search");

  function renderApplicantsTable() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const applicants = JobStorage.getApplications().filter(a =>
      !query ||
      a.candidateName.toLowerCase().includes(query) ||
      a.jobTitle.toLowerCase().includes(query) ||
      a.company.toLowerCase().includes(query)
    );

    if (applicants.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">No matching candidate submissions found.</td></tr>`;
      return;
    }

    tbody.innerHTML = applicants.map(a => `
      <tr id="applicant-row-${a.id}">
        <td>
          <strong>${a.candidateName}</strong>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${a.jobTitle}</div>
        </td>
        <td>${a.company}</td>
        <td>${a.appliedDate}</td>
        <td><span class="badge ${a.statusClass}">${a.status}</span></td>
        <td>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary btn-sm advance-app-btn" data-app-id="${a.id}" data-current-status="${a.status}">Advance</button>
            <button type="button" class="btn btn-outline btn-sm review-app-btn" data-app-id="${a.id}">View CV</button>
          </div>
        </td>
      </tr>
    `).join("");

    const nextStageMap = {
      "Submitted": "Under Review",
      "Under Review": "Interview Scheduled",
      "Interview Scheduled": "Offered",
      "Offered": "Offered",
      "Declined": "Under Review"
    };

    tbody.querySelectorAll(".advance-app-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextStatus = nextStageMap[btn.dataset.currentStatus] || "Interview Scheduled";
        JobStorage.updateApplicationStatus(btn.dataset.appId, nextStatus);
        renderApplicantsTable();
        initAdminDashboard();
        showToast(`Candidate pipeline stage updated to "${nextStatus}".`);
      });
    });

    tbody.querySelectorAll(".review-app-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const app = JobStorage.getApplications().find(x => x.id === btn.dataset.appId);
        if (!app) return;

        document.getElementById("adm-app-id").value = app.id;
        document.getElementById("adm-app-name").textContent = app.candidateName;
        document.getElementById("adm-app-role").textContent = `${app.jobTitle} • ${app.company}`;
        const badge = document.getElementById("adm-app-status-badge");
        badge.textContent = app.status;
        badge.className = `badge ${app.statusClass}`;
        document.getElementById("adm-app-email").textContent = app.candidateEmail || "Not provided";
        document.getElementById("adm-app-phone").textContent = app.phone || "Not provided";
        document.getElementById("adm-app-resume").textContent = app.resumeName || "Executive_Resume.pdf";
        const idTypeEl = document.getElementById("adm-app-id-type");
        const idNumEl = document.getElementById("adm-app-id-number");
        const idFileEl = document.getElementById("adm-app-id-file");
        if (idTypeEl) idTypeEl.textContent = app.idType || "Government ID";
        if (idNumEl) idNumEl.textContent = app.idNumber || "Provided";
        if (idFileEl) idFileEl.textContent = app.idFileName || "Verified_ID_Document.pdf";
        document.getElementById("adm-app-notes").textContent = app.notes || "Direct executive application submission.";
        document.getElementById("adm-app-status-select").value = app.status;
        document.getElementById("adm-app-interview-note").value = app.interviewDetails || "";

        ModalHandler.open("admin-applicant-modal");
      });
    });
  }

  const statusForm = document.getElementById("admin-applicant-status-form");
  if (statusForm) {
    statusForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const appId = document.getElementById("adm-app-id").value;
      const newStatus = document.getElementById("adm-app-status-select").value;
      const note = document.getElementById("adm-app-interview-note").value;

      JobStorage.updateApplicationStatus(appId, newStatus, note);
      ModalHandler.close("admin-applicant-modal");
      renderApplicantsTable();
      initAdminDashboard();
      showToast(`Candidate dossier updated (${newStatus}).`);
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderApplicantsTable);
  renderApplicantsTable();
}

function initAdminCompaniesTable() {
  const tbody = document.getElementById("admin-companies-tbody");
  if (!tbody || typeof CompanyStorage === "undefined") return;

  function renderCompaniesTable() {
    const companies = CompanyStorage.getCompanies();
    const liveJobs = typeof JobStorage !== "undefined" ? JobStorage.getJobs() : [];

    tbody.innerHTML = companies.map(comp => {
      const count = liveJobs.filter(j => j.company.toLowerCase() === comp.name.toLowerCase()).length;
      return `
        <tr>
          <td>
            <strong>${comp.name}</strong>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${comp.sector}</div>
          </td>
          <td>${comp.location}</td>
          <td>${count} Active Requisition${count === 1 ? '' : 's'}</td>
          <td><span class="badge ${comp.tier.includes('SOC2') || comp.tier === 'Institutional' ? 'badge-remote' : 'badge-fulltime'}">${comp.tier}</span></td>
          <td>
            <select class="form-control admin-tier-select" data-comp-id="${comp.id}" style="padding: 0.35rem 0.5rem; font-size: 0.8rem; width: auto;">
              <option value="SOC2 Tier-1" ${comp.tier === "SOC2 Tier-1" ? "selected" : ""}>SOC2 Tier-1</option>
              <option value="Verified Enterprise" ${comp.tier === "Verified Enterprise" ? "selected" : ""}>Verified Enterprise</option>
              <option value="Institutional" ${comp.tier === "Institutional" ? "selected" : ""}>Institutional</option>
              <option value="Verified High Growth" ${comp.tier === "Verified High Growth" ? "selected" : ""}>Verified High Growth</option>
            </select>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".admin-tier-select").forEach(sel => {
      sel.addEventListener("change", () => {
        CompanyStorage.updateCompanyTier(sel.dataset.compId, sel.value);
        renderCompaniesTable();
        showToast(`Partner verification tier updated to "${sel.value}".`);
      });
    });
  }

  const addCompForm = document.getElementById("admin-add-company-form");
  if (addCompForm) {
    addCompForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sectorRaw = document.getElementById("new-comp-sector").value.split("|");
      CompanyStorage.addCompany({
        name: document.getElementById("new-comp-name").value.trim(),
        sectorKey: sectorRaw[0],
        sector: sectorRaw[1] || "Enterprise Partner",
        tier: document.getElementById("new-comp-tier").value,
        location: document.getElementById("new-comp-location").value.trim(),
        description: document.getElementById("new-comp-desc").value.trim()
      });

      ModalHandler.close("admin-add-company-modal");
      addCompForm.reset();
      renderCompaniesTable();
      initAdminDashboard();
      showToast("New enterprise partner authorized & added to directory.");
    });
  }

  renderCompaniesTable();
}

function initAdminInquiriesTable() {
  const tbody = document.getElementById("admin-inquiries-tbody");
  if (!tbody || typeof JobStorage === "undefined") return;

  const inquiries = JobStorage.getInquiries();
  if (inquiries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 1.5rem; color: var(--text-muted);">No open inquiries.</td></tr>`;
    return;
  }

  tbody.innerHTML = inquiries.map(inq => `
    <tr>
      <td><strong>${inq.id}</strong></td>
      <td>${inq.name}<div style="font-size: 0.75rem; color: var(--text-muted);">${inq.email}</div></td>
      <td>${inq.org}</td>
      <td><span class="badge badge-fulltime">${inq.type}</span></td>
      <td>${inq.date}</td>
      <td><span class="badge badge-remote">${inq.status}</span></td>
    </tr>
  `).join("");
}

function initAdminPostJobForm() {
  const form = document.getElementById("admin-post-job-form");
  if (!form || typeof JobStorage === "undefined") return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("admin-job-title").value.trim();
    const category = document.getElementById("admin-category").value;
    const type = document.getElementById("admin-type").value;
    const salaryMin = document.getElementById("admin-salary-min").value;
    const salaryMax = document.getElementById("admin-salary-max").value;
    const company = document.getElementById("admin-company").value.trim();
    const location = document.getElementById("admin-loc").value.trim();
    const overview = document.getElementById("admin-desc").value.trim();

    JobStorage.addJob({
      title,
      category,
      type,
      salaryMin,
      salaryMax,
      company,
      location,
      overview,
      isUrgent: true
    });

    showToast(`Requisition "${title}" published directly to live portal!`);
    setTimeout(() => {
      window.location.href = "manage-jobs.html";
    }, 1000);
  });
}
