(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const storage = { get(k,f=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? f }catch{return f} }, set(k,v){localStorage.setItem(k,JSON.stringify(v))} };
  const DEFAULT = [];
  let mappings = storage.get('erp_mappings', null) || DEFAULT.slice();

  function uid(p='m') { return p + Math.random().toString(36).slice(2,9); }

  function loadPrograms(){
    const programs = storage.get('erp_programs', []);
    const psel = $('#map-program'); psel.innerHTML = '<option value="">Select Program</option>';
    programs.forEach(p=>{ const o=document.createElement('option'); o.value=p.id; o.textContent=`${p.code} — ${p.name}`; psel.appendChild(o); });
  }

  function loadBranchesFor(programId){
    const programs = storage.get('erp_programs', []);
    const program = programs.find(p=>p.id===programId);
    const bsel = $('#map-branch'); bsel.innerHTML = '<option value="">Select Branch</option>';
    if(!program) return;
    (program.branches||[]).forEach(b=>{ const o=document.createElement('option'); o.value=b.id; o.textContent=`${b.code} — ${b.name}`; bsel.appendChild(o); });
  }

  function save(){ storage.set('erp_mappings', mappings); }

  function render(){ const el=$('#map-list'); el.innerHTML=''; if(!mappings.length){ el.innerHTML='<div class="empty">No mappings yet</div>'; return; } mappings.forEach(m=>{
      const d=document.createElement('div'); d.className='list-item'; d.style.marginBottom='0.5rem';
      d.innerHTML = `<span><strong>${m.programCode ?? m.programId}</strong> · <small style="color:var(--muted-foreground);">${m.branchCode ?? m.branchId} · ${m.course}</small></span>
        <div style="display:flex;gap:0.5rem;"><button class="btn btn-outline btn-sm" data-action="edit" data-id="${m.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm" data-action="del" data-id="${m.id}"><i data-lucide="trash-2"></i></button></div>`;
      el.appendChild(d);
    }); if(window.lucide && typeof window.lucide.createIcons==='function') window.lucide.createIcons({attrs:{'stroke-width':2,width:18,height:18}});
  }

  function add(){ const pid=$('#map-program').value; const bid=$('#map-branch').value; const course=$('#map-course').value.trim(); if(!pid||!bid||!course){ alert('Select program, branch and enter course code'); return; }
    const programs = storage.get('erp_programs', []); const program = programs.find(p=>p.id===pid); const branch = (program?.branches||[]).find(b=>b.id===bid);
    const m = { id: uid(), programId: pid, branchId: bid, programCode: program?.code, branchCode: branch?.code, course };
    mappings.push(m); save(); render(); $('#map-course').value='';
  }

  function remove(id){ mappings = mappings.filter(m=>m.id!==id); save(); render(); }
  function edit(id){ const m=mappings.find(x=>x.id===id); if(!m) return; const c = prompt('Course Code', m.course); if(c===null) return; m.course=c.trim(); save(); render(); }
  function reset(){ if(!confirm('Reset mappings?')) return; mappings = DEFAULT.slice(); save(); render(); }

  document.body.addEventListener('click', (e)=>{ const a = e.target.closest('[data-action]'); if(!a) return; const act=a.dataset.action; const id=a.dataset.id; if(act==='del') remove(id); if(act==='edit') edit(id); });
  $('#map-program').addEventListener('change', e=> loadBranchesFor(e.target.value)); $('#map-add').addEventListener('click', add); $('#map-reset').addEventListener('click', reset);

  loadPrograms(); render();
})();