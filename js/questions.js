(function(){
  const $=(s,c=document)=>c.querySelector(s);
  const storage={get(k,f=null){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
  let bank = storage.get('erp_questionBank', []);
  function uid(){return 'q'+Math.random().toString(36).slice(2,9)}
  function render(){ const el=$('#questions-list'); el.innerHTML=''; if(!bank.length){ el.innerHTML='<div class="empty">No questions</div>'; return;} bank.forEach(q=>{ const d=document.createElement('div'); d.className='list-item'; d.style.marginBottom='0.5rem'; d.innerHTML=`<div><strong>${q.co}</strong> · <small style="color:var(--muted-foreground);">${q.bloomLevel} • ${q.difficulty} • ${q.marks} Marks</small><p style="margin:0.3rem 0 0">${q.text}</p></div><div style="display:flex;gap:0.5rem;"><a class="btn btn-outline btn-sm" href="qp.html" title="Generate from this" data-action="gen" data-id="${q.id}"><i data-lucide="file-text"></i></a><button class="btn btn-outline btn-sm" data-action="edit" data-id="${q.id}"><i data-lucide="edit-2"></i></button><button class="btn btn-ghost btn-sm" data-action="del" data-id="${q.id}"><i data-lucide="trash-2"></i></button></div>`; el.appendChild(d); }); if(window.lucide && typeof window.lucide.createIcons==='function') window.lucide.createIcons({attrs:{'stroke-width':2,width:18,height:18}});
  }
  function add(){ const text=$('#q-text').value.trim(); const co=$('#q-co').value.trim(); const bloom=$('#q-bloom').value; const diff=$('#q-diff').value; const marks=Number($('#q-marks').value)||0; if(!text){alert('Enter question text');return;} bank.push({ id: uid(), text, co, bloomLevel: bloom, difficulty: diff, marks }); storage.set('erp_questionBank', bank); $('#q-text').value=''; $('#q-co').value=''; $('#q-marks').value=''; render(); }
  function remove(id){ bank = bank.filter(b=>b.id!==id); storage.set('erp_questionBank', bank); render(); }
  function edit(id){ const q = bank.find(x=>x.id===id); if(!q) return; const t=prompt('Question', q.text); if(t===null) return; q.text=t.trim(); storage.set('erp_questionBank', bank); render(); }
  document.body.addEventListener('click',(e)=>{ const a=e.target.closest('[data-action]'); if(!a) return; const act=a.dataset.action; const id=a.dataset.id; if(act==='del') remove(id); if(act==='edit') edit(id); if(act==='gen'){ // open generator and prefill with this question as pool
      const idx = bank.findIndex(x=>x.id===id); const url = `qp.html?pref=${encodeURIComponent(id)}`; window.location.href = url; }
  });
  $('#q-add').addEventListener('click', add); $('#q-reset').addEventListener('click', ()=>{ if(confirm('Reset question bank?')){ bank=[]; storage.set('erp_questionBank', bank); render(); } });
  render();
})();