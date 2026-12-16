(function () {
  "use strict";

  if (!window.ENGLISH_BUILDER_V2) return;

  function builderState() {
    const fallback = {
      mode: "vocabulary",
      input: "",
      report: null,
      grammarInput: "",
      grammarResult: null
    };
    state.english.builderV2 = { ...fallback, ...(state.english.builderV2 || {}) };
    return state.english.builderV2;
  }

  function statusLabel(item) {
    const labels = {
      review: ["Needs review", "等待审核"],
      approved: ["Approved", "已批准"],
      skipped: ["Skipped", "已跳过"],
      existing: ["Existing", "词库已有"]
    };
    const label = labels[item.decision] || labels.review;
    return label[state.lang === "en" ? 0 : 1];
  }

  function reportCounts(report) {
    const items = report?.items || [];
    return {
      total: report?.total || 0,
      existing: items.filter(item => item.decision === "existing").length,
      review: items.filter(item => item.decision === "review").length,
      approved: items.filter(item => item.decision === "approved").length,
      skipped: items.filter(item => item.decision === "skipped").length,
      duplicates: report?.duplicates || 0
    };
  }

  function vocabularyBuilderView(builder) {
    const report = builder.report;
    const counts = reportCounts(report);
    const items = report?.items || [];
    const review = items.length
      ? `<section class="builder-review" aria-label="Vocabulary review queue">${items.map(item => {
          const locked = item.decision === "existing";
          return `<article class="builder-item">
            <div class="builder-item-original">${esc(item.original)}</div>
            <div class="builder-item-arrow" aria-hidden="true">→</div>
            <input value="${esc(item.normalized)}" data-builder-edit="${esc(item.id)}" aria-label="Edit normalized form for ${esc(item.original)}" ${locked ? "disabled" : ""}>
            <div class="builder-mini-actions">
              ${locked ? "" : `<button class="btn secondary" data-builder-action="${esc(item.id)}|approved">${state.lang === "en" ? "Approve" : "批准"}</button><button class="btn ghost" data-builder-action="${esc(item.id)}|skipped">${state.lang === "en" ? "Skip" : "跳过"}</button>`}
            </div>
            <div class="builder-item-meta"><span class="builder-pill ${esc(item.decision)}">${esc(statusLabel(item))}</span><span>${esc(item.reason)}</span></div>
          </article>`;
        }).join("")}</section>`
      : "";
    return `<div class="builder-layout">
      <article class="builder-box">
        <p class="eyebrow">${state.lang === "en" ? "Offline vocabulary workflow" : "本机词汇处理流程"}</p>
        <h3>${state.lang === "en" ? "Paste words or phrases" : "粘贴单词或短语"}</h3>
        <p>${state.lang === "en" ? "Separate items with commas, semicolons, or new lines. Common spelling mistakes and recognised word forms are corrected before review." : "使用逗号、分号或换行分隔。系统会先修正常见拼写，并在能够确认时还原源字。"}</p>
        <textarea id="builderInput" placeholder="recieve, worked, grammer, resilient">${esc(builder.input)}</textarea>
        <div class="builder-actions"><button class="btn primary" id="buildVocabulary">${state.lang === "en" ? "Analyse and review" : "分析并审核"}</button><button class="btn secondary" id="copyBuilderApproved" ${counts.approved ? "" : "disabled"}>${state.lang === "en" ? "Copy approved" : "复制已批准词汇"}</button><button class="btn ghost" id="clearBuilder" ${report || builder.input ? "" : "disabled"}>${state.lang === "en" ? "Clear" : "清除"}</button></div>
        <div class="builder-local-note">${state.lang === "en" ? "Private and local: nothing is sent online. Automatic correction is conservative; review each result before approval." : "隐私说明：全部处理都在本机完成，不会把文字发送到网络。自动修正采用保守规则，请在批准前逐项检查。"}</div>
      </article>
      <aside class="builder-box">
        <h3>${state.lang === "en" ? "Batch summary" : "批次摘要"}</h3>
        ${report ? `<div class="builder-report"><div><b>${counts.total}</b><span>${state.lang === "en" ? "unique inputs" : "个独立输入"}</span></div><div><b>${counts.existing}</b><span>${state.lang === "en" ? "already in library" : "个词库已有"}</span></div><div><b>${counts.review}</b><span>${state.lang === "en" ? "need review" : "个等待审核"}</span></div><div><b>${counts.approved}</b><span>${state.lang === "en" ? "approved" : "个已批准"}</span></div><div><b>${counts.skipped}</b><span>${state.lang === "en" ? "skipped" : "个已跳过"}</span></div><div><b>${counts.duplicates}</b><span>${state.lang === "en" ? "duplicates removed" : "个重复项已移除"}</span></div></div>` : `<p>${state.lang === "en" ? "No batch has been analysed yet." : "尚未分析任何批次。"}</p>`}
      </aside>
    </div>${review}`;
  }

  function grammarCoachView(builder) {
    const result = builder.grammarResult;
    const resultBlock = result && !result.empty
      ? `<section class="grammar-coach-result"><h4>${state.lang === "en" ? "Suggested correction" : "建议修改"}</h4><div class="grammar-corrected">${esc(result.corrected)}</div><div class="builder-actions"><button class="btn secondary" id="copyGrammarCorrection">${state.lang === "en" ? "Copy correction" : "复制修改结果"}</button></div><h4 style="margin-top:16px">${state.lang === "en" ? "What changed" : "修改原因"}</h4>${result.issues.length ? `<ul class="grammar-issues">${result.issues.map(issue => `<li>${esc(state.lang === "en" ? issue.en : issue.zh)}<span class="reference-translation">${esc(state.lang === "en" ? issue.zh : issue.en)}</span></li>`).join("")}</ul>` : `<p>${state.lang === "en" ? "No common rule-based problem was found. This does not guarantee that the sentence is perfect." : "没有发现常见规则错误，但这不代表句子一定完全正确。"}</p>`}</section>`
      : "";
    return `<article class="builder-box">
      <p class="eyebrow">${state.lang === "en" ? "Grammar Coach" : "语法修改助手"}</p>
      <h3>${state.lang === "en" ? "Check a sentence" : "检查英文句子"}</h3>
      <p>${state.lang === "en" ? "Paste one or several sentences. The local checker corrects common beginner errors and explains the changes simply." : "输入一个或多个英文句子。本机检查器会修正常见初学者错误，并用简单说明解释修改。"}</p>
      <textarea id="grammarCoachInput" placeholder="i am agree with the plan and he don't have the informations">${esc(builder.grammarInput)}</textarea>
      <div class="builder-actions"><button class="btn primary" id="checkGrammarCoach">${state.lang === "en" ? "Check grammar" : "检查语法"}</button></div>
      <div class="builder-local-note">${state.lang === "en" ? "This is a private offline rule checker, not a full AI language model. It is useful for common mistakes but may miss context-dependent grammar." : "这是本机规则检查器，不是完整的云端 AI。它适合检查常见错误，但可能无法判断依赖上下文的语法。"}</div>
      ${resultBlock}
    </article>`;
  }

  function englishBuilderPageV2() {
    const builder = builderState();
    return `<section class="english-panel builder-v2">
      <div class="builder-mode" role="tablist" aria-label="Builder tools">
        <button class="${builder.mode === "vocabulary" ? "active" : ""}" data-builder-mode="vocabulary" role="tab" aria-selected="${builder.mode === "vocabulary"}">${state.lang === "en" ? "Vocabulary workflow" : "词汇处理"}</button>
        <button class="${builder.mode === "grammar" ? "active" : ""}" data-builder-mode="grammar" role="tab" aria-selected="${builder.mode === "grammar"}">${state.lang === "en" ? "Grammar Coach" : "语法修改"}</button>
      </div>
      ${builder.mode === "grammar" ? grammarCoachView(builder) : vocabularyBuilderView(builder)}
    </section>`;
  }

  function bindBuilderV2() {
    if (state.page !== "english" || state.englishTab !== "builder") return;
    const builder = builderState();
    document.querySelectorAll("[data-builder-mode]").forEach(button => {
      button.onclick = () => {
        builder.mode = button.dataset.builderMode;
        saveEnglishState();
        render();
      };
    });
    const input = document.getElementById("builderInput");
    if (input) input.oninput = () => { builder.input = input.value; saveEnglishState(); };
    const analyse = document.getElementById("buildVocabulary");
    if (analyse) analyse.onclick = () => {
      builder.input = input.value;
      builder.report = ENGLISH_BUILDER.analyseBatch(builder.input, englishRecords());
      saveEnglishState();
      render();
      toast(state.lang === "en" ? "Batch analysed. Review every item before approval." : "批次已分析，请逐项审核后再批准。");
    };
    document.querySelectorAll("[data-builder-edit]").forEach(field => {
      field.onchange = () => {
        const item = builder.report?.items?.find(entry => entry.id === field.dataset.builderEdit);
        if (!item) return;
        item.normalized = ENGLISH_BUILDER.cleanToken(field.value) || item.normalized;
        item.decision = "review";
        item.status = "review";
        item.reason = "manually edited; review before approval";
        saveEnglishState();
        render();
      };
    });
    document.querySelectorAll("[data-builder-action]").forEach(button => {
      button.onclick = () => {
        const [id, decision] = button.dataset.builderAction.split("|");
        const item = builder.report?.items?.find(entry => entry.id === id);
        if (!item) return;
        item.decision = decision;
        saveEnglishState();
        render();
      };
    });
    const copyApproved = document.getElementById("copyBuilderApproved");
    if (copyApproved) copyApproved.onclick = () => {
      const words = (builder.report?.items || []).filter(item => item.decision === "approved").map(item => item.normalized);
      copyText(words.join(", "), copyApproved);
    };
    const clear = document.getElementById("clearBuilder");
    if (clear) clear.onclick = () => {
      builder.input = "";
      builder.report = null;
      saveEnglishState();
      render();
    };
    const grammarInput = document.getElementById("grammarCoachInput");
    if (grammarInput) grammarInput.oninput = () => { builder.grammarInput = grammarInput.value; saveEnglishState(); };
    const checkGrammar = document.getElementById("checkGrammarCoach");
    if (checkGrammar) checkGrammar.onclick = () => {
      builder.grammarInput = grammarInput.value;
      builder.grammarResult = ENGLISH_BUILDER.checkGrammar(builder.grammarInput);
      saveEnglishState();
      render();
      if (builder.grammarResult.empty) toast(state.lang === "en" ? "Enter a sentence first." : "请先输入英文句子。");
    };
    const copyGrammar = document.getElementById("copyGrammarCorrection");
    if (copyGrammar) copyGrammar.onclick = () => copyText(builder.grammarResult?.corrected || "", copyGrammar);
  }

  englishBuilderPage = englishBuilderPageV2;
  const englishHeroV1 = englishHero;
  englishHero = function () {
    const html = englishHeroV1();
    if (state.englishTab !== "builder") return html;
    return html
      .replace("Parse and deduplicate new words before AI enrichment and linguistic review.", "Correct, normalise, review, and approve vocabulary locally, or check common grammar mistakes.")
      .replace("在 AI 扩充与语言审核前，先解析并去除重复词汇。", "在本机修正、还原并审核词汇，也可检查常见英文语法错误。");
  };
  const bindEnglishV1 = bindEnglish;
  bindEnglish = function () {
    bindEnglishV1();
    bindBuilderV2();
  };

  if (state.page === "english" && state.englishTab === "builder") render();
})();
