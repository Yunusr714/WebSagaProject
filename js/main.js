/* Academic ERP Static Conversion
 * All interactions are recreated with vanilla JS.
 */

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const storage = {
    get(key, fallback = null) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
    remove(key) { localStorage.removeItem(key); },
  };

  const data = {
    adminKpis: [
      { title: 'Total Programs', value: 5, icon: 'graduation-cap', trend: { value: 8, positive: true } },
      { title: 'Active Branches', value: 24, icon: 'git-branch', trend: { value: 12, positive: true } },
      { title: 'Total Courses', value: 248, icon: 'book-open', trend: { value: 5, positive: true } },
      { title: 'Faculty Members', value: 86, icon: 'users', trend: { value: 3, positive: true } },
      { title: 'Question Papers', value: 1247, icon: 'file-text', trend: { value: 15, positive: true } },
    ],
    quickActions: [
      { label: 'Add Program', icon: 'graduation-cap', to: 'admin/programs', color: 'var(--primary)' },
      { label: 'Add Course', icon: 'book-open', to: 'admin/courses', color: 'var(--success)' },
      { label: 'Add Faculty', icon: 'users', to: 'admin/faculty', color: 'var(--warning)' },
      { label: 'Generate QP', icon: 'file-text', to: 'admin/question-papers', color: 'var(--primary)' },
    ],
    programData: [
      { name: 'B.Tech', students: 2400, courses: 120 },
      { name: 'M.Tech', students: 800, courses: 45 },
      { name: 'MBA', students: 600, courses: 35 },
      { name: 'MCA', students: 400, courses: 28 },
      { name: 'Ph.D', students: 150, courses: 20 },
    ],
    courseDistribution: [
      { name: 'Core', value: 45, color: 'hsl(217, 91%, 60%)' },
      { name: 'Elective', value: 25, color: 'hsl(142, 76%, 36%)' },
      { name: 'Lab', value: 20, color: 'hsl(38, 92%, 50%)' },
      { name: 'Project', value: 10, color: 'hsl(262, 83%, 58%)' },
    ],
    questionBankTrend: [
      { month: 'Jan', questions: 450 },
      { month: 'Feb', questions: 520 },
      { month: 'Mar', questions: 680 },
      { month: 'Apr', questions: 750 },
      { month: 'May', questions: 890 },
      { month: 'Jun', questions: 1020 },
    ],
    regulations: [
      { id: 'r1', code: 'R20', desc: 'Regulation 2020' },
      { id: 'r2', code: 'AR23', desc: 'Academic Regulation 2023' },
    ],
    plugins: {
      bloom: [ { id: 'b1', code: 'Remember', label: 'Remember' }, { id: 'b2', code: 'Understand', label: 'Understand' }, { id: 'b3', code: 'Apply', label: 'Apply' }, { id: 'b4', code: 'Analyze', label: 'Analyze' }, { id: 'b5', code: 'Create', label: 'Create' } ],
      difficulty: [ { id: 'd1', code: 'Easy', label: 'Easy' }, { id: 'd2', code: 'Medium', label: 'Medium' }, { id: 'd3', code: 'Hard', label: 'Hard' } ],
      units: [ { id: 'u1', code: 'U1', label: 'Unit-1' }, { id: 'u2', code: 'U2', label: 'Unit-2' }, { id: 'u3', code: 'U3', label: 'Unit-3' } ]
    },
    savedPapers: [],
    programs: [
      { id: '1', code: 'BTECH', name: 'Bachelor of Technology', duration: '4 Years', branches: [ { id: 'b1', code: 'CSE', name: 'Computer Science' }, { id: 'b2', code: 'ECE', name: 'Electronics' }, { id: 'b3', code: 'ME', name: 'Mechanical' } ], status: 'active' },
      { id: '2', code: 'MTECH', name: 'Master of Technology', duration: '2 Years', branches: [ { id: 'b4', code: 'CSE', name: 'Computer Science' }, { id: 'b5', code: 'PE', name: 'Power Engineering' } ], status: 'active' },
      { id: '3', code: 'MBA', name: 'Master of Business Administration', duration: '2 Years', branches: [ { id: 'b6', code: 'MBA', name: 'General Management' } ], status: 'active' },
      { id: '4', code: 'MCA', name: 'Master of Computer Applications', duration: '2 Years', branches: [ { id: 'b7', code: 'MCA', name: 'Computer Applications' } ], status: 'active' },
      { id: '5', code: 'PHD', name: 'Doctor of Philosophy', duration: '3-5 Years', branches: [ { id: 'b8', code: 'CS', name: 'Computer Science Research' } ], status: 'inactive' },
    ],
    courses: [
      { id: '1', code: 'CS101', name: 'Programming Fundamentals', branch: 'CSE', regulation: 'R20', year: 1, semester: 1, type: 'Theory', electiveType: 'Core', credits: 4, status: 'active' },
      { id: '2', code: 'CS201', name: 'Data Structures', branch: 'CSE', regulation: 'R20', year: 2, semester: 3, type: 'Theory', electiveType: 'Core', credits: 4, status: 'active' },
      { id: '3', code: 'CS301', name: 'Database Systems', branch: 'CSE', regulation: 'R20', year: 2, semester: 4, type: 'Theory', electiveType: 'Core', credits: 3, status: 'active' },
      { id: '4', code: 'CS401', name: 'Machine Learning', branch: 'CSE', regulation: 'R20', year: 3, semester: 5, type: 'Theory', electiveType: 'Professional Elective', credits: 3, status: 'active' },
      { id: '5', code: 'CS402', name: 'Cloud Computing', branch: 'CSE', regulation: 'R20', year: 3, semester: 6, type: 'Theory', electiveType: 'Open Elective', credits: 3, status: 'inactive' },
    ],
    faculty: [
      { id: '1', employeeId: 'FAC001', name: 'Dr. John Smith', email: 'john.smith@erp.edu', phone: '+1 234-567-8901', department: 'Computer Science', designation: 'Professor', courses: 4, status: 'active' },
      { id: '2', employeeId: 'FAC002', name: 'Dr. Sarah Johnson', email: 'sarah.j@erp.edu', phone: '+1 234-567-8902', department: 'Computer Science', designation: 'Associate Professor', courses: 3, status: 'active' },
      { id: '3', employeeId: 'FAC003', name: 'Dr. Michael Brown', email: 'm.brown@erp.edu', phone: '+1 234-567-8903', department: 'Electronics', designation: 'Professor', courses: 5, status: 'active' },
      { id: '4', employeeId: 'FAC004', name: 'Dr. Emily Davis', email: 'e.davis@erp.edu', phone: '+1 234-567-8904', department: 'Mechanical', designation: 'Assistant Professor', courses: 2, status: 'inactive' },
      { id: '5', employeeId: 'FAC005', name: 'Dr. Robert Wilson', email: 'r.wilson@erp.edu', phone: '+1 234-567-8905', department: 'Civil', designation: 'Professor', courses: 4, status: 'active' },
    ],
    questionBank: [
      { id: '1', text: 'Explain the concept of Object-Oriented Programming with examples.', co: 'CO1', bloomLevel: 'Understand', difficulty: 'Medium', marks: 10 },
      { id: '2', text: 'Write a program to implement a linked list in any programming language.', co: 'CO2', bloomLevel: 'Apply', difficulty: 'Hard', marks: 15 },
      { id: '3', text: 'Define polymorphism. Differentiate between compile-time and run-time polymorphism.', co: 'CO1', bloomLevel: 'Remember', difficulty: 'Easy', marks: 5 },
      { id: '4', text: 'Design a database schema for a library management system.', co: 'CO3', bloomLevel: 'Create', difficulty: 'Hard', marks: 15 },
      { id: '5', text: 'Analyze the time complexity of quicksort algorithm.', co: 'CO2', bloomLevel: 'Analyze', difficulty: 'Medium', marks: 10 },
      { id: '6', text: 'Compare and contrast stack and queue data structures.', co: 'CO1', bloomLevel: 'Analyze', difficulty: 'Easy', marks: 5 },
    ],
    facultyDashboardCourses: [
      { id: '1', code: 'CS201', name: 'Data Structures', type: 'Theory', branch: 'CSE', electiveType: 'Core', year: 2, semester: 3, questions: 45 },
      { id: '2', code: 'CS301', name: 'Database Systems', type: 'Theory', branch: 'CSE', electiveType: 'Core', year: 2, semester: 4, questions: 38 },
      { id: '3', code: 'CS401', name: 'Machine Learning', type: 'Theory', branch: 'CSE', electiveType: 'Professional Elective', year: 3, semester: 5, questions: 52 },
      { id: '4', code: 'CS402', name: 'Cloud Computing Lab', type: 'Lab', branch: 'CSE', electiveType: 'Open Elective', year: 3, semester: 6, questions: 28 },
    ],
    facultyKpis: [
      { title: 'My Courses', value: 4, icon: 'book-open' },
      { title: 'Total Questions', value: 163, icon: 'clipboard-list', trend: { value: 12, positive: true } },
      { title: 'Papers Generated', value: 8, icon: 'file-text' },
      { title: 'Avg. Questions/CO', value: 27, icon: 'trending-up' },
    ],
    courseOutcomes: [
      { id: '1', code: 'CO1', description: 'Understand fundamental programming concepts and paradigms', bloomLevel: 'Understand' },
      { id: '2', code: 'CO2', description: 'Apply data structures to solve computational problems', bloomLevel: 'Apply' },
      { id: '3', code: 'CO3', description: 'Analyze algorithm efficiency and complexity', bloomLevel: 'Analyze' },
      { id: '4', code: 'CO4', description: 'Design efficient solutions for real-world problems', bloomLevel: 'Create' },
    ],
    courseQuestions: [
      { id: '1', text: 'Explain the concept of Object-Oriented Programming with examples.', co: 'CO1', bloomLevel: 'Understand', difficulty: 'Medium', marks: 10, hasImage: false },
      { id: '2', text: 'Write a program to implement a linked list.', co: 'CO2', bloomLevel: 'Apply', difficulty: 'Hard', marks: 15, hasImage: false },
      { id: '3', text: 'Define polymorphism and differentiate between its types.', co: 'CO1', bloomLevel: 'Remember', difficulty: 'Easy', marks: 5, hasImage: false },
      { id: '4', text: 'Design a database schema for a library management system.', co: 'CO4', bloomLevel: 'Create', difficulty: 'Hard', marks: 15, hasImage: true },
    ],
    coursesForSelect: [
      { id: '1', code: 'CS201', name: 'Data Structures' },
      { id: '2', code: 'CS301', name: 'Database Systems' },
      { id: '3', code: 'CS401', name: 'Machine Learning' },
    ],
  };

  // Load persisted data where available
  data.questionBank = storage.get('erp_questionBank', data.questionBank);
  data.courseQuestions = storage.get('erp_courseQuestions', data.courseQuestions);
  data.savedPapers = storage.get('erp_savedPapers', data.savedPapers);
  data.courses = storage.get('erp_courses', data.courses);

  const state = {
    user: storage.get('erp_user', null),
    theme: storage.get('erp_theme', 'light'),
    loginRole: 'admin',
    route: 'login',
    programs: JSON.parse(JSON.stringify(data.programs)),
    courses: JSON.parse(JSON.stringify(data.courses)),
    faculty: JSON.parse(JSON.stringify(data.faculty)),
    qpSelected: [],
    qpPaper: [],
    courseStep: 1,
    editingProgram: null,
    editingProgramId: null,
    editingRegId: null,
    editingBranchId: null,
    editingCourseQuestionId: null,
    editingCourse: null,
    editingFaculty: null,
  };

  function applyTheme() {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(state.theme);
    storage.set('erp_theme', state.theme);
    updateIcons();
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
  }

  function updateIcons(scope = document) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try {
        window.lucide.createIcons({ attrs: { 'stroke-width': 2, width: 20, height: 20 }, nameAttr: 'data-lucide' }, scope);
      } catch {
        window.lucide.createIcons();
      }
    }
  }

  function showLogin() {
    $('#login-view').hidden = false;
    $('#app-shell').hidden = true;
    document.body.classList.remove('app-mode');
    // Set initial heading based on current role selection
    const role = state.loginRole || 'admin';
    const formWrap = $('#login-form-wrap');
    if (role === 'admin') {
      $('#login-heading-title').textContent = 'Welcome back, Administrator';
      $('#login-heading-subtitle').textContent = 'Sign in to manage programs, courses, and question papers';
      formWrap?.setAttribute('data-role', 'admin');
    } else {
      $('#login-heading-title').textContent = 'Welcome, Faculty Member';
      $('#login-heading-subtitle').textContent = 'Sign in to access your courses and generate question papers';
      formWrap?.setAttribute('data-role', 'faculty');
    }
  }

  function showApp() {
    $('#login-view').hidden = true;
    $('#app-shell').hidden = false;
    document.body.classList.add('app-mode');
  }

  function authenticate(email, password, role) {
    const users = {
      'admin@erp.edu': { id: '1', name: 'System Administrator', email: 'admin@erp.edu', role: 'admin' },
      'faculty@erp.edu': { id: '2', name: 'Dr. John Smith', email: 'faculty@erp.edu', role: 'faculty', department: 'Computer Science' },
    };
    const user = users[email];
    if (user && user.role === role && password === 'password123') {
      state.user = user;
      storage.set('erp_user', user);
      return true;
    }
    return false;
  }

  function logout() {
    state.user = null;
    storage.remove('erp_user');
    navigate('login');
  }

  function getAllowedRoutes(role) {
    if (role === 'admin') {
      return ['admin', 'admin/programs', 'admin/regulations', 'admin/courses', 'admin/faculty', 'admin/question-papers'];
    }
    return ['faculty', 'faculty/courses', 'faculty/questions', 'faculty/generate'];
  }

  function navigate(route) {
    const isAuth = !!state.user;
    if (!isAuth && route !== 'login') {
      route = 'login';
    }
    if (isAuth) {
      const allowed = getAllowedRoutes(state.user.role);
      if (!allowed.includes(route)) {
        route = state.user.role === 'admin' ? 'admin' : 'faculty';
      }
    }
    state.route = route;
    renderAppFrame();
    renderRoute();
    location.hash = route === 'login' ? '' : `#${route}`;
  }

  function renderAppFrame() {
    if (!state.user) {
      showLogin();
      return;
    }
    showApp();
    $('#user-name').textContent = state.user.name;
    $('#user-role').textContent = state.user.role;
    $('#dropdown-user-name').textContent = state.user.name;
    $('#dropdown-user-email').textContent = state.user.email;
    renderSidebar();
  }

  function renderSidebar() {
    const nav = $('#sidebar-nav');
    nav.innerHTML = '';
    const adminNav = [
      { to: 'admin', icon: 'layout-dashboard', label: 'Dashboard' },
      { to: 'admin/programs', icon: 'graduation-cap', label: 'Programs' },
      { to: 'admin/regulations', icon: 'building-2', label: 'Regulations' },
      { to: 'admin/courses', icon: 'book-open', label: 'Courses' },
      { to: 'admin/faculty', icon: 'users', label: 'Faculty' },
      { to: 'admin/question-papers', icon: 'file-text', label: 'Question Papers' },
    ];
    const facultyNav = [
      { to: 'faculty', icon: 'layout-dashboard', label: 'Dashboard' },
      { to: 'faculty/courses', icon: 'book-open', label: 'My Courses' },
      { to: 'faculty/questions', icon: 'clipboard-list', label: 'Questions' },
      { to: 'faculty/generate', icon: 'file-text', label: 'Generate Paper' },
    ];
    const items = state.user.role === 'admin' ? adminNav : facultyNav;
    items.forEach(item => {
      const a = document.createElement('a');
      a.className = 'nav-item';
      a.innerHTML = `<i data-lucide="${item.icon}"></i><span>${item.label}</span>`;
      a.href = `#${item.to}`;
      a.dataset.nav = item.to;
      if (state.route === item.to) a.classList.add('active');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(item.to);
      });
      nav.appendChild(a);
    });
    updateIcons(nav);
  }

  function setActivePage(route) {
    $$('.page').forEach(p => p.classList.remove('active'));
    const page = $(`.page[data-route="${route}"]`);
    if (page) page.classList.add('active'); else $('[data-route="not-found"]').classList.add('active');
  }

  function renderRoute() {
    if (!state.user) return;
    setActivePage(state.route);
    switch (state.route) {
      case 'admin':
        renderAdminDashboard();
        break;
      case 'admin/programs':
        renderPrograms();
        break;
      case 'admin/regulations':
        renderRegulations();
        break;
      case 'admin/courses':
        renderCourses();
        break;
      case 'admin/faculty':
        renderFaculty();
        break;
      case 'admin/question-papers':
        renderQuestionPaper();
        break;
      case 'faculty':
        renderFacultyDashboard();
        break;
      case 'faculty/courses':
        renderMyCourses();
        break;
      case 'faculty/questions':
        renderFacultyQuestionsPage();
        break;
      case 'faculty/generate':
        renderFacultyGeneratePage();
        break;
      default:
        break;
    }
    updateIcons();
  }

  function createKpiCard(item) {
    const trend = item.trend ? `<div class="trend ${item.trend.positive ? 'positive' : 'negative'}"><i data-lucide="${item.trend.positive ? 'trending-up' : 'trending-down'}"></i><span>${Math.abs(item.trend.value)}%</span><span style="color: hsl(var(--muted-foreground)); font-weight:500;">vs last month</span></div>` : '';
    return `<div class="kpi-card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;"><div><p class="title">${item.title}</p><p class="value">${item.value}</p>${trend}</div><span class="kpi-icon"><i data-lucide="${item.icon}"></i></span></div></div>`;
  }

  function renderAdminDashboard() {
    $('#admin-kpis').innerHTML = data.adminKpis.map(createKpiCard).join('');
    renderQuickActions();
    renderCharts();
  }

  function renderQuickActions() {
    const wrap = $('#quick-actions');
    wrap.innerHTML = '';
    data.quickActions.forEach(action => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline';
      btn.innerHTML = `<div style="background:${action.color}"><i data-lucide="${action.icon}"></i></div><span>${action.label}</span>`;
      btn.addEventListener('click', () => navigate(action.to));
      wrap.appendChild(btn);
    });
    updateIcons(wrap);
  }

  function renderCharts() {
    renderBarChart($('#program-chart'), data.programData, { title: 'Program Distribution' });
    renderPieChart($('#course-chart'), data.courseDistribution, { title: 'Course Type Distribution' });
    renderLineChart($('#trend-chart'), data.questionBankTrend, { title: 'Question Bank Growth' });
  }

  /* Regulations */
  function renderRegulations() {
    const wrap = $('#reg-table');
    const rows = data.regulations.map(r => `<tr><td>${r.code}</td><td>${r.desc}</td><td><div style="display:flex;gap:0.35rem;"><button class="btn btn-ghost btn-sm" data-action="reg-edit" data-id="${r.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm text-destructive" data-action="reg-delete" data-id="${r.id}"><i data-lucide="trash-2"></i></button></div></td></tr>`).join('') || `<tr><td class="empty" colspan="3">No regulations</td></tr>`;
    wrap.innerHTML = `<table><thead><tr><th>Code</th><th>Description</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>`;
    updateIcons(wrap);
  }

  function openRegModal(reg) {
    $('#reg-modal-title').textContent = reg ? 'Edit Regulation' : 'Add Regulation';
    $('#reg-code').value = reg?.code || '';
    $('#reg-desc').value = reg?.desc || '';
    state.editingRegId = reg?.id || null;
    toggleModal('reg-modal', true);
  }

  function saveRegulation() {
    const code = $('#reg-code').value.trim();
    const desc = $('#reg-desc').value.trim();
    if (!code) return;
    if (state.editingRegId) {
      data.regulations = data.regulations.map(r => r.id === state.editingRegId ? { ...r, code, desc } : r);
      state.editingRegId = null;
    } else {
      data.regulations.push({ id: String(Date.now()), code, desc });
    }
    toggleModal('reg-modal', false);
    renderRegulations();
  }

  function renderBarChart(container, series, opts = {}) {
    const max = Math.max(...series.map(d => Math.max(d.students, d.courses)));
    const height = 240;
    const barW = 36;
    const gap = 18;
    const padding = 24;
    const width = series.length * (barW * 2 + gap) + padding * 2;
    const bars = series.map((d, i) => {
      const x = padding + i * (barW * 2 + gap);
      const h1 = (d.students / max) * (height - 40);
      const h2 = (d.courses / max) * (height - 40);
      return `
        <g transform="translate(${x},0)">
          <rect x="0" y="${height - h1}" width="${barW}" height="${h1}" rx="4" fill="hsl(var(--primary))" />
          <rect x="${barW + 6}" y="${height - h2}" width="${barW}" height="${h2}" rx="4" fill="hsl(var(--success))" />
          <text x="${barW}px" y="${height + 16}" text-anchor="middle" fill="hsl(var(--muted-foreground))" font-size="12">${d.name}</text>
        </g>`;
    }).join('');
    container.innerHTML = `<h3>${opts.title || ''}</h3><div class="chart-shell"><svg width="100%" viewBox="0 0 ${width} ${height + 30}" preserveAspectRatio="xMidYMid meet">${bars}</svg></div>`;
  }

  function renderPieChart(container, slices, opts = {}) {
    const total = slices.reduce((s, v) => s + v.value, 0);
    let acc = 0;
    const cx = 160, cy = 140, r = 90, rInner = 50;
    const paths = slices.map(slice => {
      const start = acc / total;
      const end = (acc + slice.value) / total;
      acc += slice.value;
      const startAngle = start * Math.PI * 2 - Math.PI / 2;
      const endAngle = end * Math.PI * 2 - Math.PI / 2;
      const largeArc = end - start > 0.5 ? 1 : 0;
      const sx = cx + r * Math.cos(startAngle);
      const sy = cy + r * Math.sin(startAngle);
      const ex = cx + r * Math.cos(endAngle);
      const ey = cy + r * Math.sin(endAngle);
      const sx2 = cx + rInner * Math.cos(endAngle);
      const sy2 = cy + rInner * Math.sin(endAngle);
      const ex2 = cx + rInner * Math.cos(startAngle);
      const ey2 = cy + rInner * Math.sin(startAngle);
      return `<path d="M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey} L ${sx2} ${sy2} A ${rInner} ${rInner} 0 ${largeArc} 0 ${ex2} ${ey2} Z" fill="${slice.color}" />`;
    }).join('');
    const legend = slices.map(s => `<div style="display:flex;align-items:center;gap:0.5rem;font-size:0.9rem;"><span style="width:12px;height:12px;border-radius:4px;background:${s.color}"></span>${s.name} ${(s.value / total * 100).toFixed(0)}%</div>`).join('');
    container.innerHTML = `<h3>${opts.title || ''}</h3><div class="chart-shell" style="display:grid;grid-template-columns:1fr 140px;gap:1rem;align-items:center;">
      <svg width="100%" viewBox="0 0 320 280" preserveAspectRatio="xMidYMid meet">${paths}</svg>
      <div>${legend}</div>
    </div>`;
  }

  function renderLineChart(container, points, opts = {}) {
    const max = Math.max(...points.map(p => p.questions));
    const width = 460; const height = 240; const pad = 32;
    const coords = points.map((p, i) => {
      const x = pad + i * ((width - pad * 2) / (points.length - 1));
      const y = height - pad - (p.questions / max) * (height - pad * 2);
      return { x, y, label: p.month, value: p.questions };
    });
    const poly = coords.map(c => `${c.x},${c.y}`).join(' ');
    const dots = coords.map(c => `<circle cx="${c.x}" cy="${c.y}" r="4" fill="hsl(var(--primary))" stroke="white" stroke-width="2" />`).join('');
    const xLabels = coords.map(c => `<text x="${c.x}" y="${height - 8}" text-anchor="middle" fill="hsl(var(--muted-foreground))" font-size="12">${c.label}</text>`).join('');
    container.innerHTML = `<h3>${opts.title || ''}</h3><div class="chart-shell"><svg width="100%" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet"><polyline points="${poly}" fill="none" stroke="hsl(var(--primary))" stroke-width="3" /><g>${dots}</g><g>${xLabels}</g></svg></div>`;
  }

  /* Programs */
  function renderPrograms(page = 1, search = '') {
    const rows = $('#program-table');
    const query = search || $('#program-search').value || '';
    const filtered = state.programs.filter(p => `${p.code} ${p.name}`.toLowerCase().includes(query.toLowerCase()));
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    page = Math.min(page, totalPages);
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);
    rows.innerHTML = `<table><thead><tr><th>Code</th><th>Program Name</th><th>Duration</th><th>Branches</th><th>Status</th><th>Actions</th></tr></thead><tbody>${items.map(p => `
      <tr>
        <td>${p.code}</td>
        <td>${p.name}</td>
        <td>${p.duration}</td>
        <td><div style="display:flex;align-items:center;gap:0.5rem;"><span class="pill">${p.branches?.length || 0}</span><button class="btn btn-outline btn-sm" data-action="program-branches" data-id="${p.id}">Manage</button></div></td>
        <td><div style="display:flex;align-items:center;gap:0.5rem;"><button class="switch ${p.status === 'active' ? 'active' : ''}" data-action="program-toggle" data-id="${p.id}" aria-label="Toggle status"></button><span class="status ${p.status}">${p.status === 'active' ? 'Active' : 'Inactive'}</span></div></td>
        <td><div style="display:flex;gap:0.35rem;">
          <button class="btn btn-ghost btn-sm" data-action="program-edit" data-id="${p.id}"><i data-lucide="edit-2"></i></button>
          <button class="btn btn-ghost btn-sm text-destructive" data-action="program-delete" data-id="${p.id}"><i data-lucide="trash-2"></i></button>
        </div></td>
      </tr>`).join('') || `<tr><td class="empty" colspan="6">No data available</td></tr>`}</tbody></table>`;
    renderPagination($('#program-pagination'), filtered.length, pageSize, page, (p) => renderPrograms(p, query));
    updateIcons(rows);
  }

  function openProgramModal(program) {
    state.editingProgram = program || null;
    $('#program-modal-title').textContent = program ? 'Edit Program' : 'Add New Program';
    $('#program-code').value = program?.code || '';
    $('#program-name').value = program?.name || '';
    $('#program-duration').value = program?.duration || '';
    toggleModal('program-modal', true);
  }

  function saveProgram() {
    const code = $('#program-code').value.trim();
    const name = $('#program-name').value.trim();
    const duration = $('#program-duration').value.trim();
    if (!code || !name || !duration) return;
    if (state.editingProgram) {
      state.programs = state.programs.map(p => p.id === state.editingProgram.id ? { ...p, code, name, duration } : p);
    } else {
      state.programs.push({ id: String(Date.now()), code, name, duration, branches: 0, status: 'active' });
    }
    toggleModal('program-modal', false);
    renderPrograms();
  }

  /* Branch management */
  function openBranchesModal(program) {
    state.editingProgramId = program.id;
    $('#branches-modal-title').textContent = `Manage Branches - ${program.name}`;
    $('#branches-for-program').textContent = `${program.code} • ${program.name}`;
    renderBranchesForProgram(program);
    toggleModal('branches-modal', true);
    updateIcons($('#branches-modal'));
  }

  function renderBranchesForProgram(program) {
    const list = $('#branches-list');
    list.innerHTML = (program.branches || []).map(b => `
      <div class="branch-item" data-id="${b.id}" style="display:flex;align-items:center;justify-content:space-between;padding:0.45rem;border-radius:6px;border:1px solid hsl(var(--border));background:hsl(var(--card));">
        <div style="display:flex;gap:0.5rem;align-items:center;"><span style="font-weight:700">${b.code}</span><span style="color:hsl(var(--muted-foreground))">${b.name}</span></div>
        <div style="display:flex;gap:0.35rem"><button class="btn btn-ghost btn-sm" data-action="branch-edit" data-id="${b.id}" data-prog="${program.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm text-destructive" data-action="branch-delete" data-id="${b.id}" data-prog="${program.id}"><i data-lucide="trash-2"></i></button></div>
      </div>`).join('') || '<div style="color:hsl(var(--muted-foreground));">No branches added yet</div>';
    updateIcons(list);
  }

  function addBranchToProgram() {
    const code = $('#branch-code').value.trim();
    const name = $('#branch-name').value.trim();
    if (!code || !name || !state.editingProgramId) return;
    const program = state.programs.find(p => p.id === state.editingProgramId);
    if (!program) return;
    if (state.editingBranchId) {
      // edit branch
      program.branches = (program.branches || []).map(b => b.id === state.editingBranchId ? { ...b, code, name } : b);
      state.editingBranchId = null;
    } else {
      const id = String(Date.now());
      program.branches = program.branches || [];
      program.branches.push({ id, code, name });
    }
    $('#branch-code').value = '';
    $('#branch-name').value = '';
    renderBranchesForProgram(program);
    renderPrograms();
  }

  function removeBranchFromProgram(progId, branchId) {
    const program = state.programs.find(p => p.id === progId);
    if (!program) return;
    program.branches = (program.branches || []).filter(b => b.id !== branchId);
    renderBranchesForProgram(program);
    renderPrograms();
  }

  /* Courses */
  function renderCourses(page = 1, search = '') {
    const rows = $('#course-table');
    const query = search || $('#course-search').value || '';
    const filtered = state.courses.filter(c => `${c.code} ${c.name} ${c.branch}`.toLowerCase().includes(query.toLowerCase()));
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    page = Math.min(page, totalPages);
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);
    rows.innerHTML = `<table><thead><tr><th>Code</th><th>Course Name</th><th>Branch</th><th>Regulation</th><th>Year/Sem</th><th>Type</th><th>Elective</th><th>Credits</th><th>Status</th><th>Actions</th></tr></thead><tbody>${items.map(c => `
      <tr>
        <td>${c.code}</td>
        <td>${c.name}</td>
        <td>${c.branch}</td>
        <td>${c.regulation}</td>
        <td>Y${c.year} / S${c.semester}</td>
        <td>${c.type}</td>
        <td>${c.electiveType}</td>
        <td>${c.credits}</td>
        <td><div style="display:flex;align-items:center;gap:0.5rem;"><button class="switch ${c.status === 'active' ? 'active' : ''}" data-action="course-toggle" data-id="${c.id}"></button><span class="status ${c.status}">${c.status === 'active' ? 'Active' : 'Inactive'}</span></div></td>
        <td><div style="display:flex;gap:0.35rem;">
          <button class="btn btn-ghost btn-sm" data-action="course-edit" data-id="${c.id}"><i data-lucide="edit-2"></i></button>
          <button class="btn btn-ghost btn-sm text-destructive" data-action="course-delete" data-id="${c.id}"><i data-lucide="trash-2"></i></button>
        </div></td>
      </tr>`).join('') || `<tr><td class="empty" colspan="10">No data available</td></tr>`}</tbody></table>`;
    renderPagination($('#course-pagination'), filtered.length, pageSize, page, (p) => renderCourses(p, query));
    updateIcons(rows);
  }

  function openCourseModal(course) {
    state.editingCourse = course || null;
    state.courseStep = 1;
    $('#course-modal-title').textContent = course ? 'Edit Course' : 'Add New Course';
    renderCourseStep();
    toggleModal('course-modal', true);
  }

  function renderCourseStep() {
    const steps = [1, 2, 3];
    const wrap = $('#course-steps');
    wrap.innerHTML = steps.map(s => `<div class="step-dot ${s === state.courseStep ? 'active' : s < state.courseStep ? 'done' : 'idle'}">${s}</div>`).join('');
    const content = $('#course-step-content');
    const course = state.editingCourse || { branch: '', regulation: '', year: '', semester: '', type: '', electiveType: '', credits: '', code: '', name: '' };
    if (state.courseStep === 1) {
      content.innerHTML = `
        <div class="grid-2">
          <div class="form-field"><label>Branch</label><select id="course-branch"><option value="">Select Branch</option><option value="CSE">Computer Science</option><option value="ECE">Electronics</option><option value="ME">Mechanical</option><option value="CE">Civil</option></select></div>
          <div class="form-field"><label>Regulation</label><select id="course-reg"><option value="">Select Regulation</option><option value="R20">R20</option><option value="R21">R21</option><option value="R22">R22</option></select></div>
        </div>
        <div class="grid-2">
          <div class="form-field"><label>Year</label><select id="course-year"><option value="">Select</option><option value="1">1st Year</option><option value="2">2nd Year</option><option value="3">3rd Year</option><option value="4">4th Year</option></select></div>
          <div class="form-field"><label>Semester</label><select id="course-sem"><option value="">Select</option>${Array.from({length:8}, (_,i)=>`<option value="${i+1}">Semester ${i+1}</option>`).join('')}</select></div>
        </div>`;
      $('#course-branch').value = course.branch;
      $('#course-reg').value = course.regulation;
      $('#course-year').value = course.year || '';
      $('#course-sem').value = course.semester || '';
    } else if (state.courseStep === 2) {
      content.innerHTML = `
        <div class="form-field"><label>Course Type</label><select id="course-type"><option value="">Select Type</option><option value="Theory">Theory</option><option value="Lab">Lab</option><option value="Project">Project</option></select></div>
        <div class="form-field"><label>Elective Type</label><select id="course-elective"><option value="">Select Elective</option><option value="Core">Core</option><option value="Professional Elective">Professional Elective</option><option value="Open Elective">Open Elective</option></select></div>
        <div class="form-field"><label>Credits</label><select id="course-credits"><option value="">Select Credits</option><option value="1">1 Credit</option><option value="2">2 Credits</option><option value="3">3 Credits</option><option value="4">4 Credits</option></select></div>`;
      $('#course-type').value = course.type;
      $('#course-elective').value = course.electiveType;
      $('#course-credits').value = course.credits || '';
    } else {
      content.innerHTML = `
        <div class="form-field"><label>Course Code</label><input type="text" id="course-code" /></div>
        <div class="form-field"><label>Course Name</label><input type="text" id="course-name" /></div>`;
      $('#course-code').value = course.code;
      $('#course-name').value = course.name;
    }
    renderCourseStepActions();
  }

  function renderCourseStepActions() {
    const actions = $('#course-step-actions');
    const isLast = state.courseStep === 3;
    actions.innerHTML = '';
    if (state.courseStep > 1) {
      const prev = document.createElement('button');
      prev.className = 'btn btn-outline';
      prev.textContent = 'Previous';
      prev.onclick = () => { state.courseStep -= 1; renderCourseStep(); };
      actions.appendChild(prev);
    }
    const next = document.createElement('button');
    next.className = 'btn btn-primary';
    next.textContent = isLast ? 'Save Course' : 'Next';
    next.onclick = () => {
      if (isLast) {
        saveCourse();
      } else {
        state.courseStep += 1;
        renderCourseStep();
      }
    };
    actions.appendChild(next);
  }

  function collectCourseForm() {
    const base = state.editingCourse || { };
    return {
      branch: $('#course-branch')?.value || base.branch || '',
      regulation: $('#course-reg')?.value || base.regulation || '',
      year: Number($('#course-year')?.value || base.year || 0),
      semester: Number($('#course-sem')?.value || base.semester || 0),
      type: $('#course-type')?.value || base.type || '',
      electiveType: $('#course-elective')?.value || base.electiveType || '',
      credits: Number($('#course-credits')?.value || base.credits || 0),
      code: $('#course-code')?.value || base.code || '',
      name: $('#course-name')?.value || base.name || '',
    };
  }

  function saveCourse() {
    const form = collectCourseForm();
    if (!form.code || !form.name) return;
    if (state.editingCourse) {
      state.courses = state.courses.map(c => c.id === state.editingCourse.id ? { ...state.editingCourse, ...form } : c);
    } else {
      state.courses.push({ id: String(Date.now()), ...form, status: 'active' });
    }
    toggleModal('course-modal', false);
    renderCourses();
  }

  /* Faculty */
  function renderFaculty(page = 1, search = '') {
    const rows = $('#faculty-table');
    const query = search || $('#faculty-search').value || '';
    const filtered = state.faculty.filter(f => `${f.employeeId} ${f.name} ${f.department}`.toLowerCase().includes(query.toLowerCase()));
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    page = Math.min(page, totalPages);
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);
    rows.innerHTML = `<table><thead><tr><th>ID</th><th>Name</th><th>Contact</th><th>Department</th><th>Designation</th><th>Courses</th><th>Status</th><th>Actions</th></tr></thead><tbody>${items.map(f => `
      <tr>
        <td>${f.employeeId}</td>
        <td>${f.name}</td>
        <td><div style="display:flex;flex-direction:column;gap:0.25rem;font-size:0.9rem;">
          <span style="display:flex;align-items:center;gap:0.35rem;"><i data-lucide="mail"></i>${f.email}</span>
          <span style="display:flex;align-items:center;gap:0.35rem;color:hsl(var(--muted-foreground));"><i data-lucide="phone"></i>${f.phone}</span>
        </div></td>
        <td>${f.department}</td>
        <td>${f.designation}</td>
        <td>${f.courses}</td>
        <td><div style="display:flex;align-items:center;gap:0.5rem;"><button class="switch ${f.status === 'active' ? 'active' : ''}" data-action="faculty-toggle" data-id="${f.id}"></button><span class="status ${f.status}">${f.status === 'active' ? 'Active' : 'Inactive'}</span></div></td>
        <td><div style="display:flex;gap:0.35rem;">
          <button class="btn btn-ghost btn-sm" data-action="faculty-edit" data-id="${f.id}"><i data-lucide="edit-2"></i></button>
          <button class="btn btn-ghost btn-sm text-destructive" data-action="faculty-delete" data-id="${f.id}"><i data-lucide="trash-2"></i></button>
        </div></td>
      </tr>`).join('') || `<tr><td class="empty" colspan="8">No data available</td></tr>`}</tbody></table>`;
    renderPagination($('#faculty-pagination'), filtered.length, pageSize, page, (p) => renderFaculty(p, query));
    updateIcons(rows);
  }

  function openFacultyModal(member) {
    state.editingFaculty = member || null;
    $('#faculty-modal-title').textContent = member ? 'Edit Faculty' : 'Add New Faculty';
    $('#faculty-employee').value = member?.employeeId || '';
    $('#faculty-name').value = member?.name || '';
    $('#faculty-email').value = member?.email || '';
    $('#faculty-phone').value = member?.phone || '';
    $('#faculty-dept').value = member?.department || '';
    $('#faculty-desig').value = member?.designation || '';
    toggleModal('faculty-modal', true);
  }

  function saveFaculty() {
    const form = {
      employeeId: $('#faculty-employee').value.trim(),
      name: $('#faculty-name').value.trim(),
      email: $('#faculty-email').value.trim(),
      phone: $('#faculty-phone').value.trim(),
      department: $('#faculty-dept').value.trim(),
      designation: $('#faculty-desig').value.trim(),
    };
    if (!form.employeeId || !form.name) return;
    if (state.editingFaculty) {
      state.faculty = state.faculty.map(f => f.id === state.editingFaculty.id ? { ...f, ...form } : f);
    } else {
      state.faculty.push({ id: String(Date.now()), ...form, courses: 0, status: 'active' });
    }
    toggleModal('faculty-modal', false);
    renderFaculty();
  }

  /* Question Papers */
  function renderQuestionPaper() {
    populateQPSelectors();
    renderQuestionBank();
    renderGeneratedPaper();
  }

  function populateQPSelectors() {
    // programs
    const psel = $('#qp-program');
    psel.innerHTML = `<option value="">Select Program</option>` + state.programs.map(p => `<option value="${p.id}">${p.code} - ${p.name}</option>`).join('');
    const rsel = $('#qp-reg');
    rsel.innerHTML = `<option value="">Select Regulation</option>` + data.regulations.map(r => `<option value="${r.code}">${r.code} - ${r.desc}</option>`).join('');
    // clear branches/courses
    $('#qp-branch').innerHTML = `<option value="">Select Branch</option>`;
    $('#qp-course').innerHTML = `<option value="">Select Course</option>`;
    // handlers
    $('#qp-program').addEventListener('change', (e) => {
      const pid = e.target.value;
      const program = state.programs.find(p => p.id === pid);
      const bsel = $('#qp-branch');
      bsel.innerHTML = `<option value="">Select Branch</option>` + (program?.branches || []).map(b => `<option value="${b.code}">${b.code} - ${b.name}</option>`).join('');
      $('#qp-course').innerHTML = `<option value="">Select Course</option>`;
    });

    $('#qp-branch').addEventListener('change', (e) => {
      const br = e.target.value;
      const csel = $('#qp-course');
      const filtered = state.courses.filter(c => c.branch === br);
      csel.innerHTML = `<option value="">Select Course</option>` + filtered.map(c => `<option value="${c.id}" data-year="${c.year}" data-sem="${c.semester}" data-reg="${c.regulation}">${c.code} - ${c.name}</option>`).join('');
    });

    $('#qp-course').addEventListener('change', (e) => {
      const opt = e.target.selectedOptions[0];
      if (!opt) return;
      const year = opt.dataset.year || '-';
      const sem = opt.dataset.sem || '-';
      const reg = opt.dataset.reg || '';
      $('#qp-year-sem').textContent = `Y${year} / S${sem}`;
      if (reg) $('#qp-reg').value = reg;
      else $('#qp-reg').value = '';
    });

    // generate action already bound elsewhere
  }

  function renderQuestionBank() {
    const bank = $('#question-bank');
    bank.innerHTML = data.questionBank.map(q => {
      const selected = state.qpSelected.includes(q.id);
      return `<div class="qp-card ${selected ? 'active' : ''}" data-id="${q.id}" data-action="qp-toggle">
        <div style="display:flex;gap:0.6rem;align-items:flex-start;">
          <input type="checkbox" ${selected ? 'checked' : ''} />
          <div style="flex:1;">
            <p style="margin:0;font-weight:600;">${q.text}</p>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-top:0.35rem;">
              <span class="tag primary">${q.co}</span>
              <span class="tag success">${q.bloomLevel}</span>
              <span class="tag warning">${q.difficulty}</span>
              <span style="font-size:0.85rem;color:hsl(var(--muted-foreground));font-weight:600;">${q.marks}M</span>
            </div>
          </div>
        </div>
      </div>`;
    }).join('');
    $('#qp-add-selected').disabled = state.qpSelected.length === 0;
  }

  function renderGeneratedPaper() {
    const wrap = $('#qp-paper');
    const total = state.qpPaper.reduce((s, q) => s + q.marks, 0);
    const actions = `<div style="display:flex;gap:0.5rem;align-items:center;">
      <button class="btn btn-outline btn-sm" id="qp-preview" ${state.qpPaper.length ? '' : 'disabled'}><i data-lucide="eye"></i>Preview</button>
      <button class="btn btn-outline btn-sm" id="qp-print" ${state.qpPaper.length ? '' : 'disabled'}><i data-lucide="printer"></i>Print</button>
      <button class="btn btn-primary btn-sm" id="qp-save-inline" ${state.qpPaper.length ? '' : 'disabled'}><i data-lucide="download"></i>Save</button>
    </div>`;
    wrap.innerHTML = `<div class="card-header"><div><h3>Question Paper</h3><p style="color:hsl(var(--muted-foreground));font-size:0.95rem;">${state.qpPaper.length} questions • Total: ${total} marks</p></div>${actions}</div>`;
    if (!state.qpPaper.length) {
      wrap.innerHTML += `<div class="qp-empty"><div class="icon"><i data-lucide="file-text"></i></div><h4 style="margin:0 0 0.35rem;">No questions selected</h4><p>Select questions from the question bank or use the random generation feature to build your paper.</p></div>`;
    } else {
      wrap.innerHTML += `<div class="space-y">${state.qpPaper.map((q, idx) => `<div class="qp-card"><div style="display:flex;justify-content:space-between;gap:0.75rem;align-items:flex-start;"><div style="flex:1;"><div style="display:flex;align-items:center;gap:0.35rem;margin-bottom:0.35rem;"><span class="tag primary">Q${idx + 1}</span><span class="tag primary">${q.co}</span><span class="tag success">${q.bloomLevel}</span><span style="margin-left:auto;font-weight:700;color:hsl(var(--muted-foreground));">[${q.marks} Marks]</span></div><p style="margin:0;">${q.text}</p></div><button class="btn btn-ghost icon" data-action="qp-remove" data-id="${q.id}"><i data-lucide="trash-2"></i></button></div></div>`).join('')}</div>`;
    }
    // enable top-level save button too
    $('#qp-save').disabled = state.qpPaper.length === 0;
    updateIcons(wrap);
  }

  function saveCurrentPaper() {
    if (!state.qpPaper.length) return;
    const meta = {
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      program: $('#qp-program')?.selectedOptions[0]?.textContent || '',
      branch: $('#qp-branch')?.value || '',
      course: $('#qp-course')?.selectedOptions[0]?.textContent || '',
      regulation: $('#qp-reg')?.value || '',
      assessment: $('#qp-assess')?.value || '',
      totalMarks: state.qpPaper.reduce((s,q)=>s+q.marks,0),
      questions: state.qpPaper.map(q => ({ id: q.id, text: q.text, marks: q.marks }))
    };
    data.savedPapers.push(meta);
    storage.set('erp_savedPapers', data.savedPapers);
    toggleModal('saved-papers-modal', true);
    renderSavedPapers();
    $('#qp-save').disabled = true;
  }

  function renderSavedPapers() {
    const wrap = $('#saved-papers-list');
    if (!data.savedPapers.length) { wrap.innerHTML = '<div style="color:hsl(var(--muted-foreground));">No saved papers</div>'; return; }
    wrap.innerHTML = data.savedPapers.map(p => `<div class="card" style="margin-bottom:0.5rem;"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${p.course}</strong><div style="color:hsl(var(--muted-foreground));font-size:0.9rem;">${p.program} • ${p.branch} • ${p.regulation} • ${new Date(p.createdAt).toLocaleString()}</div></div><div style="display:flex;gap:0.5rem;"><button class="btn btn-outline btn-sm" data-action="paper-preview" data-id="${p.id}"><i data-lucide="eye"></i>Preview</button><button class="btn btn-ghost btn-sm" data-action="paper-download" data-id="${p.id}"><i data-lucide="download"></i>Download</button></div></div></div>`).join('');
    updateIcons(wrap);
  }

  function generateRandomPaper() {
    const shuffled = [...data.questionBank].sort(() => Math.random() - 0.5).slice(0, 4);
    state.qpSelected = shuffled.map(q => q.id);
    state.qpPaper = shuffled;
    renderQuestionPaper();
  }

  function addSelectedQuestions() {
    state.qpPaper = data.questionBank.filter(q => state.qpSelected.includes(q.id));
    renderGeneratedPaper();
  }

  function removeQuestion(id) {
    state.qpPaper = state.qpPaper.filter(q => q.id !== id);
    state.qpSelected = state.qpSelected.filter(i => i !== id);
    renderQuestionPaper();
  }

  function openPreview() {
    const total = state.qpPaper.reduce((s, q) => s + q.marks, 0);
    const body = $('#question-preview-body');
    body.innerHTML = `<div style="padding:0.5rem 0;">
      <div style="text-align:center;margin-bottom:1rem;">
        <h2 style="margin:0;">UNIVERSITY EXAMINATION</h2>
        <p style="margin:0.15rem 0;">B.Tech - Computer Science Engineering</p>
        <p style="margin:0.15rem 0;">CS201 - Data Structures</p>
        <p style="margin:0.15rem 0;color:hsl(var(--muted-foreground));">Time: 3 Hours | Max Marks: ${total}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.65rem;">${state.qpPaper.map((q, idx) => `<div style="border-bottom:1px solid hsl(var(--border));padding-bottom:0.5rem;"><div style="display:flex;gap:0.45rem;align-items:flex-start;"><strong>${idx + 1}.</strong><div><p style="margin:0;">${q.text}</p><p style="margin:0.2rem 0 0;color:hsl(var(--muted-foreground));">[${q.marks} Marks]</p></div></div></div>`).join('')}</div>
    </div>`;
    toggleModal('question-preview', true);
  }

  /* Faculty Dashboard */
  function renderFacultyDashboard() {
    $('#faculty-welcome').textContent = `Welcome, ${state.user?.name || ''}`;
    $('#faculty-kpis').innerHTML = data.facultyKpis.map(createKpiCard).join('');

    // Add quick action buttons for faculty: open Courses page, open Generator (with icons)
    const header = document.querySelector('.page[data-route="faculty"] .page-header');
    if (header && !header.querySelector('#faculty-actions')) {
      const actions = document.createElement('div'); actions.id = 'faculty-actions'; actions.style.display = 'flex'; actions.style.gap = '0.5rem';
      const coursesBtn = document.createElement('a'); coursesBtn.href = '#faculty/courses'; coursesBtn.dataset.nav = 'faculty/courses'; coursesBtn.className = 'btn btn-outline'; coursesBtn.innerHTML = '<i data-lucide="book-open"></i><span>Courses</span>';
      const genBtn = document.createElement('a'); genBtn.href = '#faculty/generate'; genBtn.dataset.nav = 'faculty/generate'; genBtn.className = 'btn btn-outline'; genBtn.innerHTML = '<i data-lucide="file-text"></i><span>Generate Paper</span>';
      actions.appendChild(coursesBtn); actions.appendChild(genBtn); header.appendChild(actions);
      updateIcons(actions);
    }

    const cards = $('#faculty-course-cards');
    cards.innerHTML = data.facultyDashboardCourses.map(c => `<div class="card course-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:0.35rem;">
        <span class="badge" style="background:${c.type === 'Theory' ? 'hsla(var(--primary),0.12)' : 'hsla(var(--success),0.12)'};color:${c.type === 'Theory' ? 'hsl(var(--primary))' : 'hsl(var(--success))'}">${c.type}</span>
        <span class="badge" style="background:hsla(var(--muted-foreground),0.12);color:hsl(var(--muted-foreground));">${c.electiveType}</span>
      </div>
      <h4 style="margin:0;">${c.code}</h4>
      <p style="margin:0.1rem 0 0.75rem;color:hsl(var(--muted-foreground));">${c.name}</p>
      <div style="font-size:0.9rem;display:flex;flex-direction:column;gap:0.25rem;">
        <div style="display:flex;justify-content:space-between;"><span style="color:hsl(var(--muted-foreground));">Branch</span><strong>${c.branch}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:hsl(var(--muted-foreground));">Year/Sem</span><strong>Y${c.year} / S${c.semester}</strong></div>
      </div>
      <div style="border-top:1px solid hsl(var(--border));margin-top:0.75rem;padding-top:0.6rem;display:flex;justify-content:space-between;align-items:center;">
        <span style="color:hsl(var(--muted-foreground));">Questions</span>
        <strong style="color:hsl(var(--primary));">${c.questions}</strong>
      </div>
    </div>`).join('');
  }

  /* My Courses */
  function renderMyCourses() {
    const select = $('#mc-course-select');
    select.innerHTML = data.coursesForSelect.map(c => `<option value="${c.id}">${c.code} - ${c.name}</option>`).join('');
    const current = data.coursesForSelect[select.selectedIndex];
    renderMyCourseHeader(current);
    renderOutcomes();
    renderCourseQuestions();
    renderCourseAnalytics();
  }

  function renderMyCourseHeader(course) {
    $('#mc-course-hero').innerHTML = `<div style="display:flex;align-items:center;gap:1rem;width:100%;"><div class="icon-box"><i data-lucide="book-open"></i></div><div style="flex:1;"><h3 style="margin:0;">${course.code} - ${course.name}</h3><p class="meta">CSE | R20 | Year 2 Semester 3 | Core | 4 Credits</p></div><div><button class="btn btn-outline" id="mc-generate" data-course-id="${course.id}"><i data-lucide="shuffle"></i>Generate Paper</button></div></div>`;
    updateIcons($('#mc-course-hero'));
  }

  function renderOutcomes() {
    $('#mc-outcomes').innerHTML = `<table class="data-table" style="width:100%;border-collapse:collapse;">
      <thead><tr><th style="text-align:left;padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Code</th><th style="text-align:left;padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Description</th><th style="text-align:left;padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Bloom's Level</th></tr></thead>
      <tbody>${data.courseOutcomes.map(co => `<tr><td style="padding:0.7rem 0.75rem;border-bottom:1px solid hsl(var(--border));">${co.code}</td><td style="padding:0.7rem 0.75rem;border-bottom:1px solid hsl(var(--border));">${co.description}</td><td style="padding:0.7rem 0.75rem;border-bottom:1px solid hsl(var(--border));">${co.bloomLevel}</td></tr>`).join('')}</tbody></table>`;
  }

  function renderCourseQuestions() {
    $('#mc-questions').innerHTML = `<table class="data-table" style="width:100%;border-collapse:collapse;">
      <thead><tr><th style="text-align:left;padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Question</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">CO</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Bloom's</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Difficulty</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Marks</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Image</th><th style="padding:0.65rem 0.75rem;background:hsla(var(--muted),0.5);">Actions</th></tr></thead>
      <tbody>${data.courseQuestions.map(q => `<tr><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));max-width:340px;">${q.text}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));">${q.co}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));">${q.bloomLevel}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));">${q.difficulty}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));">${q.marks}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));">${q.hasImage ? '<i data-lucide="image"></i>' : '<span style="color:hsl(var(--muted-foreground));">-</span>'}</td><td style="padding:0.75rem;border-bottom:1px solid hsl(var(--border));"><div style="display:flex;gap:0.35rem;"><button class="btn btn-ghost btn-sm" data-action="mc-question-edit" data-id="${q.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm text-destructive" data-action="mc-question-delete" data-id="${q.id}"><i data-lucide="trash-2"></i></button></div></td></tr>`).join('')}</tbody></table>`;
    updateIcons($('#mc-questions'));
  }

  function renderCourseAnalytics() {
    $('#mc-analytics').innerHTML = `
      <div class="card"><p class="value">45</p><p class="meta">Total Questions</p></div>
      <div class="card"><p class="value" style="color:hsl(var(--success));">4</p><p class="meta">Course Outcomes</p></div>
      <div class="card"><p class="value" style="color:hsl(var(--warning));">11.3</p><p class="meta">Avg Questions/CO</p></div>`;
  }

  /* Faculty Questions page */
  function renderFacultyQuestionsPage() {
    const list = $('#faculty-questions-list');
    if (!list) return;
    if (!data.questionBank.length) {
      list.innerHTML = '<div class="qp-empty"><div class="icon"><i data-lucide="file-text"></i></div><h4 style="margin:0 0 0.35rem;">No questions yet</h4><p style="color:hsl(var(--muted-foreground));">Add questions from the My Courses tab.</p></div>';
      return;
    }
    list.innerHTML = data.questionBank.map(q => `<div class="qp-card" style="border-left:4px solid hsla(var(--primary),0.2);">
        <div style="display:flex;gap:0.6rem;align-items:flex-start;">
          <div style="flex:1;">
            <p style="margin:0;font-weight:600;">${q.text}</p>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-top:0.35rem;">
              <span class="tag primary">${q.co}</span>
              <span class="tag success">${q.bloomLevel}</span>
              <span class="tag warning">${q.difficulty}</span>
              <span style="font-size:0.85rem;color:hsl(var(--muted-foreground));font-weight:600;">${q.marks}M</span>
            </div>
          </div>
        </div>
      </div>`).join('');
    updateIcons(list);
  }

  /* Faculty Generate page */
  function renderFacultyGeneratePage() {
    const select = $('#fg-course');
    if (!select) return;
    select.innerHTML = data.courses.map(c => `<option value="${c.id}">${c.code} - ${c.name}</option>`).join('');
    renderFacultyGenerateBank();
    renderFacultyGeneratePaper([]);
  }

  function renderFacultyGenerateBank() {
    const bankEl = $('#fg-bank');
    if (!bankEl) return;
    const pool = data.questionBank;
    if (!pool.length) {
      bankEl.innerHTML = '<div class="qp-empty"><div class="icon"><i data-lucide="file-text"></i></div><h4 style="margin:0 0 0.35rem;">No questions</h4><p style="color:hsl(var(--muted-foreground));">Add questions from My Courses.</p></div>';
      return;
    }
    bankEl.innerHTML = pool.map(q => `<div class="qp-card"><div style="display:flex;gap:0.45rem;align-items:flex-start;"><strong>${q.co}</strong><div><p style="margin:0;">${q.text}</p><p style="margin:0.25rem 0 0;color:hsl(var(--muted-foreground));">${q.bloomLevel} • ${q.difficulty} • ${q.marks}M</p></div></div></div>`).join('');
  }

  function renderFacultyGeneratePaper(questions) {
    const wrap = $('#fg-paper');
    if (!wrap) return;
    const total = questions.reduce((s, q) => s + (q.marks || 0), 0);
    wrap.innerHTML = `<div class="card-header"><div><h3>Generated Paper</h3><p style="color:hsl(var(--muted-foreground));font-size:0.95rem;">${questions.length} questions • Total: ${total} marks</p></div></div>`;
    if (!questions.length) {
      wrap.innerHTML += `<div class="qp-empty"><div class="icon"><i data-lucide="file-text"></i></div><h4 style="margin:0 0 0.35rem;">No questions selected</h4><p style="color:hsl(var(--muted-foreground));">Use Generate to pick a random set.</p></div>`;
    } else {
      wrap.innerHTML += `<div class="space-y">${questions.map((q, idx) => `<div class="qp-card"><div style="display:flex;gap:0.45rem;align-items:flex-start;"><strong>${idx + 1}.</strong><div><p style="margin:0;">${q.text}</p><p style="margin:0.2rem 0 0;color:hsl(var(--muted-foreground));">[${q.marks} Marks]</p></div></div></div>`).join('')}</div>`;
    }
    updateIcons(wrap);
  }

  /* Pagination helper */
  function renderPagination(el, totalItems, pageSize, page, onPage) {
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const start = (page - 1) * pageSize + 1;
    const end = Math.min(totalItems, start + pageSize - 1);
    el.innerHTML = `<span>${totalItems ? `Showing ${start} to ${end} of ${totalItems} entries` : 'No entries'}</span>`;
    const pages = document.createElement('div');
    pages.className = 'pages';
    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
      const btn = document.createElement('button');
      btn.textContent = i;
      if (i === page) btn.classList.add('active');
      btn.onclick = () => onPage(i);
      pages.appendChild(btn);
    }
    el.appendChild(pages);
  }

  /* Modals */
  function toggleModal(id, open) {
    const modal = document.getElementById(id);
    modal.hidden = !open;
  }

  /* Tabs */
  function bindTabs() {
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.tabs-trigger');
      if (!btn) return;
      const tabs = btn.closest('.tabs');
      if (!tabs) return;
      const value = btn.dataset.value;
      tabs.querySelectorAll('.tabs-trigger').forEach(t => t.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (tabs.dataset.tabs === 'login-role') {
        state.loginRole = value;
        $('#login-email').placeholder = value === 'admin' ? 'admin@erp.edu' : 'faculty@erp.edu';
        $('#login-hint-role').textContent = value;
        // Update headings based on role
        const formWrap = $('#login-form-wrap');
        if (value === 'admin') {
          $('#login-heading-title').textContent = 'Welcome back, Administrator';
          $('#login-heading-subtitle').textContent = 'Sign in to manage programs, courses, and question papers';
          formWrap?.setAttribute('data-role', 'admin');
        } else {
          $('#login-heading-title').textContent = 'Welcome, Faculty Member';
          $('#login-heading-subtitle').textContent = 'Sign in to access your courses and generate question papers';
          formWrap?.setAttribute('data-role', 'faculty');
        }
      }
      if (tabs.dataset.tabs === 'mc-tabs') {
        $$('[data-tab]').forEach(el => el.hidden = el.dataset.tab !== value);
      }
      updateIcons();
    });
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    const email = $('#login-email').value.trim();
    const password = $('#login-password').value.trim();
    const ok = authenticate(email, password, state.loginRole);
    const alertBox = $('#login-error');
    if (ok) {
      alertBox.hidden = true;
      navigate(state.user.role === 'admin' ? 'admin' : 'faculty');
    } else {
      $('#login-error-text').textContent = 'Invalid credentials. Please try again.';
      alertBox.hidden = false;
    }
  }

  function bindGlobalEvents() {
    $('#theme-toggle').addEventListener('click', toggleTheme);
    $('#login-form').addEventListener('submit', handleLoginSubmit);
    $('#login-submit').addEventListener('click', () => $('#login-form').requestSubmit());
    $('#logout-btn').addEventListener('click', logout);

    document.body.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]');
      if (!action) return;
      const id = action.dataset.id;
      switch (action.dataset.action) {
        case 'program-toggle':
          state.programs = state.programs.map(p => p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p);
          renderPrograms();
          break;
        case 'program-edit':
          openProgramModal(state.programs.find(p => p.id === id));
          break;
        case 'program-delete':
          state.programs = state.programs.filter(p => p.id !== id);
          renderPrograms();
          break;
        case 'program-branches':
          openBranchesModal(state.programs.find(p => p.id === id));
          break;
        case 'reg-edit':
          openRegModal(data.regulations.find(r => r.id === id));
          break;
        case 'reg-delete':
          data.regulations = data.regulations.filter(r => r.id !== id);
          renderRegulations();
          break;
        case 'branch-delete': {
          const progId = action.dataset.prog;
          removeBranchFromProgram(progId, id);
          break;
        }
        case 'branch-edit': {
          const progId = action.dataset.prog;
          const program = state.programs.find(p => p.id === progId);
          const branch = (program?.branches || []).find(b => b.id === id);
          if (!branch) break;
          state.editingProgramId = progId;
          state.editingBranchId = branch.id;
          $('#branch-code').value = branch.code;
          $('#branch-name').value = branch.name;
          toggleModal('branches-modal', true);
          renderBranchesForProgram(program);
          updateIcons($('#branches-modal'));
          break;
        }
        case 'course-toggle':
          state.courses = state.courses.map(c => c.id === id ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' } : c);
          renderCourses();
          break;
        case 'course-edit':
          openCourseModal(state.courses.find(c => c.id === id));
          break;
        case 'course-delete':
          state.courses = state.courses.filter(c => c.id !== id);
          renderCourses();
          break;
        case 'faculty-toggle':
          state.faculty = state.faculty.map(f => f.id === id ? { ...f, status: f.status === 'active' ? 'inactive' : 'active' } : f);
          renderFaculty();
          break;
        case 'faculty-edit':
          openFacultyModal(state.faculty.find(f => f.id === id));
          break;
        case 'faculty-delete':
          state.faculty = state.faculty.filter(f => f.id !== id);
          renderFaculty();
          break;
        case 'qp-toggle':
          toggleQuestionSelection(id);
          break;
        case 'qp-remove':
          removeQuestion(id);
          break;
        case 'mc-question-delete': {
          data.courseQuestions = data.courseQuestions.filter(q => q.id !== id);
          renderCourseQuestions();
          storage.set('erp_courseQuestions', data.courseQuestions);
          break;
        }
        case 'mc-question-edit': {
          const q = data.courseQuestions.find(q => q.id === id);
          if (!q) break;
          state.editingCourseQuestionId = q.id;
          $('#mc-question-text').value = q.text;
          $('#mc-question-co').value = q.co;
          $('#mc-question-bloom').value = q.bloomLevel;
          $('#mc-question-difficulty').value = q.difficulty;
          $('#mc-question-marks').value = q.marks;
          toggleModal('mc-question-modal', true);
          break;
        }
        case 'qp-preview': {
          const q = data.questionBank.find(x => x.id === id); if (!q) break; const body = $('#question-preview-body'); body.innerHTML = `<div style="padding:0.5rem 0;"><h3 style="margin:0 0 0.5rem;">Question Preview</h3><p>${q.text}</p><div style="margin-top:0.5rem;display:flex;gap:0.5rem;"><span class="tag primary">${q.co}</span><span class="tag success">${q.bloomLevel}</span><span class="tag warning">${q.difficulty}</span></div></div>`; toggleModal('question-preview', true); break; }
        case 'qp-bank-delete': {
          data.questionBank = data.questionBank.filter(q => q.id !== id);
          renderQuestionBank();
          storage.set('erp_questionBank', data.questionBank);
          break;
        }
        case 'qp-save-inline': {
          saveCurrentPaper();
          break;
        }
        case 'paper-preview': {
          const p = data.savedPapers.find(x => x.id === id); if (!p) break; const body = $('#question-preview-body'); body.innerHTML = `<div style="padding:0.5rem 0;"><div style="text-align:center;margin-bottom:1rem;"><h2 style="margin:0;">Saved Paper</h2><p style="margin:0.15rem 0;color:hsl(var(--muted-foreground));">${p.program} • ${p.course}</p></div><div style="display:flex;flex-direction:column;gap:0.65rem;">${p.questions.map((q, idx) => `<div style="border-bottom:1px solid hsl(var(--border));padding-bottom:0.5rem;"><div style="display:flex;gap:0.45rem;align-items:flex-start;"><strong>${idx+1}.</strong><div><p style="margin:0;">${q.text}</p><p style="margin:0.2rem 0 0;color:hsl(var(--muted-foreground));">[${q.marks} Marks]</p></div></div></div>`).join('')}</div></div>`; toggleModal('question-preview', true); break; }
        case 'paper-download': {
          const p = data.savedPapers.find(x => x.id === id); if (!p) break; const content = `Question Paper - ${p.course}\n${p.program} ${p.branch} ${p.regulation}\n\n` + p.questions.map((q,idx)=>`${idx+1}. ${q.text} [${q.marks} Marks]`).join('\n\n'); const blob = new Blob([content], { type: 'text/plain' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${(p.course||'paper').replace(/\s+/g,'_')}-${p.id}.txt`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); break; }
      }
    });

    $('#program-search').addEventListener('input', () => renderPrograms());
    $('#course-search').addEventListener('input', () => renderCourses());
    $('#faculty-search').addEventListener('input', () => renderFaculty());

    $('#add-program-btn').addEventListener('click', () => openProgramModal());
    $('#program-save').addEventListener('click', saveProgram);
    $('#branch-add').addEventListener('click', addBranchToProgram);

    $('#add-reg-btn').addEventListener('click', () => openRegModal());
    $('#reg-save').addEventListener('click', saveRegulation);

    $('#qp-save').addEventListener('click', saveCurrentPaper);
    $('#qp-open-saved').addEventListener('click', () => { renderSavedPapers(); toggleModal('saved-papers-modal', true); });

    $('#add-course-btn').addEventListener('click', () => openCourseModal());

    $('#add-faculty-btn').addEventListener('click', () => openFacultyModal());
    $('#faculty-save').addEventListener('click', saveFaculty);

    $('[data-close="program-modal"]').addEventListener('click', () => toggleModal('program-modal', false));
    $('[data-close="course-modal"]').addEventListener('click', () => toggleModal('course-modal', false));
    $('[data-close="faculty-modal"]').addEventListener('click', () => toggleModal('faculty-modal', false));
    $('[data-close="question-preview"]').addEventListener('click', () => toggleModal('question-preview', false));
    $('[data-close="mc-question-modal"]').addEventListener('click', () => toggleModal('mc-question-modal', false));
    $('[data-close="branches-modal"]').addEventListener('click', () => { state.editingBranchId = null; state.editingProgramId = null; $('#branch-code').value = ''; $('#branch-name').value = ''; toggleModal('branches-modal', false); });

    $('#qp-generate').addEventListener('click', generateRandomPaper);
    $('#qp-add-selected').addEventListener('click', addSelectedQuestions);

    $('#qp-paper').addEventListener('click', (e) => {
      if (e.target.closest('#qp-preview')) {
        openPreview();
        return;
      }
      if (e.target.closest('#qp-print')) {
        openPreview();
        setTimeout(() => window.print(), 500);
        return;
      }
      if (e.target.closest('#qp-save-inline')) {
        saveCurrentPaper();
        return;
      }
    });

    $('#question-bank').addEventListener('click', (e) => {
      const card = e.target.closest('[data-action="qp-toggle"]');
      if (!card) return;
      const id = card.dataset.id;
      toggleQuestionSelection(id);
    });

    $('#sidebar-toggle').addEventListener('click', () => {
      const sidebar = document.querySelector('.sidebar');
      sidebar.classList.toggle('collapsed');
    });

    $('#user-menu').addEventListener('click', (e) => {
      const menu = $('#user-menu');
      if (e.target.closest('.dropdown-item')) return;
      menu.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#user-menu')) $('#user-menu').classList.remove('open');
    });

    $('#qp-paper').addEventListener('click', (e) => {
      const btn = e.target.closest('#qp-preview');
      if (btn) openPreview();
    });

    $('#mc-course-select').addEventListener('change', (e) => {
      const course = data.coursesForSelect.find(c => c.id === e.target.value);
      if (course) renderMyCourseHeader(course);
    });

    // Faculty: generate random paper for selected course
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('#mc-generate');
      if (btn) {
        mcGenerateRandomPaper(4);
      }
    });

    $('#mc-add-question').addEventListener('click', () => openMyCourseQuestionModal());
    $('#mc-question-save').addEventListener('click', saveMyCourseQuestion);

    const fgGenerate = $('#fg-generate');
    const fgClear = $('#fg-clear');
    if (fgGenerate && !fgGenerate.dataset.bound) {
      fgGenerate.dataset.bound = '1';
      fgGenerate.addEventListener('click', () => {
        const pool = data.questionBank;
        const questions = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
        renderFacultyGeneratePaper(questions);
      });
    }
    if (fgClear && !fgClear.dataset.bound) {
      fgClear.dataset.bound = '1';
      fgClear.addEventListener('click', () => renderFacultyGeneratePaper([]));
    }

    document.body.addEventListener('click', (e) => {
      const nav = e.target.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        navigate(nav.dataset.nav);
      }
    });
  }

  function toggleQuestionSelection(id) {
    if (state.qpSelected.includes(id)) {
      state.qpSelected = state.qpSelected.filter(i => i !== id);
    } else {
      state.qpSelected.push(id);
    }
    renderQuestionPaper();
  }

  function openMyCourseQuestionModal() {
    const co = $('#mc-question-co');
    co.innerHTML = data.courseOutcomes.map(o => `<option value="${o.code}">${o.code}</option>`).join('');
    $('#mc-question-bloom').innerHTML = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'].map(v => `<option value="${v}">${v}</option>`).join('');
    $('#mc-question-difficulty').innerHTML = ['Easy', 'Medium', 'Hard'].map(v => `<option value="${v}">${v}</option>`).join('');
    $('#mc-question-marks').innerHTML = [2,5,10,15].map(v => `<option value="${v}">${v} Marks</option>`).join('');
    $('#mc-question-text').value = '';
    toggleModal('mc-question-modal', true);
    updateIcons($('#mc-question-modal'));
  }

  function saveMyCourseQuestion() {
    const text = $('#mc-question-text').value.trim();
    const co = $('#mc-question-co').value;
    const bloom = $('#mc-question-bloom').value;
    const difficulty = $('#mc-question-difficulty').value;
    const marks = Number($('#mc-question-marks').value) || 0;
    if (!text) return;
    if (state.editingCourseQuestionId) {
      data.courseQuestions = data.courseQuestions.map(q => q.id === state.editingCourseQuestionId ? { ...q, text, co, bloomLevel: bloom, difficulty, marks } : q);
      state.editingCourseQuestionId = null;
    } else {
      const id = String(Date.now());
      data.courseQuestions.push({ id, text, co, bloomLevel: bloom, difficulty, marks, hasImage: false });
    }
    // persist course questions
    storage.set('erp_courseQuestions', data.courseQuestions);
    toggleModal('mc-question-modal', false);
    renderCourseQuestions();
  }

  function mcGenerateRandomPaper(count = 4) {
    const pool = data.courseQuestions.length ? data.courseQuestions : data.questionBank;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    state.qpPaper = shuffled;
    openPreview();
  }

  function toggleModalOnBackdrop() {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.hidden = true;
      });
    });
  }

  function initFromHash() {
    if (!location.hash) return state.user ? navigate(state.user.role === 'admin' ? 'admin' : 'faculty') : navigate('login');
    navigate(location.hash.replace('#', '') || 'login');
  }

  function init() {
    applyTheme();
    bindTabs();
    bindGlobalEvents();
    toggleModalOnBackdrop();
    initFromHash();
    // ensure faculty pages have initial data on first load
    renderFacultyQuestionsPage();
    renderFacultyGeneratePage();
    updateIcons();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
