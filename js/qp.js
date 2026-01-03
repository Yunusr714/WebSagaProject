(function(){
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));
  const storage = { get(k,f=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? f }catch{return f} }, set(k,v){localStorage.setItem(k,JSON.stringify(v))} };

  const programs = storage.get('erp_programs', []);
  const regs = storage.get('erp_regulations', []);
  const courseQuestions = storage.get('erp_courseQuestions', []);
  const questionBank = storage.get('erp_questionBank', []);
  const savedPapersKey = 'erp_savedPapers';

  function populatePrograms(){ const sel = $('#gq-program'); sel.innerHTML = '<option value="">Select Program</option>'; programs.forEach(p=>{ const o=document.createElement('option'); o.value=p.id; o.textContent=`${p.code} — ${p.name}`; sel.appendChild(o); }); }
  function populateBranches(pid){ const sel = $('#gq-branch'); sel.innerHTML = '<option value="">Select Branch</option>'; const p = programs.find(x=>x.id===pid); if(!p) return; (p.branches||[]).forEach(b=>{ const o=document.createElement('option'); o.value=b.id; o.textContent=`${b.code} — ${b.name}`; sel.appendChild(o); }); }
  function populateCourses(){ const sel = $('#gq-course'); sel.innerHTML = '<option value="">Select Course</option>'; const cs = storage.get('erp_courses', []); cs.forEach(c=>{ const o=document.createElement('option'); o.value=c.id; o.textContent=`${c.code} — ${c.name}`; sel.appendChild(o); }); }

  function renderBank(pool){ const wrap = $('#gq-bank'); wrap.innerHTML = ''; if(!pool.length) { wrap.innerHTML = '<div class="qp-empty"><h4 style="margin:0;">No Questions</h4><p style="color:hsl(var(--muted-foreground));">Add questions from your faculty page.</p></div>'; return; } pool.forEach(q=>{ const el = document.createElement('div'); el.className='qp-card'; el.innerHTML = `<div style="display:flex;gap:0.5rem;align-items:flex-start;"><div style="flex:1;"><div style="display:flex;gap:0.35rem;align-items:center;margin-bottom:0.35rem;"><span class="tag primary">${q.co}</span><span class="tag success">${q.bloomLevel}</span><span class="tag warning">${q.difficulty}</span></div><p style="margin:0;">${q.text}</p></div></div>`; wrap.appendChild(el); }); }

  function generateRandom(cnt=4){ const pool = courseQuestions.length ? courseQuestions : questionBank; const shuffled = [...pool].sort(()=>Math.random()-0.5).slice(0,cnt); renderPaper(shuffled); $('#gq-save').disabled = shuffled.length === 0; }

  function renderPaper(questions){ const wrap = $('#gq-paper'); const total = questions.reduce((s,q)=>s+q.marks,0); wrap.innerHTML = `<div class="card-header"><div><h3>Question Paper</h3><p style="color:hsl(var(--muted-foreground));font-size:0.95rem;">${questions.length} questions • Total: ${total} marks</p></div><div style="display:flex;gap:0.5rem;align-items:center;"><button class="btn btn-outline btn-sm" id="gq-preview" ${questions.length?'':'disabled'}><i data-lucide="eye"></i>Preview</button><button class="btn btn-primary btn-sm" id="gq-save-inline" ${questions.length?'':'disabled'}><i data-lucide="download"></i>Save</button></div></div>`; if(!questions.length){ wrap.innerHTML += `<div class="qp-empty"><div class="icon"><i data-lucide="file-text"></i></div><h4 style="margin:0 0 0.35rem;">No questions selected</h4><p style="color:hsl(var(--muted-foreground));">Generate a paper or add questions in the faculty page.</p></div>`; } else { wrap.innerHTML += `<div class="space-y">${questions.map((q,idx)=>`<div class="qp-card"><div style="display:flex;gap:0.45rem;align-items:flex-start;"><strong>${idx+1}.</strong><div><p style="margin:0;">${q.text}</p><p style="margin:0.2rem 0 0;color:hsl(var(--muted-foreground));">[${q.marks} Marks]</p></div></div></div>`).join('')}</div>`; }
    // render icons for this standalone page
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons({ attrs: { 'stroke-width': 2, width: 20, height: 20 }, nameAttr: 'data-lucide' }, wrap); } catch { window.lucide.createIcons(); }
    }
    state.currentGenerated = questions; }

  function savePaper(){ const questions = window.state?.currentGenerated || []; if(!questions.length) return; const meta = { id: String(Date.now()), createdAt: new Date().toISOString(), program: $('#gq-program')?.selectedOptions[0]?.textContent||'', branch: $('#gq-branch')?.selectedOptions[0]?.textContent||'', course: $('#gq-course')?.selectedOptions[0]?.textContent||'', totalMarks: questions.reduce((s,q)=>s+q.marks,0), questions: questions.map(q=>({ id:q.id, text:q.text, marks:q.marks })) }; const saved = storage.get(savedPapersKey, []); saved.push(meta); storage.set(savedPapersKey, saved); alert('Paper saved'); $('#gq-save').disabled = true; }

  // wire
  $('#gq-program').addEventListener('change', (e)=> populateBranches(e.target.value));
  $('#gq-generate').addEventListener('click', ()=> generateRandom(4));
  $('#gq-save').addEventListener('click', savePaper);
  document.body.addEventListener('click', (e)=>{ const b = e.target.closest('#gq-save-inline'); if(b) savePaper(); });
  $('#gq-reset').addEventListener('click', ()=>{ if(confirm('Reset generator selections?')){ $('#gq-program').value=''; $('#gq-branch').value=''; $('#gq-course').value=''; renderPaper([]); } });

  // prefill course if provided in URL
  const params = new URLSearchParams(location.search);
  const preCourseId = params.get('courseId');

  populatePrograms(); populateCourses(); if(preCourseId){ const csel = $('#gq-course'); const idx = Array.from(csel.options).findIndex(o=>o.value===preCourseId); if(idx>=0) csel.selectedIndex = idx; }
  renderBank(courseQuestions.length ? courseQuestions : questionBank);

  // expose simple global state for reuse (preview)
  window.state = window.state || {};
  window.state.currentGenerated = [];
})();