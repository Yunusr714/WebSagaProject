(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const storage = { get(k,f=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? f }catch{return f} }, set(k,v){localStorage.setItem(k,JSON.stringify(v))} };

  const DEFAULT = [
    { id: '1', code: 'CS101', name: 'Programming Fundamentals', branch: 'CSE', status: 'active' },
    { id: '2', code: 'CS201', name: 'Data Structures', branch: 'CSE', status: 'active' },
  ];

  let courses = storage.get('erp_courses', null) || DEFAULT.slice();

  function uid(p='c'){ return p + Math.random().toString(36).slice(2,9); }

  function save(){ storage.set('erp_courses', courses); }

  // Highlight row if preselected via URL param
  const params = new URLSearchParams(location.search);
  const preCourseId = params.get('courseId');

  function render(){ const el = $('#courses-list'); el.innerHTML = ''; if(!courses.length){ el.innerHTML = '<div class="empty">No courses found</div>'; return; } const table = document.createElement('table'); table.innerHTML = `<thead><tr><th>Code</th><th>Name</th><th>Branch</th><th></th></tr></thead>`; const tbody = document.createElement('tbody'); courses.forEach(c=>{ const tr = document.createElement('tr'); tr.dataset.id = c.id; tr.innerHTML = `<td>${c.code}</td><td>${c.name}</td><td>${c.branch}</td><td style="text-align:right;"><button class="btn btn-outline btn-sm" data-action="edit" data-id="${c.id}"><i data-lucide="edit-2"></i></button> <button class="btn btn-ghost btn-sm" data-action="del" data-id="${c.id}"><i data-lucide="trash-2"></i></button></td>`; if(preCourseId && preCourseId === c.id){ tr.classList.add('highlight'); setTimeout(()=>tr.scrollIntoView({behavior:'smooth', block:'center'}),200); } tbody.appendChild(tr); }); table.appendChild(tbody); el.appendChild(table); updateIcons(el); }

  function add(){ const code = $('#course-code').value.trim(); const name = $('#course-name').value.trim(); const branch = $('#course-branch').value || ''; if(!code || !name || !branch){ alert('Enter all fields'); return; } courses.push({ id: uid(), code, name, branch, status: 'active' }); save(); render(); $('#course-code').value=''; $('#course-name').value=''; }
  function remove(id){ courses = courses.filter(c=>c.id!==id); save(); render(); }
  function edit(id){ const c = courses.find(x=>x.id===id); if(!c) return; const code = prompt('Course Code', c.code); if(code===null) return; const name = prompt('Course Name', c.name); if(name===null) return; c.code = code.trim(); c.name = name.trim(); save(); render(); }
  function reset(){ if(!confirm('Reset courses to sample data?')) return; courses = DEFAULT.slice(); save(); render(); }

  function populateBranchSelect(){ const programs = storage.get('erp_programs', []); const sel = $('#course-branch'); sel.innerHTML = '<option value="">Branch</option>'; programs.forEach(p=>{ (p.branches||[]).forEach(b=>{ const o = document.createElement('option'); o.value = b.code; o.textContent = `${p.code} / ${b.code} — ${b.name}`; sel.appendChild(o); }); }); }

  document.body.addEventListener('click', (e)=>{ const a = e.target.closest('[data-action]'); if(!a) return; const act=a.dataset.action; const id=a.dataset.id; if(act==='del') remove(id); if(act==='edit') edit(id); });
  $('#course-add').addEventListener('click', add); $('#courses-reset').addEventListener('click', reset);

  populateBranchSelect(); render();
})();