const data = window.PORTFOLIO;
const $ = (selector, scope = document) => scope.querySelector(selector);
const esc = (text = "") => String(text).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));

/* Image handling is deliberate: photos fill the frame, while CAD, plots, and diagrams sit on a quiet technical canvas. */
const PROJECT_VISUALS = {
  "multimaterial-hand": { fit: "cover", theme: "photo" },
  "tilt-sensor": { fit: "contain", theme: "technical" },
  "vision-hand": { fit: "cover", theme: "dark-photo" },
  "self-balancing": { fit: "cover", theme: "dark-photo" },
  "aerial-ground": { fit: "contain", theme: "diagram" },
  "linkage-pushing": { fit: "contain", theme: "technical" },
  "parallel-wrist": { fit: "contain", theme: "diagram" },
  "ur5e": { fit: "contain", theme: "diagram" }
};

function visualClass(project) {
  const visual = PROJECT_VISUALS[project.id] || { fit: "cover", theme: "photo" };
  return `fit-${visual.fit} theme-${visual.theme}`;
}

function compactVisualClass(item) {
  const title = item.title.toLowerCase();
  if (title.includes("localization") || title.includes("thermal")) return "fit-contain theme-diagram";
  return "fit-cover theme-photo";
}

const featuredCard = project => `
  <article class="featured-card reveal ${visualClass(project)}" data-project-card="${project.id}">
    <button class="project-open" type="button" data-project="${project.id}" aria-label="Open ${esc(project.title)} case study">
      <figure class="project-media">
        <img src="${project.hero}" alt="${esc(project.alt)}" loading="lazy" />
      </figure>
      <div class="card-copy">
        <p class="micro">${esc(project.category)}</p>
        <h3>${esc(project.title)}</h3>
        <p>${esc(project.summary)}</p>
        <ul class="tags">${project.tags.map(tag => `<li>${esc(tag)}</li>`).join("")}</ul>
        <span class="case-link"><span>View project</span><b aria-hidden="true">↗</b></span>
      </div>
    </button>
  </article>`;

const compactCard = item => `
  <article class="compact-card reveal ${compactVisualClass(item)}">
    ${item.image
      ? `<figure class="compact-media"><img src="${item.image}" alt="Visual documentation for ${esc(item.title)}" loading="lazy" /></figure>`
      : `<div class="documentation-mark" aria-hidden="true"><span>DOC</span><i></i><i></i><i></i></div>`}
    <div class="compact-copy">
      <p class="micro">${esc(item.label)}</p>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.summary)}</p>
      <ul class="tags">${item.tags.map(tag => `<li>${esc(tag)}</li>`).join("")}</ul>
      ${item.status ? `<p class="status">○ ${esc(item.status)}</p>` : ""}
    </div>
  </article>`;

const chapterHeader = (label, description, modifier = "") => `
  <header class="chapter-heading ${modifier} reveal">
    <p class="chapter-mark">
      <span class="chapter-label">${label}</span>
    </p>
    <p class="chapter-description">${description}</p>
  </header>`;

$("#main").innerHTML = `
  <section class="hero" id="home">
    <video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="assets/hand/vision-demo-poster.jpg" aria-hidden="true">
      <source src="assets/hand/vision-demo.mp4" type="video/mp4" />
    </video>
    <div class="hero-shade" aria-hidden="true"></div>
    <div class="hero-inner">
      <div class="hero-copy reveal">
        <p class="kicker">Mechanical Engineering · Mechatronics <span>Boston, MA</span></p>
        <h1>Wenbo Cai</h1>
        <p class="hero-lede">M.S. Mechanical Engineering student at Northeastern University focused on robotic mechanisms, rapid hardware prototyping, and the sensing and control systems that make them work.</p>
        <div class="hero-actions" aria-label="Start here">
          <a class="button button-primary button-explore" href="#mechanical"><span class="button-copy"><small>Start here</small>Explore projects</span><b aria-hidden="true">↓</b></a>
          <a class="button button-secondary" href="assets/resume/Wenbo_Cai_Resume.pdf" target="_blank"><span class="button-copy"><small>Background</small>View resume</span><b aria-hidden="true">↗</b></a>
        </div>
        <p class="hero-guidance">Browse project case studies, design work, and control systems.</p>
      </div>
      <p class="hero-video-label"><span>Live system</span>Vision-Controlled Cable-Driven Robotic Hand</p>
    </div>
  </section>

  <section class="workflow-strip" aria-label="End-to-end engineering workflow">
    <div class="workflow-list" role="list">
      <span class="workflow-step" role="listitem">Design &amp; analyze</span>
      <span class="workflow-connector" aria-hidden="true">
        <svg viewBox="0 0 72 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 10H62" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M53 2L62 10L53 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="workflow-step" role="listitem">Fabricate &amp; assemble</span>
      <span class="workflow-connector" aria-hidden="true">
        <svg viewBox="0 0 72 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 10H62" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M53 2L62 10L53 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="workflow-step" role="listitem">Integrate sensing</span>
      <span class="workflow-connector" aria-hidden="true">
        <svg viewBox="0 0 72 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 10H62" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M53 2L62 10L53 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="workflow-step" role="listitem">Control &amp; validate</span>
    </div>
  </section>

  <section class="section category" id="mechanical">
    ${chapterHeader("Mechanical Design<br />&amp; Prototyping", "Mechanism design, sensor prototypes, and robotic structures developed with manufacturing, assembly, and system interfaces in view.", "chapter-heading-mechanical")}
    <div class="featured-grid mechanical-project-grid">
      ${data.featured.filter(p => ["multimaterial-hand", "tilt-sensor", "aerial-ground", "linkage-pushing"].includes(p.id)).map(featuredCard).join("")}
    </div>
  </section>

  <section class="section category dark" id="robotics">
    ${chapterHeader("Robotics<br />&amp; Controls", "Control work across vision teleoperation, embedded stabilization, localization, robot kinematics, and optimal control.")}
    <div class="compact-grid robotics-grid">
      ${["vision-hand", "self-balancing", "ur5e", "parallel-wrist"].map(id => featuredCard(data.featured.find(p => p.id === id))).join("")}
      ${data.robotics.map(compactCard).join("")}
    </div>
  </section>

  <section class="section category" id="experience">
    ${chapterHeader("Additional<br />Experience", "Hands-on experience with manufacturing systems, motion logic, machine troubleshooting, and industrial automation.")}
    <div class="compact-grid experience-grid">${data.experience.map(compactCard).join("")}</div>
  </section>

  <section class="about" id="about">
    <figure class="about-mark reveal">
      <img src="assets/about/wenbo-cai-portrait.jpg" alt="Wenbo Cai outdoors in Boston" />
      <figcaption><span>Wenbo Cai</span><b>Boston, MA</b></figcaption>
    </figure>
    <div class="about-copy reveal">
      <p class="chapter-mark chapter-mark-inline"><span class="chapter-label">About</span></p>
      <p>I’m pursuing an M.S. in Mechanical Engineering at Northeastern University and working as a researcher in the BEST Group. I’m seeking robotics, mechatronics, and mechanical design roles where I can connect physical design with controls, rather than hand work off at the subsystem boundary.</p>
      <div class="about-facts"><p><span>Education</span>M.S. Mechanical Engineering, Northeastern University · GPA 3.92</p><p><span>Current</span>Researcher, BEST Group · February 2026–Present</p><p><span>Focus</span>Mechanical design · Prototyping · Robotics controls · System integration</p><p><span>Based</span>Boston, Massachusetts</p></div>
    </div>
  </section>

  <section class="section resume" id="resume">
    ${chapterHeader("Resume", "Mechanical design and manufacturing experience backed by robotics controls, embedded systems, and hands-on validation.")}
    <div class="resume-profile reveal">
      <div class="resume-intro">
        <p class="micro">Current resume</p>
        <h3>Wenbo Cai</h3>
        <p>Mechanical Engineering · Mechatronics<br />Boston, MA · +1 (857) 919-9671</p>
        <div class="resume-actions"><a class="button button-primary" href="assets/resume/Wenbo_Cai_Resume.pdf" target="_blank">Open resume <span>↗</span></a><a class="text-link" href="assets/resume/Wenbo_Cai_Resume.pdf" download>Download PDF ↓</a></div>
      </div>
      <div class="resume-details">
        <section><p class="micro">Education</p><h3>Northeastern University</h3><p>M.S. Mechanical Engineering · GPA 3.92<br />September 2025–December 2027</p><h3>Hubei University of Technology</h3><p>B.S. Mechanical Engineering · 2020–2025</p></section>
        <section><p class="micro">Experience</p><h3>BEST Group · Researcher</h3><p>Robotic-hand design, multi-material fabrication, sensor integration, and experimental validation.</p><h3>Hubei Modern Manufacturing Quality Engineering Key Laboratory</h3><p>CNC troubleshooting, motion control, G-code, interpolation, HMI development, and milling validation.</p></section>
        <section class="resume-skills"><p class="micro">Engineering stack</p><ul class="tags"><li>SolidWorks</li><li>ANSYS</li><li>Mastercam</li><li>CNC / G-code</li><li>3D Printing</li><li>STM32</li><li>ROS2</li><li>MuJoCo</li><li>Python / C++</li><li>MATLAB / Simulink</li><li>PID / LQR</li><li>Sensor Integration</li></ul></section>
      </div>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="contact-inner">
      ${chapterHeader("Contact", "Open to robotics, mechatronics, and mechanical design opportunities.", "chapter-heading-contact")}
      <div class="contact-links"><a href="mailto:cai.wenb@northeastern.edu">cai.wenb@northeastern.edu <span>↗</span></a><a href="tel:+18579199671">+1 (857) 919-9671 <span>↗</span></a><a href="https://www.linkedin.com/in/wenbo-cai" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
    </div>
  </section>`;

const dialog = $("#project-dialog");
const dialogContent = $("#dialog-content");

function mediaClasses(title, type) {
  const wide = ["SolidWorks design", "Assembly drawing", "Structural analysis", "Motion demonstration", "Six-state Simulink LQR model", "Pitch and yaw input branches", "Numerical Jacobian response", "Workspace-to-actuator mapping"].includes(title);
  const portrait = ["Assembled prototype", "Balance and steering demonstration"].includes(title);
  const technical = ["SolidWorks design", "Assembly drawing", "Structural analysis", "5-axis toolpath generation", "Electrode toolpath layout", "CAD view", "System CAD", "Task-space setup", "Simulation model", "Circular tracking", "Six-state Simulink LQR model", "Numerical Jacobian response", "Workspace-to-actuator mapping"].includes(title);
  return `${wide ? "media-wide" : ""} ${portrait ? "media-portrait" : ""} ${technical ? "media-technical" : "media-photo"} ${type === "video" ? "media-video" : ""}`.trim();
}

function renderMedia([src, title, caption, type, poster]) {
  let media;
  if (type === "video") {
    media = `<video controls preload="metadata" poster="${poster || "assets/hand/vision-demo-poster.jpg"}"><source src="${src}" type="video/mp4" /></video>`;
  } else {
    media = `<a class="media-open" href="${src}" target="_blank" aria-label="Open ${esc(title)}"><img src="${src}" alt="${esc(caption)}" loading="lazy" /></a>`;
  }
  return `<figure class="${mediaClasses(title, type)}"><div class="media-frame">${media}</div><figcaption><b>${esc(title)}</b><span>${esc(caption)}</span></figcaption></figure>`;
}

function openProject(id) {
  const p = data.featured.find(project => project.id === id);
  if (!p) return;
  const visual = PROJECT_VISUALS[p.id] || { fit: "cover", theme: "photo" };
  dialog.dataset.project = p.id;
  dialogContent.innerHTML = `
    <header class="dialog-hero"><p class="micro">${esc(p.category)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p>${esc(p.summary)}</p></header>
    <figure class="dialog-lead fit-${visual.fit} theme-${visual.theme}"><img src="${p.hero}" alt="${esc(p.alt)}" /></figure>
    ${p.note ? `<aside class="credit"><b>Validation scope</b><p>${esc(p.note)}</p></aside>` : ""}
    <div class="case-grid">
      <section><p class="micro">Objective</p><h3>${esc(p.objective)}</h3></section>
      <section><p class="micro">My contribution</p><ul>${p.contribution.map(item => `<li>${esc(item)}</li>`).join("")}</ul></section>
      <section><p class="micro">Design / control approach</p><p>${esc(p.approach)}</p></section>
      <section><p class="micro">Outcome</p><p>${esc(p.outcome)}</p><div class="project-links">${p.report ? `<a class="text-link" href="${p.report}" target="_blank">Read technical report <span>↗</span></a>` : ""}${p.demo ? `<a class="text-link" href="${p.demo}" target="_blank" rel="noreferrer">Watch demonstration <span>↗</span></a>` : ""}</div></section>
    </div>
    <div class="dialog-gallery">${p.media.map(renderMedia).join("")}</div>`;
  dialog.showModal();
  document.body.classList.add("dialog-open");
}

document.addEventListener("click", event => {
  const opener = event.target.closest(".project-open");
  if (opener) openProject(opener.dataset.project);
});

$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { document.body.classList.remove("dialog-open"); delete dialog.dataset.project; });

const menuButton = $(".menu-button");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  $("#site-nav").classList.toggle("open", !open);
});
document.querySelectorAll(".site-nav a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  $("#site-nav").classList.remove("open");
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
$("#year").textContent = new Date().getFullYear();
