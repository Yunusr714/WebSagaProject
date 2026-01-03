(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const storage = { get(k,f=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? f }catch{return f} }, set(k,v){localStorage.setItem(k,JSON.stringify(v))} };
  const DEFAULT = [ { id: 'r1', code: 'R20', desc: 'Regulation 2020' }, { id: 'r2', code: 'AR23', desc: 'Academic Regulation 2023' } ];
  let regs = storage.get('erp_regulations', null) || DEFAULT.slice();

  const uid = (p='r') => p + Math.random().toString(36).slice(2,8);

  function save(){ storage.set('erp_regulations', regs); }

  function render(){
    const el = $('#reg-list'); el.innerHTML = '';
    if(!regs.length){ el.innerHTML = '<div class="empty">No regulations found</div>'; return; }
    regs.forEach(r => {
      const d = document.createElement('div'); d.className='list-item'; d.style.marginBottom='0.5rem';
      d.innerHTML = `<span><strong>${r.code}</strong> · <small style="color:var(--muted-foreground);">${r.desc}</small></span>
        <div style="display:flex;gap:0.5rem;"><button class="btn btn-outline btn-sm" data-action="edit" data-id="${r.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm" data-action="del" data-id="${r.id}"><i data-lucide="trash-2"></i></button></div>`;
      el.appendChild(d);
    });
    if(window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons({attrs:{'stroke-width':2,width:18,height:18}});
  }

  function add(){ const code = $('#reg-code-input').value.trim(); const desc = $('#reg-desc-input').value.trim(); if(!code||!desc){ alert('Enter code and description'); return; } regs.push({ id: uid(), code, desc }); save(); render(); $('#reg-code-input').value=''; $('#reg-desc-input').value=''; }
  function remove(id){ regs = regs.filter(r=>r.id!==id); save(); render(); }
  function edit(id){ const r = regs.find(x=>x.id===id); if(!r) return; const c = prompt('Code', r.code); if(c===null) return; const d = prompt('Description', r.desc); if(d===null) return; r.code=c.trim(); r.desc=d.trim(); save(); render(); }
  function reset(){ if(!confirm('Reset regulations to defaults?')) return; regs = DEFAULT.slice(); save(); render(); }

  document.body.addEventListener('click',(e)=>{ const a = e.target.closest('[data-action]'); if(!a) return; const act=a.dataset.action; const id=a.dataset.id; if(act==='del') remove(id); if(act==='edit') edit(id); });
  $('#reg-add').addEventListener('click', add); $('#reg-reset').addEventListener('click', reset);
  render();
})();