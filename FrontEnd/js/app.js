const projects = [
  {
    id: 'flowboard',
    title: 'Flowboard',
    category: 'Full Stack',
    summary: 'A focused workspace for shipping projects with more clarity.',
    stack: ['JavaScript', 'Node.js', 'SQL'],
    preview: 'assets/preview-flowboard.svg',
    features: ['Live task collaboration with instant updates', 'Role-based access for distributed teams', 'Responsive analytics dashboard'],
    architecture: 'A REST API with a lightweight relational data model, separated into project, task, and user domains.'
  },
  {
    id: 'insight-ai',
    title: 'Insight AI',
    category: 'AI/ML',
    summary: 'Turn raw business data into answers your team can act on.',
    stack: ['Python', 'AI/ML', 'SQL'],
    preview: 'assets/preview-ai.svg',
    features: ['Natural-language data exploration', 'Automated insight summaries', 'Secure CSV data processing'],
    architecture: 'A Python analysis service transforms uploaded data into validated insights, served through a concise dashboard.'
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    category: 'Java',
    summary: 'A student community platform built for events and opportunities.',
    stack: ['Java', 'Frontend', 'SQL'],
    preview: 'assets/preview-campus.svg',
    features: ['Event discovery and RSVP flow', 'Club and student profiles', 'Searchable opportunities board'],
    architecture: 'A modular Java backend provides authenticated APIs to a clean, mobile-first frontend.'
  },
  {
    id: 'pulse-api',
    title: 'Pulse API',
    category: 'Backend',
    summary: 'A reliable API service for health and habit tracking.',
    stack: ['JavaScript', 'Backend', 'SQL'],
    preview: 'assets/preview-flowboard.svg',
    features: ['Token-based authentication', 'Documented versioned endpoints', 'Data validation and tests'],
    architecture: 'A structured API layer uses controllers, services, and a database adapter for testable data operations.'
  },
  {
    id: 'portfolio-kit',
    title: 'Portfolio Kit',
    category: 'Frontend',
    summary: 'An accessible starter kit for memorable personal sites.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    preview: 'assets/preview-campus.svg',
    features: ['Theme-aware design tokens', 'Accessible navigation patterns', 'No-framework performant build'],
    architecture: 'Semantic HTML, modular CSS, and a small JavaScript layer keep the experience fast and easy to maintain.'
  },
  {
    id: 'query-lab',
    title: 'Query Lab',
    category: 'SQL',
    summary: 'Visual SQL learning exercises with helpful feedback.',
    stack: ['SQL', 'Python', 'Frontend'],
    preview: 'assets/preview-ai.svg',
    features: ['Guided SQL challenges', 'In-browser result previews', 'Progress tracking'],
    architecture: 'A simple Python validation service evaluates queries against a sandboxed sample database.'
  }
];

const groups = [
  ['01', 'Frontend', 'Crafting responsive, accessible interfaces that feel natural on every screen.', ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Accessibility']],
  ['02', 'Backend', 'Building clear, maintainable application logic and dependable APIs.', ['Node.js', 'Java', 'Python', 'REST APIs', 'Authentication']],
  ['03', 'Data & Databases', 'Organising information into useful, well-structured product experiences.', ['SQL', 'PostgreSQL', 'Data Modelling', 'Data Analysis', 'Query Optimisation']],
  ['04', 'Tools & Workflow', 'Using thoughtful tools and workflows to make collaboration smoother.', ['Git & GitHub', 'Docker', 'Figma', 'VS Code', 'Agile Workflow']]
];

const main = document.querySelector('#main');
const $ = (selector, root = document) => root.querySelector(selector);
const adminCreds = { username: 'admin', password: 'carbonmint' };

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAdminStatus() {
  return localStorage.getItem('portfolio-admin') === 'true';
}

function setAdminStatus(active) {
  localStorage.setItem('portfolio-admin', active ? 'true' : 'false');
}

function link(label, href, kind = 'primary') {
  return `<a class="button ${kind}" href="${href}" ${href.startsWith('/') ? 'data-link' : ''}>${label} <span>→</span></a>`;
}

function badge(items) {
  return `<div class="badges">${items.map(item => `<span class="badge">${escapeHtml(item)}</span>`).join('')}</div>`;
}

function card(project, full = false) {
  const index = projects.findIndex(item => item.id === project.id) + 1;
  const preview = project.preview || 'assets/preview-flowboard.svg';
  return `
    <article class="project-card">
      <div class="project-visual">
        <div class="project-preview" style="background-image: url('${preview}')"></div>
        <span class="project-badge">0${index} / ${escapeHtml(project.category)}</span>
      </div>
      <div class="project-card-body">
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.summary)}</p>
        ${badge(project.stack)}
        ${full ? `<div class="project-actions"><a href="/projects/${project.id}" data-link>View case study →</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a></div>` : `<a class="card-link" href="/projects/${project.id}" data-link>Explore project →</a>`}
      </div>
    </article>
  `;
}

function home() {
  return `
    <section class="section hero">
      <div>
        <p class="eyebrow">Hello, I’m Aria — a developer</p>
        <h1>I build thoughtful digital experiences.</h1>
        <p class="hero-copy">I turn ideas into dependable, human-centered web applications — blending elegant interfaces with clear product thinking.</p>
        <p class="typing"><span id="typed"></span><span class="cursor"></span></p>
        <div class="button-row">
          ${link('View Work', '/projects')}
          ${link('Get in Touch', '/contact', 'ghost')}
        </div>
        <div class="socials">
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="mailto:hello@ariadev.dev">Email ↗</a>
        </div>
      </div>
      <div class="hero-card hero-portrait-card">
        <div class="hero-portrait-shell">
          <img class="hero-portrait" src="assets/profile-photo.svg" alt="Profile portrait of Aria Dev">
          <div class="hero-portrait-badge">Available for opportunities</div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Selected work</p>
          <h2>Projects with purpose.</h2>
        </div>
        <p>A selection of products designed to feel calm, useful, and memorable.</p>
      </div>
      <div class="project-grid">${projects.slice(0, 3).map(project => card(project)).join('')}</div>
      <div class="skills-widget">
        <div>
          <p class="eyebrow">Core toolkit</p>
          <h3>Built across the stack.</h3>
          <p>From interface details to data architecture, I enjoy the whole path from idea to product.</p>
        </div>
        <div class="terminal-shell">
          <div class="line"><span class="token-key">const</span> stack = [<span class="token-string">'JavaScript'</span>, <span class="token-string">'Node.js'</span>, <span class="token-string">'SQL'</span>];</div>
          <div class="line"><span class="token-comment">// product-minded, reliable, and accessible</span></div>
          <div class="line"><span class="token-key">return</span> <span class="token-string">'thoughtful builds'</span>;</div>
        </div>
      </div>
    </section>
  `;
}

function projectsPage() {
  const filters = ['All', 'Full Stack', 'Java', 'Python', 'SQL', 'Frontend', 'Backend', 'AI/ML'];
  const isAdmin = getAdminStatus();
  return `
    <section class="section page-hero">
      <div class="page-title-row">
        <div>
          <p class="eyebrow">The work</p>
          <h1 class="page-title">A few things I’ve made.</h1>
        </div>
        ${isAdmin ? `<button class="button primary" id="add-project-toggle" type="button">Add Project <span>+</span></button>` : `<a class="button ghost" href="/login" data-link>Admin login</a>`}
      </div>
      <p class="page-intro">A mix of full-stack products, data projects, and polished frontend experiences.</p>
      <form class="manage-form is-hidden" id="project-form" novalidate>
        <div class="form-title"><h2>Add a project</h2><button class="form-close" type="button" aria-label="Close form">×</button></div>
        <div class="field">
          <label for="project-title">Project title</label>
          <input id="project-title" name="title" required placeholder="e.g. Commerce Hub">
        </div>
        <div class="field">
          <label for="project-category">Category</label>
          <select id="project-category" name="category" required>
            <option value="">Select category</option>
            ${filters.slice(1).map(item => `<option>${escapeHtml(item)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="project-image">Preview image URL</label>
          <input id="project-image" name="image" type="url" placeholder="https://example.com/project-preview.png">
        </div>
        <div class="field">
          <label for="project-description">Project description</label>
          <textarea id="project-description" name="description" required placeholder="Describe the impact and experience."></textarea>
        </div>
        <div class="field">
          <label for="project-stack">Tech stack</label>
          <input id="project-stack" name="stack" required placeholder="e.g. JavaScript, Node.js, SQL">
        </div>
        <button class="button primary" type="submit">Save Project <span>→</span></button>
        <p class="form-status" role="status"></p>
      </form>
    </section>
    <section class="section" style="padding-top:10px">
      <div class="filters">${filters.map(item => `<button class="filter ${item === 'All' ? 'active' : ''}" data-filter="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join('')}</div>
      <div class="project-grid" id="projects-grid"></div>
    </section>
  `;
}

function about() {
  return `
    <section class="section page-hero">
      <p class="eyebrow">A little about me</p>
      <h1 class="page-title">Curious by nature.<br>Deliberate by design.</h1>
      <p class="page-intro">I’m a developer who enjoys turning unclear ideas into clear, useful digital products. I care about the tiny implementation details just as much as the larger problem a product solves.</p>
      <div class="skills-widget">
        <div>
          <h3>How I work</h3>
          <p>Listen closely, prototype early, and keep the experience simple.</p>
        </div>
        <div class="terminal-shell">
          <div class="line"><span class="token-key">const</span> approach = [<span class="token-string">'user-centered'</span>, <span class="token-string">'detail-minded'</span>];</div>
          <div class="line"><span class="token-key">return</span> <span class="token-string">'clear execution'</span>;</div>
        </div>
      </div>
    </section>
  `;
}

function skills() {
  const isAdmin = getAdminStatus();
  return `
    <section class="section page-hero">
      <div class="page-title-row">
        <div>
          <p class="eyebrow">My toolkit</p>
          <h1 class="page-title">Skills that turn ideas into products.</h1>
        </div>
        ${isAdmin ? `<button class="button primary" id="add-skill-toggle" type="button">Add Skills <span>+</span></button>` : `<a class="button ghost" href="/login" data-link>Admin login</a>`}
      </div>
      <p class="page-intro">A practical, growing toolkit shaped by building projects from first sketch to final deployment.</p>
      <form class="manage-form is-hidden" id="skill-form" novalidate>
        <div class="form-title"><h2>Add a skill</h2><button class="form-close" type="button" aria-label="Close form">×</button></div>
        <div class="field">
          <label for="skill-name">Skill name</label>
          <input id="skill-name" name="name" required placeholder="e.g. TypeScript">
        </div>
        <div class="field">
          <label for="skill-category">Category</label>
          <select id="skill-category" name="category" required>
            <option value="">Select category</option>
            ${groups.map(group => `<option>${escapeHtml(group[1])}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="skill-description">Short description</label>
          <textarea id="skill-description" name="description" required placeholder="How do you use this skill?"></textarea>
        </div>
        <button class="button primary" type="submit">Save Skill <span>→</span></button>
        <p class="form-status" role="status"></p>
      </form>
    </section>
    <section class="section" style="padding-top:10px">
      <div class="skills-showcase">${groups.map(group => `
        <article class="skill-block">
          <div class="skill-block-header">
            <strong>${escapeHtml(group[1])}</strong>
          </div>
          <div class="skill-block-body">
            <p>${escapeHtml(group[2])}</p>
            ${badge(group[3])}
          </div>
        </article>
      `).join('')}</div>
    </section>
  `;
}

function contact() {
  return `
    <section class="section page-hero">
      <p class="eyebrow">Let’s connect</p>
      <h1 class="page-title">Have a project in mind?</h1>
      <p class="page-intro">Whether you have a question, an opportunity, or just want to say hi — my inbox is open.</p>
    </section>
    <section class="section contact-layout" style="padding-top:10px">
      <div>
        <h2>Start a conversation.</h2>
        <p class="page-intro">I’m always happy to hear about interesting work and thoughtful collaborations.</p>
        <div class="contact-cards">
          <div class="contact-card">
            <small>Email</small>
            <a href="mailto:hello@ariadev.dev">hello@ariadev.dev</a>
          </div>
          <div class="contact-card">
            <small>Location</small>
            <strong>India · available remotely</strong>
          </div>
          <div class="contact-card">
            <small>Social profiles</small>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div>
      <form class="manage-form" id="contact-form" novalidate>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" name="name" required placeholder="Your name">
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com">
        </div>
        <div class="field">
          <label for="subject">Subject</label>
          <input id="subject" name="subject" required placeholder="What can I help with?">
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" required placeholder="Tell me a little about your project..."></textarea>
        </div>
        <button class="button primary" type="submit">Send message <span>→</span></button>
        <p class="form-status" role="status"></p>
      </form>
    </section>
  `;
}

function loginPage() {
  return `
    <section class="section page-hero">
      <div class="login-card">
        <p class="eyebrow">Admin access</p>
        <h1 class="page-title">Secure workspace</h1>
        <p class="page-intro">Only approved administrators can manage the portfolio content.</p>
        <form class="manage-form" id="login-form" novalidate>
          <div class="field">
            <label for="admin-user">Username</label>
            <input id="admin-user" name="username" required placeholder="admin">
          </div>
          <div class="field">
            <label for="admin-pass">Password</label>
            <input id="admin-pass" name="password" type="password" required placeholder="••••••••">
          </div>
          <button class="button primary" type="submit">Sign in <span>→</span></button>
          <p class="form-status" role="status"></p>
        </form>
      </div>
    </section>
  `;
}

function detail(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return notFound();
  return `
    <section class="section page-hero">
      <p class="eyebrow">Case study / ${escapeHtml(project.category)}</p>
      <h1 class="page-title">${escapeHtml(project.title)}</h1>
      <p class="page-intro">${escapeHtml(project.summary)}</p>
      <div class="button-row">${link('View on GitHub', 'https://github.com', 'ghost')}</div>
    </section>
    <section class="section detail-grid" style="padding-top:10px">
      <article class="detail-copy">
        <div class="project-visual" style="height:260px;border-radius:12px">
          <div class="project-preview" style="background-image: url('${project.preview || 'assets/preview-flowboard.svg'}')"></div>
        </div>
        <h2>Overview</h2>
        <p>${escapeHtml(project.summary)} The experience is designed around an intuitive flow, strong visual hierarchy, and dependable interactions that work wherever people need them.</p>
        <h2>Key features</h2>
        <ul class="feature-list">${project.features.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        <h2>Product gallery</h2>
        <div class="gallery">
          <div class="project-visual"><div class="project-preview" style="background-image: url('${project.preview || 'assets/preview-flowboard.svg'}')"></div></div>
          <div class="project-visual"><div class="project-preview" style="background-image: url('assets/preview-campus.svg')"></div></div>
        </div>
      </article>
      <aside class="arch-card">
        <p class="eyebrow">Under the hood</p>
        <h3>Architecture notes</h3>
        <p>${escapeHtml(project.architecture)}</p>
        ${badge(project.stack)}
        <a class="button ghost" href="https://github.com" target="_blank" rel="noreferrer">GitHub repository ↗</a>
      </aside>
    </section>
  `;
}

function notFound() {
  return `
    <section class="section page-hero">
      <p class="eyebrow">404</p>
      <h1 class="page-title">This page wandered off.</h1>
      <p class="page-intro">The link may be out of date, but there’s plenty to explore.</p>
      <div class="button-row">${link('Back home', '/')}</div>
    </section>
  `;
}

function resolvePath() {
  if (location.protocol === 'file:') {
    return (location.hash.slice(1) || '/');
  }
  return (location.pathname.replace(/\/$/, '') || '/');
}

function render() {
  const path = resolvePath();
  const isAdmin = getAdminStatus();
  const route = path.startsWith('/projects/') ? '/projects' : path;
  main.innerHTML = path === '/' ? home() : route === '/about' ? about() : route === '/projects' ? projectsPage() : route === '/skills' ? skills() : route === '/contact' ? contact() : path === '/login' ? loginPage() : path.startsWith('/projects/') ? detail(path.split('/').pop()) : notFound();
  document.title = path === '/login' ? 'Admin Login | Aria Dev' : 'Aria Dev | Portfolio';

  document.querySelectorAll('[data-link]').forEach(linkElement => linkElement.addEventListener('click', navigate));
  document.querySelectorAll('.nav a, .mobile-menu a').forEach(anchor => anchor.classList.toggle('active', anchor.getAttribute('href') === route || (route === '/projects' && anchor.getAttribute('href') === '/projects')));

  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
  }));

  const authLink = document.querySelector('[data-auth-link]');
  if (authLink) {
    authLink.textContent = isAdmin ? 'Admin' : 'Login';
    authLink.setAttribute('href', isAdmin ? '/' : '/login');
  }

  const authButton = document.querySelector('[data-auth-button]');
  if (authButton) {
    authButton.textContent = isAdmin ? 'Logout' : 'Login';
    authButton.onclick = () => {
      if (isAdmin) {
        setAdminStatus(false);
        render();
      } else {
        navigateTo('/login');
      }
    };
  }

  if (path === '/projects') {
    setTimeout(() => {
      initProjects();
      if (isAdmin) initProjectManager();
    }, 150);
  }
  if (path === '/skills') {
    setTimeout(() => {
      initSkillManager();
    }, 150);
  }
  if (path === '/') {
    typeText();
  }
  if (path === '/contact') {
    initForm();
  }
  if (path === '/login') {
    initLoginForm();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigate(event) {
  const href = event.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('/')) return;
  event.preventDefault();
  navigateTo(href);
  closeMenu();
}

function navigateTo(href) {
  if (location.protocol === 'file:') {
    location.hash = href;
    render();
  } else {
    history.pushState({}, '', href);
    render();
  }
}

function closeMenu() {
  const menu = $('.mobile-menu');
  const button = $('.menu-toggle');
  if (!menu || !button) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  button.setAttribute('aria-expanded', 'false');
}

function initProjects() {
  const grid = $('#projects-grid');
  if (!grid) return;
  grid.innerHTML = projects.map(project => card(project, true)).join('');
  document.querySelectorAll('.filter').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      const list = projects.filter(project => filter === 'All' || project.category === filter || project.stack.includes(filter));
      grid.innerHTML = list.map(project => card(project, true)).join('') || '<div class="empty">No projects in this category yet.</div>';
      document.querySelectorAll('[data-link]').forEach(item => item.addEventListener('click', navigate));
    });
  });
}

function toggleManager(form) {
  form.classList.toggle('is-hidden');
  if (!form.classList.contains('is-hidden')) {
    form.querySelector('input, select, textarea').focus();
  }
}

function initProjectManager() {
  const form = $('#project-form');
  const toggle = $('#add-project-toggle');
  if (!form || !toggle) return;
  toggle.addEventListener('click', () => toggleManager(form));
  $('.form-close', form).addEventListener('click', () => toggleManager(form));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fd = new FormData(form);
    const status = $('.form-status', form);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const title = fd.get('title').toString().trim();
    const item = {
      id: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      title,
      category: fd.get('category').toString().trim(),
      summary: fd.get('description').toString().trim(),
      stack: fd.get('stack').toString().split(',').map(value => value.trim()).filter(Boolean),
      preview: fd.get('image').toString().trim() || 'assets/preview-flowboard.svg',
      features: ['Project details coming soon'],
      architecture: 'A new project added from the portfolio manager.'
    };
    projects.push(item);
    status.className = 'form-status success';
    status.textContent = 'Project added successfully.';
    form.reset();
    setTimeout(() => {
      toggleManager(form);
      initProjects();
    }, 400);
  });
}

function initSkillManager() {
  const form = $('#skill-form');
  const toggle = $('#add-skill-toggle');
  if (!form || !toggle) return;
  toggle.addEventListener('click', () => toggleManager(form));
  $('.form-close', form).addEventListener('click', () => toggleManager(form));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fd = new FormData(form);
    const status = $('.form-status', form);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const category = fd.get('category').toString();
    const group = groups.find(item => item[1] === category);
    if (group) {
      group[3].push(fd.get('name').toString().trim());
      if (fd.get('description').toString().trim()) group[2] = fd.get('description').toString().trim();
    }
    status.className = 'form-status success';
    status.textContent = 'Skill added successfully.';
    form.reset();
    setTimeout(() => render(), 400);
  });
}

function typeText() {
  const element = $('#typed');
  if (!element) return;
  const words = ['Full-stack developer.', 'Problem solver.', 'Lifelong learner.'];
  let index = 0;
  let char = 0;
  let deleting = false;

  const tick = () => {
    const word = words[index];
    element.textContent = word.slice(0, char);
    if (!deleting && char === word.length) {
      deleting = true;
      setTimeout(tick, 1100);
      return;
    }
    if (deleting && char === 0) {
      deleting = false;
      index = (index + 1) % words.length;
    }
    char = deleting ? char - 1 : char + 1;
    setTimeout(tick, deleting ? 40 : 70);
  };

  tick();
}

function initForm() {
  const form = $('#contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = $('.form-status', form);
    const fields = form.querySelectorAll('[required]');
    let valid = true;
    fields.forEach(input => {
      const bad = !input.value.trim() || (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(input.value));
      input.closest('.field').classList.toggle('invalid', bad);
      if (bad) valid = false;
    });
    status.className = 'form-status ' + (valid ? 'success' : 'error');
    status.textContent = valid ? 'Thanks — your message is ready to send. I’ll be in touch soon!' : 'Please complete each field with a valid email address.';
    if (valid) form.reset();
  });
}

function initLoginForm() {
  const form = $('#login-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fd = new FormData(form);
    const status = $('.form-status', form);
    const username = fd.get('username').toString().trim();
    const password = fd.get('password').toString().trim();
    if (username === adminCreds.username && password === adminCreds.password) {
      setAdminStatus(true);
      status.className = 'form-status success';
      status.textContent = 'Welcome back, admin.';
      setTimeout(() => navigateTo('/'), 300);
    } else {
      status.className = 'form-status error';
      status.textContent = 'That admin login did not match.';
    }
  });
}

$('.menu-toggle').addEventListener('click', () => {
  const menu = $('.mobile-menu');
  const button = $('.menu-toggle');
  const open = menu.classList.toggle('open');
  menu.setAttribute('aria-hidden', !open);
  button.setAttribute('aria-expanded', open);
});

$('.theme-toggle').addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  const isLight = document.documentElement.classList.contains('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

if (localStorage.getItem('theme') === 'light') document.documentElement.classList.add('light');
$('#year').textContent = new Date().getFullYear();
window.addEventListener('popstate', render);
window.addEventListener('hashchange', render);
render();
