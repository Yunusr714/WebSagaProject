(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));
  const storage = {
    get(k, f=null){ try { return JSON.parse(localStorage.getItem(k)) ?? f } catch { return f } },
    set(k,v){ localStorage.setItem(k, JSON.stringify(v)) },
  };

  const DEFAULT_PROGRAMS = [
    { id: '1', code: 'BTECH', name: 'Bachelor of Technology', duration: '4 Years', branches: [ { id: 'b1', code: 'CSE', name: 'Computer Science' }, { id: 'b2', code: 'ECE', name: 'Electronics' } ], status: 'active' },
    { id: '2', code: 'MTECH', name: 'Master of Technology', duration: '2 Years', branches: [ { id: 'b3', code: 'PE', name: 'Power Engineering' } ], status: 'active' }
  ];

  let programs = storage.get('erp_programs', null) || DEFAULT_PROGRAMS;

  function uid(prefix='id'){ return prefix + Math.random().toString(36).slice(2,9); }

  function save() { storage.set('erp_programs', programs); }

  function renderPrograms(){
    const wrap = $('#program-table');
    if(!wrap) return;
    if(programs.length === 0){ wrap.innerHTML = '<div class="table"><div class="empty">No programs found</div></div>'; return; }
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    thead.innerHTML = '<tr><th>Code</th><th>Name</th><th>Duration</th><th>Branches</th><th></th></tr>';
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    programs.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.code}</td>
        <td>${p.name}</td>
        <td>${p.duration}</td>
        <td>${p.branches?.length ?? 0}</td>
        <td style="text-align:right;"><button class="btn btn-outline btn-sm" data-action="manage" data-id="${p.id}">Manage</button></td>
      `;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.innerHTML = '';
    wrap.appendChild(table);
    renderProgramSelect();
  }

  function renderProgramSelect(){
    const sel = $('#program-select');
    sel.innerHTML = '<option value="">Select Program</option>';
    programs.forEach(p => {
      const o = document.createElement('option'); o.value = p.id; o.textContent = `${p.code} — ${p.name}`; sel.appendChild(o);
    });
  }

  function renderBranchesFor(programId){
    const list = $('#branches-list');
    list.innerHTML = '';
    if(!programId) { list.innerHTML = '<div class="empty">Choose a program to view its branches</div>'; return; }
    const program = programs.find(p => p.id === programId);
    if(!program) { list.innerHTML = '<div class="empty">Program not found</div>'; return; }
    if(!program.branches || program.branches.length === 0) { list.innerHTML = '<div class="empty">No branches for this program</div>'; return; }
    program.branches.forEach(b => {
      const el = document.createElement('div'); el.className = 'branch-item';
      el.innerHTML = `<span><strong>${b.code}</strong> · <small style="color:var(--muted-foreground);">${b.name}</small></span>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn btn-outline btn-sm" data-action="edit-branch" data-id="${b.id}" data-pid="${program.id}"><i data-lucide="edit-2"></i></button>
          <button class="btn btn-ghost btn-sm" data-action="del-branch" data-id="${b.id}" data-pid="${program.id}"><i data-lucide="trash-2"></i></button>
        </div>`;
      list.appendChild(el);
    });
    if(window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons({attrs:{'stroke-width':2, width:18, height:18}});
  }

  function addBranch(){
    const pid = $('#program-select').value;
    const code = $('#branch-code').value.trim();
    const name = $('#branch-name').value.trim();
    if(!pid || !code || !name){ alert('Select program and enter branch code & name'); return; }
    const program = programs.find(p => p.id === pid);
    if(!program) return;
    program.branches = program.branches || [];
    program.branches.push({ id: uid('b'), code, name });
    save(); renderBranchesFor(pid); renderPrograms(); $('#branch-code').value=''; $('#branch-name').value='';
  }

  function addProgram(){
    const code = $('#program-code-input').value.trim();
    const name = $('#program-name-input').value.trim();
    const duration = $('#program-duration-input').value.trim() || 'N/A';
    if(!code || !name){ alert('Enter program code and name'); return; }
    programs.push({ id: uid('p'), code, name, duration, branches: [], status: 'active' });
    save(); renderPrograms(); $('#program-code-input').value=''; $('#program-name-input').value=''; $('#program-duration-input').value='';
  }

  function deleteBranch(pid, bid){
    const program = programs.find(p => p.id === pid); if(!program) return;
    program.branches = (program.branches || []).filter(b => b.id !== bid); save(); renderBranchesFor(pid); renderPrograms();
  }

  function editBranch(pid, bid){
    const program = programs.find(p => p.id === pid); if(!program) return;
    const branch = (program.branches || []).find(b => b.id === bid); if(!branch) return;
    // simple prompt-based edit for brevity
    const newCode = prompt('Branch Code', branch.code); if(newCode === null) return; const newName = prompt('Branch Name', branch.name); if(newName === null) return;
    branch.code = newCode.trim(); branch.name = newName.trim(); save(); renderBranchesFor(pid); renderPrograms();
  }

  function resetPrograms(){
    if(!confirm('Reset programs to default sample data? This will overwrite your local changes.')) return;
    programs = DEFAULT_PROGRAMS.slice(); save(); renderPrograms(); renderBranchesFor('');
  }

  function wire(){
    document.body.addEventListener('click', (e)=>{
      const a = e.target.closest('[data-action]'); if(!a) return;
      const action = a.dataset.action; if(action === 'manage'){ $('#program-select').value = a.dataset.id; renderBranchesFor(a.dataset.id); }
      if(action === 'del-branch'){ deleteBranch(a.dataset.pid, a.dataset.id); }
      if(action === 'edit-branch'){ editBranch(a.dataset.pid, a.dataset.id); }
    });

    $('#program-select').addEventListener('change', (e)=> renderBranchesFor(e.target.value));
    $('#branch-add').addEventListener('click', addBranch);
    $('#program-add').addEventListener('click', addProgram);
    $('#reset-branches').addEventListener('click', resetPrograms);
    $('#new-program-btn').addEventListener('click', ()=>{ document.querySelector('html, body').scrollTop = 9999; document.getElementById('program-code-input').focus(); });
  }

  // init
  renderPrograms(); renderBranchesFor(''); wire();
})();
