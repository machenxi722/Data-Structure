/*
 * 选择题练习：固定题号连接题库、练习记录和错题导出。
 * 一批题只在交卷时写入一次历史；刷新可恢复草稿或结果，归档不删除历史。
 * 可在本地离线使用，也可直接静态托管。题面HTML来自已清理的题库，用户输入只作文本显示。
 */
(() => {
  'use strict';
  const bank = window.QUESTION_BANK;
  const main = document.getElementById('main');
  if (!bank) {
    main.textContent = location.protocol === 'file:' ? '请保留完整的“选择题专项”文件夹并打开 index.html。' : '题库未载入，请检查网络后刷新。';
    return;
  }
  const offline = location.protocol === 'file:';
  const compact = window.matchMedia('(max-width:780px), (max-height:500px) and (pointer:coarse)');
  const documentHref = path => offline ? path : new URL(path, 'https://github.com/machenxi722/Data-Structure/blob/main/选择题专项/').href;
  for (const link of document.querySelectorAll('.sidebar-bottom a')) {
    link.href = documentHref(link.getAttribute('href'));
  }
  const KEY = 'data-structure-choice-progress-v1';
  const BANK_ID = 'whu-practice-398-v1';
  const questions = bank.questions;
  const byId = new Map(questions.map(q => [q.id, q]));
  const chapterById = new Map(bank.chapters.map(c => [c.id, c]));
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const now = () => new Date().toISOString();
  const stamp = () => new Date().toISOString().replace(/[:.]/g, '-');
  const niceDate = value => value ? new Date(value).toLocaleString('zh-CN', {hour12:false}) : '尚未练习';
  const chapterName = id => chapterById.get(id)?.title || '全部章节';
  const fresh = () => ({schema:1, bankId:BANK_ID, records:{}, session:null});
  let state = fresh();
  let storageLock = '';
  let lastStored = null;
  let toastTimer;
  let mediaPromise;
  let settings = {source:'all', chapter:'all', pool:'pending', size:'10', order:'random'};
  let libraryFilter = {chapter:'all', search:'', limit:30};

  // Import only known fields. Neither saved records nor imported backups can supply executable HTML.
  function readState(data) {
    if (!data || data.schema !== 1 || data.bankId !== BANK_ID || !data.records || typeof data.records !== 'object' || Array.isArray(data.records)) throw new Error('不是本题库支持的进度格式。');
    const clean = fresh();
    const validDate = x => typeof x === 'string' && x.length < 60 && Number.isFinite(Date.parse(x));
    const validAnswer = (a,q) => Array.isArray(a) && a.length === q.answers.length && a.every(x => x === '' || q.options.includes(x));
    for (const [id,r] of Object.entries(data.records)) {
      const q = byId.get(id);
      if (!q || !r || !Array.isArray(r.history) || r.history.length > 10000 || typeof r.archived !== 'boolean' || typeof r.note !== 'string' || r.note.length > 10000) throw new Error('记录字段不完整或题号不匹配：' + id);
      const history = r.history.map(h => {
        if (!h || !validDate(h.at) || !validAnswer(h.answer,q)) throw new Error('作答历史格式不正确：' + id);
        return {at:h.at, answer:[...h.answer], correct:q.answers.every((a,i) => a === h.answer[i])};
      });
      clean.records[id] = {history, note:r.note, archived:r.archived && Boolean(history.at(-1)?.correct)};
    }
    if (data.session) {
      const s = data.session;
      if (!Array.isArray(s.ids) || !s.ids.length || s.ids.length > questions.length || new Set(s.ids).size !== s.ids.length || s.ids.some(id => !byId.has(id)) || !s.answers || typeof s.answers !== 'object' || !Number.isInteger(s.index) || s.index < 0 || s.index >= s.ids.length || typeof s.submitted !== 'boolean' || !validDate(s.createdAt)) throw new Error('练习批次格式不正确。');
      const answers = {};
      for (const id of s.ids) {
        if (!validAnswer(s.answers[id],byId.get(id))) throw new Error('练习草稿答案不完整：' + id);
        answers[id] = [...s.answers[id]];
      }
      if (s.submitted && !validDate(s.submittedAt)) throw new Error('交卷时间缺失。');
      clean.session = {ids:[...s.ids], answers, index:s.index, submitted:s.submitted, createdAt:s.createdAt, submittedAt:s.submitted ? s.submittedAt : null};
    }
    return clean;
  }
  try {
    lastStored = localStorage.getItem(KEY);
    if (lastStored) state = readState(JSON.parse(lastStored));
  } catch (error) {
    storageLock = '无法读取本机进度，已进入临时模式，旧记录未覆盖。可先导出当前进度，再导入备份恢复。原因：' + error.message;
  }
  function storageStatus() {
    $('storage-warning').hidden = !storageLock;
    $('storage-warning').textContent = storageLock;
    if (storageLock) $('save-status').textContent = '临时模式 · 请及时导出备份';
  }
  function save() {
    if (storageLock) return false;
    try {
      // Detect another tab's update even when its storage event has not arrived yet.
      if (localStorage.getItem(KEY) !== lastStored) {
        storageLock = '另一个窗口更新了练习记录。当前窗口已停止覆盖本机记录；请先导出本窗口备份，再刷新以读取另一窗口的进度。';
        storageStatus();
        return false;
      }
      const text = JSON.stringify(state);
      localStorage.setItem(KEY,text);
      lastStored = text;
      $('save-status').textContent = '已保存到当前浏览器';
      return true;
    } catch (error) {
      storageLock = '浏览器未能保存进度（可能禁用了本地存储或空间不足）。本次可继续练习，请在离开前到“导出与备份”保存完整进度。';
      storageStatus();
      return false;
    }
  }
  window.addEventListener('storage', event => {
    if ((event.key === KEY || event.key === null) && event.newValue !== lastStored) {
      storageLock = '另一个窗口更改了本机进度。当前进度仍在内存中，请先导出备份，再刷新页面；本窗口不会覆盖另一窗口的数据。';
      storageStatus();
    }
  });
  function record(id) { return state.records[id] || {history:[], archived:false, note:''}; }
  function editableRecord(id) { return state.records[id] ||= {history:[], archived:false, note:''}; }
  function historyStats(id) {
    const r = record(id), wrong = r.history.filter(h => !h.correct).length;
    return {attempts:r.history.length, wrong, correct:r.history.length-wrong, last:r.history.at(-1)};
  }
  const isWrong = q => !record(q.id).archived && historyStats(q.id).wrong > 0;
  const answered = (s,id) => s.answers[id].every(Boolean);
  const isCorrect = (s,id) => byId.get(id).answers.every((a,i) => s.answers[id][i] === a);
  function notify(message) {
    clearTimeout(toastTimer);
    $('toast').textContent = message;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; },4000);
  }
  function nav() {
    const view = location.hash.slice(1) || 'practice';
    document.querySelectorAll('[data-view]').forEach(a => {
      if (a.dataset.view === (view === 'session' ? 'practice' : view)) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    $('wrong-nav-count').textContent = questions.filter(isWrong).length;
    $('archive-nav-count').textContent = questions.filter(q => record(q.id).archived).length;
  }
  function go(view) {
    if (location.hash === '#' + view) render();
    else location.hash = view;
    window.scrollTo({top:0});
  }
  function chapterOptions(value='all') {
    return `<option value="all" ${value==='all'?'selected':''}>全部章节</option>` + bank.chapters.map(c => `<option value="${c.id}" ${String(c.id)===String(value)?'selected':''}>第${c.id}章 ${esc(c.title)}</option>`).join('');
  }
  const button = (action,text,cls='',extra='') => `<button type="button" class="btn ${cls}" data-action="${action}" ${extra}>${text}</button>`;
  const empty = (title,detail) => `<div class="empty"><h2>${title}</h2><p>${detail}</p>${button('practice','去分章练习','primary')}</div>`;
  function sourceQuestions() {
    const assignment = bank.assignments?.find(a => a.id === settings.source);
    return assignment ? assignment.questionIds.map(id => byId.get(id)) : questions;
  }
  const assignmentLabel = q => (q.assignments || []).map(a => `${a.title} · 第${a.number}题`).join('；');
  function practicePool() {
    return sourceQuestions().filter(q => !record(q.id).archived && (settings.chapter === 'all' || q.chapter === Number(settings.chapter)) && (settings.pool !== 'new' || !record(q.id).history.length) && (settings.pool !== 'wrong' || isWrong(q)));
  }
  function renderPractice() {
    const archived = questions.filter(q => record(q.id).archived).length;
    const wrong = questions.filter(isWrong).length;
    const s = state.session;
    const resume = s ? `<div class="resume"><p><strong>${s.submitted?'上次练习结果已保存':'未完成的练习'}</strong>${s.ids.length}道题 · ${s.submitted ? niceDate(s.submittedAt) : `已答 ${s.ids.filter(id => answered(s,id)).length} 道`}</p>${button('resume',s.submitted?'查看上次结果':'继续练习','primary')}</div>` : '';
    main.innerHTML = `<div class="practice-screen"><div class="page-heading"><h1>分章练习</h1></div>${resume}
      <div class="stats"><div class="stat"><strong>${questions.length}</strong><span>选择题总数</span></div><div class="stat"><strong>${questions.length-archived}</strong><span>待练习</span></div><div class="stat red"><strong>${wrong}</strong><span>错题待复习</span></div><div class="stat positive"><strong>${archived}</strong><span>已归档</span></div></div>
      <div class="chapters"><div class="section-head"><h2>章节</h2><span>已归档题不再抽取</span></div>
      <div class="chapter-grid">${bank.chapters.map(c => {
        const group = sourceQuestions().filter(q => q.chapter===c.id), done = group.filter(q => record(q.id).archived).length;
        return `<button type="button" class="chapter-card ${String(c.id)===settings.chapter?'selected':''}" data-chapter="${c.id}" aria-pressed="${String(c.id)===settings.chapter}"><span class="chapter-top"><span>第${c.id}章</span><span>${group.length}题</span></span><strong>${esc(c.title)}</strong><div class="meter"><span style="width:${group.length?done/group.length*100:0}%"></span></div><span class="chapter-bottom"><span>待练 ${group.length-done}</span><span>已归档 ${done}</span></span></button>`;
      }).join('')}</div></div>
      <section class="panel setup" id="setup"><h2>练习设置</h2><div class="fields">
      <label class="field">题目来源<select id="setup-source" data-setting="source"><option value="all" ${settings.source==='all'?'selected':''}>全部题库</option>${(bank.assignments || []).map(a=>`<option value="${esc(a.id)}" ${settings.source===a.id?'selected':''}>${esc(a.title)}（${a.questionIds.length}题）</option>`).join('')}</select></label>
      <label class="field">练习章节<select id="setup-chapter" data-setting="chapter">${chapterOptions(settings.chapter)}</select></label>
      <label class="field">题目范围<select data-setting="pool" id="setup-pool"><option value="pending" ${settings.pool==='pending'?'selected':''}>全部未归档</option><option value="new" ${settings.pool==='new'?'selected':''}>仅未做过</option><option value="wrong" ${settings.pool==='wrong'?'selected':''}>仅错题</option></select></label>
      <label class="field">每批题量<select data-setting="size" id="setup-size">${['5','10','20','30','50','all'].map(x=>`<option value="${x}" ${settings.size===x?'selected':''}>${x==='all'?'本范围全部':x+'题'}</option>`).join('')}</select></label>
      <label class="field">出题顺序<select data-setting="order" id="setup-order"><option value="random" ${settings.order==='random'?'selected':''}>随机抽题</option><option value="source" ${settings.order==='source'?'selected':''}>原题顺序</option></select></label></div>
      <div class="setup-bottom"><p class="hint">当前可练 <strong>${practicePool().length}</strong> 题</p>${button('start','开始练习','primary',practicePool().length?'':'disabled')}</div></section></div>
      `;
  }
  function startBatch(ids) {
    if (!ids.length) { notify('当前范围没有可练习的题目。'); return; }
    if (state.session && !state.session.submitted && !confirm('已有一批未交卷练习。开始新批次会替换这批草稿，已交卷的历史不会受影响。继续吗？')) return;
    state.session = {ids, answers:Object.fromEntries(ids.map(id => [id,byId.get(id).answers.map(()=> '')])), index:0, submitted:false, createdAt:now(), submittedAt:null};
    save(); go('session');
  }
  function startFromSettings() {
    const pool = practicePool();
    if (settings.order === 'random') {
      for (let i=pool.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    }
    startBatch(pool.slice(0,settings.size==='all'?pool.length:Number(settings.size)).map(q=>q.id));
  }
  function renderSession() {
    const s = state.session;
    if (!s) { main.innerHTML=empty('还没有练习批次','先选好章节和题量，就可以开始。'); return; }
    if (s.submitted) { renderResults(); return; }
    const id=s.ids[s.index], q=byId.get(id), count=s.ids.filter(id=>answered(s,id)).length;
    const last = s.index === s.ids.length - 1;
    main.innerHTML=`<div class="batch-top"><h1>第 ${s.index+1} 题 <small>/ ${s.ids.length}</small></h1>${button('practice','暂存并返回','small')}</div><div class="batch-layout">
      <article class="panel question-panel"><div class="q-meta"><span class="pill positive">${q.id}</span><span>第${q.chapter}章 ${esc(chapterName(q.chapter))}</span><span class="push">${q.answers.length===1?'单选题':q.answers.length+'空 · 每空单选'}</span>${q.reviewNote?'<span class="pill amber">有校注</span>':''}</div>
      ${q.assignments?.length?`<p class="source-note">${esc(assignmentLabel(q))}</p>`:''}<div class="question-body">${q.bodyHtml}</div><div class="answer-area">
        <div class="answer-heading">选择答案${button('clear-answer','清除选择','link small')}</div>
        ${q.answers.map((_,i)=>`<fieldset><legend class="${q.answers.length===1?'sr-only':''}">${q.answers.length>1?'第'+(i+1)+'空':'选择答案'}</legend><div class="options">${q.options.map(a=>`<label class="option"><input type="radio" name="answer-${i}" value="${a}" data-answer-index="${i}" ${s.answers[id][i]===a?'checked':''}><span>${a}</span></label>`).join('')}</div></fieldset>`).join('')}</div>
      <div class="batch-controls">
        ${button('prev','上一题','',s.index===0?'disabled':'')}
        ${button('show-map',`<span>答题卡</span><small id="map-count">已答 ${count}/${s.ids.length}</small>`,'map-trigger','aria-haspopup="dialog"')}
        ${last?button('submit','交卷','primary'):button('next','下一题','primary')}
      </div></article>
      <aside class="panel answer-map" id="answer-map"><div class="map-heading"><h2>答题卡</h2>${button('hide-map','关闭','small')}</div><p class="hint" id="batch-count">已答 ${count} / ${s.ids.length}</p><div class="number-grid">${s.ids.map((key,i)=>`<button type="button" class="${i===s.index?'current ':''}${answered(s,key)?'answered':''}" data-jump="${i}" aria-label="第${i+1}题，${answered(s,key)?'已答':'未答'}" ${i===s.index?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><div class="progress-line"><span id="batch-progress" style="width:${count/s.ids.length*100}%"></span></div>${button('submit','交卷并判题','primary submit-btn')}<p class="hint" style="margin-top:14px">多空题全部答对才计正确。</p></aside></div>
      <dialog id="map-dialog" aria-label="答题卡"></dialog>`;
  }
  // 手机弹窗与桌面侧栏共用答题卡，选题和交卷沿用同一套事件处理。
  function showMap() {
    const dialog = $('map-dialog'), map = $('answer-map');
    if (!dialog || !map || dialog.open) return;
    dialog.append(map);
    dialog.addEventListener('close', () => {
      if (dialog.isConnected) main.querySelector('.batch-layout').append(map);
    }, {once:true});
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
    dialog.showModal();
    map.querySelector('.current')?.scrollIntoView({block:'nearest'});
  }
  function goToQuestion(index) {
    const s = state.session;
    if (!s || s.submitted || index < 0 || index >= s.ids.length) return;
    s.index = index;
    save();
    renderSession();
    main.focus({preventScroll:true});
    window.scrollTo({top:0});
  }
  function updateAnswer(index,value) {
    const s=state.session;
    if (!s || s.submitted) return;
    s.answers[s.ids[s.index]][index]=value;
    save();
    const count=s.ids.filter(id=>answered(s,id)).length;
    $('batch-count').textContent=`已答 ${count} / ${s.ids.length}`;
    $('map-count').textContent=`已答 ${count}/${s.ids.length}`;
    $('batch-progress').style.width=count/s.ids.length*100+'%';
    const item=main.querySelector(`[data-jump="${s.index}"]`);
    item.classList.toggle('answered',answered(s,s.ids[s.index]));
    item.setAttribute('aria-label',`第${s.index+1}题，${answered(s,s.ids[s.index])?'已答':'未答'}`);
  }
  function submitBatch() {
    const s=state.session;
    if (!s || s.submitted) return;
    const missing=s.ids.filter(id=>!answered(s,id));
    if (missing.length && !confirm(`还有 ${missing.length} 道题未答完。现在交卷会按答错计入错题本，仍要交卷吗？`)) return;
    const at=now();
    for (const id of s.ids) {
      const r=editableRecord(id), correct=isCorrect(s,id);
      r.history.push({at,answer:[...s.answers[id]],correct});
      if (!correct) r.archived=false;
    }
    s.submitted=true; s.submittedAt=at;
    save();render();window.scrollTo({top:0});
  }
  function answerText(a) { return a?.length ? a.map(x=>x||'未答').join(' / ') : '未作答'; }
  function knowledgeHtml(q) {
    const points=q.knowledgePoints.map(id=>({id,...bank.knowledgePoints[id]})).filter(x=>x.title);
    return `<details class="knowledge"><summary>知识点 · ${q.tags.map(esc).join('、')}</summary>${points.length?'<ul>'+points.map(p=>`<li><a href="${esc(documentHref(p.path))}" target="_blank" rel="noopener">${p.id}</a> · ${esc(p.title)}<br><span class="muted">课件：${esc(p.source)}</span></li>`).join('')+'</ul>':'<p>此题为扩展主题，暂不绑定现有考点编号。</p>'}</details>`;
  }
  function reviewCard(q,{open=false,answer=null,correct=null}={}) {
    const r=record(q.id), h=historyStats(q.id), last=h.last;
    answer=answer || last?.answer;
    correct=correct ?? last?.correct;
    const status=r.archived?'已归档':correct===true?'答对':correct===false?'答错':'尚未作答';
    const excerpt=q.text.replace(/\s+/g,' ').slice(0,86);
    return `<details class="review-card" ${open?'open':''} id="review-${q.id}"><summary><span class="pill ${correct?'positive':'red'}">${status}</span><span class="small muted">${q.id}</span><span class="excerpt">${esc(excerpt)}</span>${q.reviewNote?'<span class="pill amber">有校注</span>':''}</summary><div class="review-content">
      <div class="q-meta"><span>第${q.chapter}章 ${esc(chapterName(q.chapter))}</span><span>练习${h.attempts}次</span><span>累计答错${h.wrong}次</span></div>
      ${q.assignments?.length?`<p class="source-note">${esc(assignmentLabel(q))}</p>`:''}<div class="question-body">${q.bodyHtml}</div>
      <div class="answer-summary ${correct===false?'wrong':''}"><span>你的答案：<strong>${esc(answerText(answer))}</strong></span><span>${q.sourceAnswers.join('/')!==q.answers.join('/')?'判题答案（校注）':q.reviewNote?'原题标注答案':'正确答案'}：<strong>${q.answers.join(' / ')}</strong></span>${q.sourceAnswers.join('/')!==q.answers.join('/')?`<span>原题答案：${q.sourceAnswers.join(' / ')}</span>`:''}</div>
      ${q.reviewNote?`<div class="review-note"><strong>整理校注：</strong>${esc(q.reviewNote)}</div>`:''}
      <div class="explanation"><h3>${esc(q.explanationSource)}</h3>${q.explanationHtml}</div>${knowledgeHtml(q)}
      <label class="field note-field">我的错因 / 复习笔记<textarea data-note="${q.id}" maxlength="10000" placeholder="例如：把队尾指针当作下一个空位，忘记检查题目约定。">${esc(r.note)}</textarea></label>
      <div class="review-bottom"><span class="source-note">最近练习：${niceDate(last?.at)}</span><div class="actions">${r.archived?button('restore','恢复练习','small',`data-id="${q.id}"`):last?.correct?button('archive-one','归档','small primary',`data-id="${q.id}"`):'<span class="small muted">下次答对后可归档</span>'}</div></div></div></details>`;
  }
  function renderResults() {
    const s=state.session, correct=s.ids.filter(id=>isCorrect(s,id)).length;
    main.innerHTML=`<div class="page-heading"><div><h1>练习结果</h1><p>错题已收录，答对后可归档。</p></div>${button('practice','继续练习','primary')}</div>
      <div class="stats"><div class="stat"><strong>${s.ids.length}</strong><span>本批题数</span></div><div class="stat positive"><strong>${correct}</strong><span>答对</span></div><div class="stat red"><strong>${s.ids.length-correct}</strong><span>答错 / 未答</span></div><div class="stat"><strong>${Math.round(correct/s.ids.length*100)}%</strong><span>本批正确率</span></div></div>
      <div class="section-head"><h2>答案与解析</h2><div class="actions">${button('archive-correct','归档本批答对的题','small',correct?'':'disabled')}${button('retry-wrong','重练本批错题','small',correct===s.ids.length?'disabled':'')}${button('wrong','打开错题本','small')}</div></div>
      <p class="hint" style="margin-bottom:20px">有校注的题请结合说明复习；已明确校正的答案单独标注，原题答案同时保留。归档不会删除作答历史。</p>
      ${s.ids.map(id=>reviewCard(byId.get(id),{open:!isCorrect(s,id),answer:s.answers[id],correct:isCorrect(s,id)})).join('')}`;
  }
  function libraryQuestions(archive=false) {
    const needle=libraryFilter.search.trim().toLowerCase();
    return questions.filter(q => (archive?record(q.id).archived:isWrong(q)) && (libraryFilter.chapter==='all'||q.chapter===Number(libraryFilter.chapter)) && (!needle || [q.id,q.text,assignmentLabel(q),...q.tags,...q.knowledgePoints,record(q.id).note].join(' ').toLowerCase().includes(needle)));
  }
  function renderLibrary(archive=false) {
    const list=libraryQuestions(archive);
    main.innerHTML=`<div class="page-heading"><div><h1>${archive?'已归档':'错题本'}</h1><p>${archive?'归档题不再抽取，可恢复练习。':'答错且未归档的题目；复练答对后可归档。'}</p></div><div class="actions">${archive?'':button('practice-library','练习当前错题','primary',list.length?'':'disabled')}</div></div>
      <div class="filters"><label class="field">章节<select id="library-chapter">${chapterOptions(libraryFilter.chapter)}</select></label><label class="field search-field">查找题目<input type="search" id="library-search" placeholder="题号、题面、知识点或自己的笔记" value="${esc(libraryFilter.search)}"></label></div>
      <div id="library-results">${libraryResults(archive,list)}</div>`;
  }
  function libraryResults(archive,list) {
    return `<div class="section-head"><h2>筛选结果 · ${list.length}题</h2>${archive?'':`<div class="actions">${button('export-library-json','导出 JSON','small',list.length?'':'disabled')}${button('export-library-html','导出含图网页','small',list.length?'':'disabled')}</div>`}</div>
      ${list.length?list.slice(0,libraryFilter.limit).map(q=>reviewCard(q)).join(''):empty(archive?'这里暂时没有归档题':'当前没有匹配的错题',archive?'在判题结果中将已掌握的题归档，就会出现在这里。':'可以继续分章练习，或调整章节与搜索条件。')}
      ${list.length>libraryFilter.limit?button('more',`再显示30题（还剩${list.length-libraryFilter.limit}题）`):''}`;
  }
  function renderSupplementary() {
    main.innerHTML=`<div class="page-heading"><div><h1>补充题</h1><p>5道简答题和4道编程题单独保留，不参与选择题判分。</p></div></div>${bank.supplementary.map(q=>`<article class="panel"><div class="q-meta"><span class="pill">${q.kind==='short'?'简答题':'编程题'}</span><span>${q.id}</span><span>第${q.chapter}章 ${esc(chapterName(q.chapter))}</span></div><div class="question-body">${q.bodyHtml}</div>${q.kind==='short'?`<details class="knowledge"><summary>查看原题参考答案</summary><div class="explanation">${q.explanationHtml}</div></details>`:`<p class="review-note">${esc(q.note)}</p>`}</article>`).join('')}`;
  }
  function renderData() {
    main.innerHTML=`<div class="page-heading"><div><h1>导出与备份</h1><p>导出错题，或备份与恢复练习进度。</p></div></div>
      <div class="export-grid"><section class="panel"><h2>导出错题题库</h2><p class="muted">包含题面与图片、原答案、解析、知识点、全部作答历史和你的笔记。</p><div class="fields"><label class="field">章节<select id="export-chapter">${chapterOptions()}</select></label><label class="field">错题范围<select id="export-scope"><option value="active">当前错题（未归档）</option><option value="ever">所有曾错题（含已归档）</option></select></label></div><div class="actions" style="margin-top:20px">${button('export-json','导出 JSON','primary')}${button('export-html','导出含图网页')}</div><p class="hint" style="margin-top:15px">JSON适合后续分析；网页包含图片，可离线阅读或打印。导出的是所选范围全部题目。</p></section>
      <section class="panel"><h2>完整进度备份</h2><p class="muted">保存所有作答历史、归档状态、笔记和当前练习草稿。题库本身随项目文件保存。</p><div class="actions">${button('backup','导出完整备份','primary')}<label class="btn file-button">导入备份<input type="file" id="import-backup" accept=".json,application/json" aria-label="选择完整进度备份 JSON 文件"></label></div><p class="hint" style="margin-top:15px">导入会替换当前进度，确认后会先下载当前进度的备份。错题题库导出文件不能当作完整备份导入。</p></section></div>
      <div class="data-note">将错题JSON附在聊天中，即可按知识点分析错因；图题可另附含图网页。</div>
      <section class="panel" style="margin-top:22px"><h2>关于本机记录</h2><p class="muted">记录仅保存在当前浏览器。更换手机或浏览器前，请先导出完整备份，再到新设备导入。清理浏览器数据会丢失进度。</p><p class="source-note">题库版本 ${esc(bank.version)} · ${questions.length}道选择题 + ${bank.supplementary.length}道补充题 · ${(bank.assignments || []).length}份作业题组</p>${button('reset','清空本机练习进度','danger small')}</section>`;
  }
  function render() {
    document.body.classList.toggle('solving', location.hash === '#session' && !!state.session && !state.session.submitted);
    nav(); storageStatus();
    switch(location.hash.slice(1)) {
      case 'session':renderSession();break;
      case 'wrong':renderLibrary();break;
      case 'archive':renderLibrary(true);break;
      case 'supplementary':renderSupplementary();break;
      case 'data':renderData();break;
      default:renderPractice();
    }
  }
  function download(name,content,type='application/json;charset=utf-8') {
    const url=URL.createObjectURL(new Blob([content],{type}));
    const a=document.createElement('a'); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function backup() {
    download(`选择题完整备份-${stamp()}.json`,JSON.stringify({format:'ds-choice-backup',version:1,bankVersion:bank.version,exportedAt:now(),state},null,2));
  }
  function ensureMedia() {
    if (window.QUESTION_MEDIA) return Promise.resolve(window.QUESTION_MEDIA);
    if (!mediaPromise) mediaPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src='data/media.js';
      script.onload=()=>{ if(window.QUESTION_MEDIA) resolve(window.QUESTION_MEDIA); else {mediaPromise=null;reject(new Error('图片数据文件未能载入。'));} };
      script.onerror=()=>{mediaPromise=null;script.remove();reject(new Error('找不到本地图片数据 data/media.js，请保留完整文件夹。'));};
      document.head.append(script);
    });
    return mediaPromise;
  }
  // 在线导出只读取本次错题用到的图。双击本地 HTML 时沿用离线图片包。
  async function exportMedia(list) {
    const paths = new Set();
    for (const q of list) {
      for (const match of (q.bodyHtml+q.explanationHtml).matchAll(/src="(assets\/[^"]+)"/g)) paths.add(match[1]);
    }
    const media = offline && paths.size ? await ensureMedia() : null;
    const needed = {};
    for (const path of paths) {
      if (media) {
        if (!media[path]) throw new Error('缺少配图：'+path);
        needed[path] = media[path];
      } else {
        const response = await fetch(path);
        if (!response.ok) throw new Error('配图未载入，请联网重试。');
        const blob = await response.blob();
        needed[path] = await new Promise((resolve,reject)=>{
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('配图读取失败。'));
          reader.readAsDataURL(blob);
        });
      }
    }
    return needed;
  }
  function exportQuestions() {
    const chapter=$('export-chapter')?.value || 'all', scope=$('export-scope')?.value || 'active';
    return questions.filter(q=>historyStats(q.id).wrong>0 && (scope==='ever'||!record(q.id).archived) && (chapter==='all'||q.chapter===Number(chapter)));
  }
  async function exportWrong(list,type) {
    if (!list.length) {notify('此范围暂无错题可导出。');return;}
    notify('正在整理题面、解析和配图…');
    try {
      const needed=await exportMedia(list);
      const rows=list.map(q=>{
        const r=record(q.id),h=historyStats(q.id);
        return {...q,chapterTitle:chapterName(q.chapter),knowledgeDetails:q.knowledgePoints.map(id=>({id,...bank.knowledgePoints[id]})),practice:{attempts:h.attempts,wrongCount:h.wrong,correctCount:h.correct,archived:r.archived,note:r.note,lastAnswer:h.last?.answer,history:r.history}};
      });
      if(type==='json') {
        download(`选择题错题库-${list.length}题-${stamp()}.json`,JSON.stringify({format:'ds-choice-wrong-bank',version:1,bankVersion:bank.version,exportedAt:now(),source:bank.source,questionCount:rows.length,instructions:'请结合校注辨别原题问题，按knowledgePoints及作答历史分析知识盲点。media为题面图片的离线数据，不是进度备份。',questions:rows,media:needed},null,2));
      } else {
        const inline=s=>s.replace(/src="(assets\/[^"]+)"/g,(_,path)=>`src="${needed[path]}"`);
        const content=rows.map(q=>`<article><h2>${q.id} · ${esc(q.chapterTitle)}</h2>${q.assignments?.length?`<p>${esc(assignmentLabel(q))}</p>`:''}<div>${inline(q.bodyHtml)}</div><p><b>最近作答：</b>${esc(answerText(q.practice.lastAnswer))}　<b>判题答案：</b>${q.answers.join(' / ')}　<b>原题答案：</b>${q.sourceAnswers.join(' / ')}　累计答错${q.practice.wrongCount}次</p>${q.reviewNote?'<aside><b>整理校注：</b>'+esc(q.reviewNote)+'</aside>':''}<h3>${esc(q.explanationSource)}</h3>${inline(q.explanationHtml)}<h3>知识点</h3><p>${q.tags.map(esc).join('、')}</p><ul>${q.knowledgeDetails.map(p=>`<li>${p.id} · ${esc(p.title)}（课件 ${esc(p.source)}）</li>`).join('')}</ul><h3>我的笔记</h3><p class="note">${esc(q.practice.note)||'尚未填写'}</p><details><summary>全部作答历史</summary><ul>${q.practice.history.map(h=>`<li>${niceDate(h.at)} · ${esc(answerText(h.answer))} · ${h.correct?'对':'错'}</li>`).join('')}</ul></details></article>`).join('');
        download(`选择题错题库-${list.length}题-${stamp()}.html`,`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>数据结构错题库</title><style>body{max-width:900px;margin:40px auto;padding:0 24px;color:#30263f;font:17px/1.8 system-ui,sans-serif}article{border-top:1px solid #ded5ea;padding:25px 0;break-inside:avoid}img{max-width:100%;max-height:600px;object-fit:contain;background:white}table{border-collapse:collapse;max-width:100%;display:block;overflow:auto}td,th{border:1px solid #ded5ea;padding:6px 10px}pre,.note{white-space:pre-wrap;overflow-wrap:anywhere}aside{background:#fff4c9;padding:14px}p{margin:8px 0}h3{color:#6942a0;font-size:1em}math{font-size:1em}@media print{body{margin:0}details{display:block}}</style><body><h1>数据结构 · 错题复习</h1><p>共${rows.length}题 · 导出于${niceDate(now())}<br>原题答案与判题答案分别保留，疑问题请结合校注。此文件已包含配图，可离线阅读。</p>${content}</body></html>`,'text/html;charset=utf-8');
      }
      notify(`已生成${list.length}道错题的${type==='json'?'JSON':'含图网页'}，请查看浏览器下载。`);
    } catch(error) {notify('导出未完成：'+error.message);}
  }
  async function importBackup(file) {
    if(!file) return;
    try {
      if(file.size>30*1024*1024) throw new Error('文件过大，请选择由本系统导出的完整进度备份。');
      const parsed=JSON.parse(await file.text());
      if(parsed.format!=='ds-choice-backup'||parsed.version!==1) throw new Error('请选择“完整备份”文件，错题题库文件不能直接导入。');
      const next=readState(parsed.state);
      if(!confirm(`将导入 ${Object.keys(next.records).length} 道题的练习记录并替换当前进度。继续后先下载当前备份，再执行替换。是否继续？`)) return;
      backup();
      // Explicit import is the user's resolution for a corrupt or concurrently changed local record.
      try {lastStored=localStorage.getItem(KEY);storageLock='';} catch {storageLock='';}
      state=next;const persisted=save();render();
      notify(persisted?'进度已导入并保存。':'进度已导入内存，本地存储仍不可用，请保留备份。');
    } catch(error) {notify('未导入：'+error.message);}
  }
  function archiveOne(id,restore=false) {
    if(!byId.has(id)) return;
    const r=editableRecord(id);
    if(!restore && !r.history.at(-1)?.correct) {notify('最近一次答对后才能归档。');return;}
    r.archived=!restore;save();render();notify(restore?'已恢复到练习题库。':'已归档，后续练习将跳过此题。');
  }
  main.addEventListener('click',event=>{
    const chapter=event.target.closest('[data-chapter]');
    if(chapter) {
      settings.chapter=chapter.dataset.chapter;
      renderPractice();
      if (compact.matches) $('setup').scrollIntoView({block:'start'});
      else $('setup-chapter').focus({preventScroll:true});
      return;
    }
    const jump=event.target.closest('[data-jump]');
    if(jump) {goToQuestion(Number(jump.dataset.jump));return;}
    const target=event.target.closest('[data-action]');
    if(!target || target.disabled) return;
    const action=target.dataset.action;
    if(['practice','wrong'].includes(action)) {go(action);return;}
    if(action==='start') startFromSettings();
    else if(action==='resume') go('session');
    else if(action==='show-map') showMap();
    else if(action==='hide-map') $('map-dialog').close();
    else if(action==='submit') submitBatch();
    else if(action==='prev'||action==='next') {
      const s=state.session;if(!s||s.submitted) return;
      goToQuestion(s.index+(action==='prev'?-1:1));
    } else if(action==='clear-answer') {
      const s=state.session;if(!s||s.submitted) return;
      for (const input of main.querySelectorAll('[data-answer-index]:checked')) {
        input.checked=false;
        updateAnswer(Number(input.dataset.answerIndex),'');
      }
    } else if(action==='archive-one'||action==='restore') archiveOne(target.dataset.id,action==='restore');
    else if(action==='archive-correct') {
      const s=state.session;if(!s?.submitted) return;
      let count=0;for(const id of s.ids) if(isCorrect(s,id)&&!record(id).archived) {editableRecord(id).archived=true;count++;}
      save();render();notify(`已归档${count}道题，历史记录保留。`);
    } else if(action==='retry-wrong') {const s=state.session;if(s?.submitted) startBatch(s.ids.filter(id=>!isCorrect(s,id)));}
    else if(action==='practice-library') startBatch(libraryQuestions().map(q=>q.id));
    else if(action==='more') {libraryFilter.limit+=30;renderLibrary(location.hash==='#archive');}
    else if(action==='export-library-json') void exportWrong(libraryQuestions(),'json');
    else if(action==='export-library-html') void exportWrong(libraryQuestions(),'html');
    else if(action==='export-json') void exportWrong(exportQuestions(),'json');
    else if(action==='export-html') void exportWrong(exportQuestions(),'html');
    else if(action==='backup') {backup();notify('完整进度备份已生成，请查看浏览器下载。');}
    else if(action==='reset' && confirm('将清空此浏览器中的全部练习历史、归档、笔记与草稿。清空前会先下载一份完整备份。确定清空吗？')) {
      backup();
      try {lastStored=localStorage.getItem(KEY);} catch {lastStored=null;}
      state=fresh();storageLock='';const persisted=save();render();notify(persisted?'本机练习进度已清空。':'当前内存进度已清空，本机存储操作未完成。');
    }
  });
  main.addEventListener('change',event=>{
    const e=event.target;
    if(e.dataset.setting) {
      settings[e.dataset.setting]=e.value;
      if(e.dataset.setting==='source') {settings.chapter='all';settings.pool='pending';settings.size='all';settings.order='source';}
      const id=e.id;renderPractice();$(id)?.focus({preventScroll:true});
    }
    else if(e.dataset.answerIndex!==undefined) updateAnswer(Number(e.dataset.answerIndex),e.value);
    else if(e.id==='library-chapter') {libraryFilter.chapter=e.value;libraryFilter.limit=30;renderLibrary(location.hash==='#archive');$('library-chapter').focus({preventScroll:true});}
    else if(e.id==='import-backup') {void importBackup(e.files[0]);e.value='';}
  });
  main.addEventListener('input',event=>{
    const e=event.target;
    if(e.dataset.note) {editableRecord(e.dataset.note).note=e.value;save();}
    else if(e.id==='library-search' && !event.isComposing) filterLibrary(e.value);
  });
  // 保留输入框和输入法会话，搜索时只更新结果列表。
  function filterLibrary(value) {
    if (libraryFilter.search === value) return;
    libraryFilter.search=value;
    libraryFilter.limit=30;
    const archive=location.hash==='#archive', list=libraryQuestions(archive);
    $('library-results').innerHTML=libraryResults(archive,list);
    const practice=main.querySelector('[data-action="practice-library"]');
    if (practice) practice.disabled=!list.length;
  }
  main.addEventListener('compositionend',event=>{
    if (event.target.id==='library-search') filterLibrary(event.target.value);
  });
  function zoomImage(enlarged) {
    $('image-viewport').classList.toggle('magnified',enlarged);
    $('zoom-image').textContent=enlarged?'还原':'放大';
    $('image-viewport').scrollTo(0,0);
  }
  main.addEventListener('click',event=>{
    if(event.target.tagName==='IMG') {
      zoomImage(false);
      $('large-image').src=event.target.src;$('large-image').alt=event.target.alt||'题目配图';$('image-dialog').showModal();
    }
  });
  for (const control of [$('zoom-image'),$('large-image')]) {
    control.addEventListener('click',()=>zoomImage(!$('image-viewport').classList.contains('magnified')));
  }
  $('close-image').addEventListener('click',()=>$('image-dialog').close());
  $('image-dialog').addEventListener('click',event=>{if(event.target===$('image-dialog')) $('image-dialog').close();});
  window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true});window.scrollTo({top:0});});
  render();
})();
