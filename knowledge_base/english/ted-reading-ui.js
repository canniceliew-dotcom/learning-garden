(() => {
  const data=window.ENGLISH_TED_READING_DATA;
  const ready=data?.schemaVersion==='1.0.0'&&Array.isArray(data.articles)&&data.articles.length>0;
  const fallback={articleId:null,pageByArticle:{},bookmarks:{},completed:{},started:{},showInline:false};

  UI.en.enSub='Vocabulary · Practice · Grammar · TED Reading';
  UI.zh.enSub='词汇 · 练习 · 语法 · TED 精读';
  state.english.ted={...fallback,...(state.english.ted||{})};

  function tedState(){
    state.english.ted={...fallback,...(state.english.ted||{})};
    return state.english.ted;
  }
  function articles(){ return ready?data.articles:[]; }
  function cleanParagraph(text){
    return String(text)
      .replace(/\bAGl\b/g,'AGI')
      .replace(/[（(][^()（）]*[\u3400-\u9fff][^()（）]*[)）]/g,' ')
      .replace(/[\u3400-\u9fff]+(?:\s*[、，；：／/]\s*[\u3400-\u9fff]+)*/g,' ')
      .replace(/\s*[／/]\s*(?=[,.;:!?])/g,' ')
      .replace(/[“”‘’（）]+/g,' ')
      .replace(/\s+([,.;:!?])/g,'$1')
      .replace(/\s{2,}/g,' ')
      .trim();
  }
  function vocabularyFor(article,paragraph,page){
    const seen=new Set();
    const matches=article.vocabulary.filter(item=>paragraph.toLowerCase().includes(item.term.toLowerCase()));
    const start=Math.max(0,Math.floor(page/Math.max(1,article.paragraphs.length)*article.vocabulary.length)-2);
    return [...matches,...article.vocabulary.slice(start,start+8)]
      .filter(item=>{
        const key=item.term.toLowerCase();
        if(seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0,9);
  }
  function libraryPage(){
    if(!ready) return `<section class="english-panel english-empty"><h2>${state.lang==='en'?'TED reading data unavailable':'TED 精读资料不可用'}</h2></section>`;
    const ted=tedState();
    return `<section class="ted-shell ted-library" aria-labelledby="tedLibraryTitle">
      <header class="ted-library-head">
        <p class="ted-cover-series">${state.lang==='en'?'Learning Lab private edition':'Learning Lab 私人阅读版'}</p>
        <h1 id="tedLibraryTitle" tabindex="-1" aria-label="${state.lang==='en'?'TED Reading Collection':'TED 精读藏书'}">${state.lang==='en'?'<span aria-hidden="true">TED</span><span aria-hidden="true">Reading</span><span aria-hidden="true">Collection</span>':'<span aria-hidden="true">TED</span><span aria-hidden="true">精读藏书</span>'}</h1>
        <p>${state.lang==='en'?`${articles().length} talks arranged as a quiet volume for close reading and vocabulary study.`:`${articles().length} 篇 TED 内容编成一册，适合逐页精读与词汇学习。`}</p>
        <div class="ted-cover-index"><b>01—${String(articles().length).padStart(2,'0')}</b><span>${state.lang==='en'?`${articles().length} chapters in the Learning Lab collection`:`Learning Lab 藏书中的 ${articles().length} 篇章节`}</span></div>
      </header>
      <div class="ted-contents">
        <header class="ted-contents-head"><h2>${state.lang==='en'?'Contents':'目录'}</h2><span>${articles().length} ${state.lang==='en'?'chapters':'篇章节'}</span></header>
        <ol class="ted-chapter-list">${articles().map(article=>{
        const page=Math.max(0,Math.min(article.paragraphs.length-1,Number(ted.pageByArticle?.[article.id])||0));
        const done=Boolean(ted.completed?.[article.id]);
        const started=Boolean(ted.started?.[article.id]);
        const progress=done?100:started?Math.round((page+1)/article.paragraphs.length*100):0;
        return `<li><button type="button" class="ted-chapter" data-ted-article="${article.id}">
          <span class="ted-chapter-number">${String(article.number).padStart(2,'0')}</span>
          <span class="ted-chapter-copy"><b>${esc(article.title)}</b><span>${article.paragraphs.length} ${state.lang==='en'?'reading pages':'页阅读'} / ${article.vocabulary.length} ${state.lang==='en'?'vocabulary notes':'条词汇注解'}${done?` / ${state.lang==='en'?'Completed':'已完成'}`:''}</span></span>
          <span class="ted-chapter-progress"><span>${done?(state.lang==='en'?'Completed':'已完成'):`${progress}%`}</span><i style="--progress:${progress}%" aria-hidden="true"></i></span>
        </button></li>`;
        }).join('')}</ol>
      </div>
    </section>`;
  }
  function readerPage(article){
    const ted=tedState();
    const page=Math.max(0,Math.min(article.paragraphs.length-1,Number(ted.pageByArticle?.[article.id])||0));
    const raw=article.paragraphs[page]||'';
    const paragraph=ted.showInline?String(raw).replace(/\bAGl\b/g,'AGI'):cleanParagraph(raw);
    const notes=vocabularyFor(article,raw,page);
    const progress=Math.round((page+1)/article.paragraphs.length*100);
    const bookmarked=Boolean(ted.bookmarks?.[`${article.id}:${page}`]);
    const complete=Boolean(ted.completed?.[article.id]);
    return `<section class="ted-shell ted-reader" aria-labelledby="tedChapterTitle">
      <div class="ted-reader-toolbar">
        <button type="button" id="tedBack">${state.lang==='en'?'Reading room':'返回目录'}</button>
        <div class="ted-reader-tools">
          <button type="button" id="tedNotesToggle" aria-pressed="${ted.showInline}">${ted.showInline?(state.lang==='en'?'Hide inline Chinese':'隐藏段内中文'):(state.lang==='en'?'Show inline Chinese':'显示段内中文')}</button>
          <button type="button" id="tedBookmark" class="${bookmarked?'ted-bookmark':''}" aria-pressed="${bookmarked}">${bookmarked?(state.lang==='en'?'Bookmarked':'已加书签'):(state.lang==='en'?'Bookmark':'添加书签')}</button>
        </div>
      </div>
      <div class="ted-book">
        <article class="ted-page">
          <div class="ted-page-label"><span>${state.lang==='en'?'Chapter':'章节'} ${String(article.number).padStart(2,'0')}</span><span>${page+1} / ${article.paragraphs.length}</span></div>
          <h1 id="tedChapterTitle" tabindex="-1">${esc(article.title)}</h1>
          <p class="ted-body">${esc(paragraph)}</p>
        </article>
        <aside class="ted-page ted-page-notes" aria-label="${state.lang==='en'?'Vocabulary notes':'词汇注解'}">
          <h4 class="ted-notes-title">${state.lang==='en'?'Vocabulary notes':'词汇注解'}</h4>
          <p class="ted-notes-intro">${state.lang==='en'?'Notes imported from TED.xlsx and matched to this reading page.':'注解来自 TED.xlsx，并优先匹配当前阅读页。'}</p>
          ${notes.length?`<dl class="ted-glossary">${notes.map(item=>`<div><dt>${esc(item.term)}</dt><dd>${esc(item.meaning)}</dd></div>`).join('')}</dl>`:`<p class="ted-empty-note">${state.lang==='en'?'No dedicated vocabulary note is attached to this page.':'这一页没有独立词汇注解。'}</p>`}
        </aside>
      </div>
      <footer class="ted-reader-footer">
        <button type="button" data-ted-page="${page-1}" ${page===0?'disabled':''}>${state.lang==='en'?'Previous page':'上一页'}</button>
        <div class="ted-reader-status"><span>${progress}%</span><span class="ted-reading-progress"><i style="--progress:${progress}%" aria-hidden="true"></i></span><span>${complete?'✓':''}</span></div>
        ${page===article.paragraphs.length-1?
          `<button type="button" id="tedComplete">${complete?'✓ '+(state.lang==='en'?'Chapter completed':'章节已完成'):(state.lang==='en'?'Complete chapter':'完成章节')}</button>`:
          `<button type="button" data-ted-page="${page+1}">${state.lang==='en'?'Next page':'下一页'}</button>`}
      </footer>
    </section>`;
  }
  function readingPage(){
    const article=articles().find(item=>item.id===tedState().articleId);
    return article?readerPage(article):libraryPage();
  }

  const priorNav=nav;
  nav=function(){
    priorNav();
    const anchor=document.querySelector('[data-submenu="english-grammar"]')||document.querySelector('[data-submenu="english-builder"]');
    if(!anchor) return;
    const active=state.page==='english'&&state.englishTab==='ted';
    anchor.insertAdjacentHTML('afterend',`<button class="nav-subitem ${active?'active':''}" style="--item-index:4" data-submenu="english-ted" ${active?'aria-current="page"':''}>${state.lang==='en'?'5. TED Reading':'5. TED 精读'}</button>`);
  };

  const priorHero=englishHero;
  englishHero=function(){
    if(state.englishTab!=='ted') return priorHero();
    const label=state.lang==='en'?'TED Reading':'TED 精读';
    const description=state.lang==='en'?'Read seven TED chapters in a calm book layout with vocabulary notes.':'以沉静的书本版面精读七篇 TED 文章，并查看词汇注解。';
    return `<section class="english-hero"><div><p class="eyebrow">English Learning · ${label}</p><h2>${label}</h2><p>${description}</p></div><div class="english-count"><b>${articles().length}</b><span>${state.lang==='en'?'reading chapters':'篇精读章节'}</span></div></section>`;
  };

  const priorEnglish=english;
  english=function(){
    if(state.englishTab!=='ted') return priorEnglish();
    return `<div class="english-page ted-page-shell">${readingPage()}</div>`;
  };

  const priorBindEnglish=bindEnglish;
  bindEnglish=function(){
    priorBindEnglish();
    if(state.page!=='english'||state.englishTab!=='ted') return;
    document.querySelectorAll('[data-ted-article]').forEach(button=>button.onclick=()=>{
      const ted=tedState();
      ted.articleId=button.dataset.tedArticle;
      ted.started={...(ted.started||{}),[ted.articleId]:true};
      saveEnglishState();
      render();
      requestAnimationFrame(()=>document.getElementById('tedChapterTitle')?.focus({preventScroll:true}));
    });
    document.querySelectorAll('[data-ted-page]').forEach(button=>button.onclick=()=>{
      const ted=tedState();
      const article=articles().find(item=>item.id===ted.articleId);
      if(!article) return;
      ted.pageByArticle={...(ted.pageByArticle||{}),[article.id]:Math.max(0,Math.min(article.paragraphs.length-1,Number(button.dataset.tedPage)))};
      saveEnglishState();
      render();
      window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    });
    const back=document.getElementById('tedBack');
    if(back) back.onclick=()=>{
      tedState().articleId=null;
      saveEnglishState();
      render();
      requestAnimationFrame(()=>document.getElementById('tedLibraryTitle')?.focus({preventScroll:true}));
    };
    const notes=document.getElementById('tedNotesToggle');
    if(notes) notes.onclick=()=>{
      tedState().showInline=!tedState().showInline;
      saveEnglishState();
      render();
      requestAnimationFrame(()=>document.getElementById('tedNotesToggle')?.focus());
    };
    const bookmark=document.getElementById('tedBookmark');
    if(bookmark) bookmark.onclick=()=>{
      const ted=tedState();
      const article=articles().find(item=>item.id===ted.articleId);
      const page=Number(ted.pageByArticle?.[article.id])||0;
      const key=`${article.id}:${page}`;
      ted.bookmarks={...(ted.bookmarks||{}),[key]:!ted.bookmarks?.[key]};
      saveEnglishState();
      render();
      requestAnimationFrame(()=>document.getElementById('tedBookmark')?.focus());
    };
    const complete=document.getElementById('tedComplete');
    if(complete) complete.onclick=()=>{
      const ted=tedState();
      ted.completed={...(ted.completed||{}),[ted.articleId]:true};
      saveEnglishState();
      render();
      toast(state.lang==='en'?'TED chapter completed.':'TED 章节已完成。');
    };
  };

  updateApp();
})();
