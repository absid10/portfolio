/**
 * Structured experience timeline data and renderer for #experience.
 * Plain hyphens are used intentionally throughout (no em dashes).
 */

/**
 * @typedef {Object} ExperienceRole
 * @property {string} title - Role title.
 * @property {string} employmentType - Employment type (e.g. "Full-time", "Internship", "Self-employed").
 * @property {string} dates - Formatted date range and optional duration.
 * @property {string} location - Work location and mode.
 * @property {boolean} [isCurrent] - Whether this role is currently active.
 * @property {string[]} bullets - Key responsibilities and achievements.
 */

/**
 * @typedef {Object} ExperienceCompany
 * @property {string} company - Company or organization name.
 * @property {string} [logo] - Relative path to company logo image.
 * @property {"cover" | "contain"} [logoFit] - CSS object-fit for logo image.
 * @property {string} [logoBg] - Background color behind logo image.
 * @property {string} initial - Fallback initials if no logo is available.
 * @property {string} totalDuration - Overall tenure at the company.
 * @property {boolean} [isCurrent] - Whether the user is currently at this company.
 * @property {string} [companyUrl] - Optional external company URL.
 * @property {string} [companyUrlLabel] - Accessible label for external link.
 * @property {ExperienceRole[]} roles - Roles ordered newest first.
 */

/** @type {ExperienceCompany[]} */
const EXPERIENCE_DATA = [
  {
    company: "Quartoloom Solutions",
    logo: "assets/images/quartoloom-logo.png",
    logoFit: "contain",
    logoBg: "#ffffff",
    initial: "QS",
    totalDuration: "Aug 2026 - Present",
    isCurrent: true,
    roles: [
      {
        title: "Software Engineer",
        employmentType: "Full-time",
        dates: "Dec 2026 - Present",
        location: "Pune, Maharashtra, India (On-site)",
        isCurrent: true,
        bullets: [
          "Joined full-time after the internship, working on SQL and data integration tasks with the project team.",
        ],
      },
      {
        title: "Software Developer Intern",
        employmentType: "Internship",
        dates: "Aug 2026 - Nov 2026",
        location: "Pune, Maharashtra, India (On-site)",
        isCurrent: false,
        bullets: [
          "Worked with SQL Server (SSMS) and SSIS in Visual Studio on data integration tasks, writing SQL queries.",
          "Performed QA testing and API testing of REST APIs, executing test cases and reporting defects.",
          "Upskilled in Django for backend development and earned the Claude Certified Developer - Foundations certification (Anthropic).",
        ],
      },
    ],
  },
  {
    company: "Amdox Technologies",
    logo: "assets/images/amdox_logo.png",
    logoFit: "contain",
    logoBg: "#ffffff",
    initial: "AT",
    totalDuration: "Apr 2026 - Jul 2026",
    isCurrent: false,
    roles: [
      {
        title: "Web Developer Intern",
        employmentType: "Internship",
        dates: "Apr 2026 - Jul 2026",
        location: "Remote",
        isCurrent: false,
        bullets: [
          "Built the frontend of an AI-powered cloud ERP suite in a four-member team using React and TypeScript, covering modules such as Finance, HR, and Supply Chain.",
          "Designed a responsive dashboard UI and login flow for the application.",
        ],
      },
    ],
  },
  {
    company: "AyeBeesTech",
    logo: "assets/images/ayebeestech-dark.jpg",
    logoFit: "cover",
    logoBg: "#000000",
    initial: "AB",
    totalDuration: "Jan 2026 - Aug 2026",
    isCurrent: false,
    companyUrl: "https://www.linkedin.com/company/ayebeestech",
    companyUrlLabel: "LinkedIn",
    roles: [
      {
        title: "Founder & Full-Stack Developer",
        employmentType: "Self-employed",
        dates: "Jan 2026 - Aug 2026",
        location: "Remote",
        isCurrent: false,
        bullets: [
          "Founded a software studio delivering full-stack web apps for small businesses, handling development and deployment end-to-end.",
          "Built and shipped a full-stack ERP web app for a client, independently managing the development lifecycle.",
        ],
      },
    ],
  },
];

(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderLogo(item) {
    if (item.logo) {
      var fit = item.logoFit === "contain" ? "contain" : "cover";
      var pad = fit === "contain" ? "4px" : "0";
      var bg = item.logoBg || "#ffffff";
      return (
        '<div class="exp-logo-wrap" style="background: ' +
        escapeHtml(bg) +
        ';">' +
        '<img src="' +
        escapeHtml(item.logo) +
        '" alt="' +
        escapeHtml(item.company) +
        ' Logo" style="object-fit: ' +
        fit +
        "; padding: " +
        pad +
        ';" />' +
        "</div>"
      );
    }
    return (
      '<div class="exp-logo-wrap exp-logo-initial" aria-hidden="true">' +
      escapeHtml(item.initial || item.company.slice(0, 2).toUpperCase()) +
      "</div>"
    );
  }

  function renderBullets(bullets) {
    if (!Array.isArray(bullets) || !bullets.length) return "";
    var items = bullets
      .map(function (text) {
        return "<li>" + escapeHtml(text) + "</li>";
      })
      .join("");
    return '<ul class="exp-bullets">' + items + "</ul>";
  }

  function renderRoleBlock(role) {
    return (
      '<div class="exp-role-content">' +
      '<div class="exp-role-title-row">' +
      '<h4 class="exp-role-title">' +
      escapeHtml(role.title) +
      "</h4>" +
      '<span class="exp-role-sep" aria-hidden="true">&middot;</span>' +
      '<span class="exp-emp-type">' +
      escapeHtml(role.employmentType) +
      "</span>" +
      "</div>" +
      '<div class="exp-role-meta">' +
      '<span class="exp-meta-item">' +
      escapeHtml(role.dates) +
      "</span>" +
      '<span class="exp-meta-sep" aria-hidden="true">&middot;</span>' +
      '<span class="exp-meta-item">' +
      escapeHtml(role.location) +
      "</span>" +
      "</div>" +
      renderBullets(role.bullets) +
      "</div>"
    );
  }

  function renderCompanyCard(item, index) {
    var isMultiRole = Array.isArray(item.roles) && item.roles.length > 1;
    var cardClasses = ["exp-card"];
    if (item.isCurrent) cardClasses.push("is-current");
    if (isMultiRole) cardClasses.push("has-timeline");

    var companyLinkHtml = item.companyUrl
      ? '<a href="' +
        escapeHtml(item.companyUrl) +
        '" target="_blank" rel="noopener noreferrer" class="exp-company-link">' +
        escapeHtml(item.companyUrlLabel || "Website") +
        ' <i class="ph ph-arrow-up-right" aria-hidden="true"></i></a>'
      : "";

    var liveDotHtml = item.isCurrent
      ? '<span class="exp-live-dot" aria-hidden="true"></span>'
      : "";

    var bodyHtml = "";
    if (isMultiRole) {
      var rolesHtml = item.roles
        .map(function (role) {
          var itemClass = role.isCurrent
            ? "exp-role-item is-current"
            : "exp-role-item";
          return '<div class="' + itemClass + '">' + renderRoleBlock(role) + "</div>";
        })
        .join("");
      bodyHtml = '<div class="exp-roles-timeline">' + rolesHtml + "</div>";
    } else if (item.roles && item.roles.length === 1) {
      bodyHtml = '<div class="exp-single-role">' + renderRoleBlock(item.roles[0]) + "</div>";
    }

    var delay = Math.min(index * 80, 240);
    return (
      '<article class="' +
      cardClasses.join(" ") +
      '" data-aos="fade-up" data-aos-duration="900" data-aos-delay="' +
      delay +
      '">' +
      '<header class="exp-company-header">' +
      renderLogo(item) +
      '<div class="exp-company-meta">' +
      '<div class="exp-company-title-group">' +
      '<div class="exp-company-name-row">' +
      '<h3 class="exp-company-name">' +
      escapeHtml(item.company) +
      "</h3>" +
      companyLinkHtml +
      "</div>" +
      "</div>" +
      '<span class="exp-company-tenure">' +
      liveDotHtml +
      escapeHtml(item.totalDuration) +
      "</span>" +
      "</div>" +
      "</header>" +
      bodyHtml +
      "</article>"
    );
  }

  function mountExperienceTimeline() {
    var container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = EXPERIENCE_DATA.map(renderCompanyCard).join("");

    if (window.AOS && typeof window.AOS.refresh === "function") {
      window.AOS.refresh();
    }
    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
      window.ScrollTrigger.refresh();
    }
  }

  window.EXPERIENCE_DATA = EXPERIENCE_DATA;
  mountExperienceTimeline();
})();
