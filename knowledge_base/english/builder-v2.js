(function () {
  "use strict";

  const SPELLING = Object.freeze({
    grammer: "grammar",
    recieve: "receive",
    recieved: "receive",
    seperate: "separate",
    definately: "definitely",
    occured: "occurred",
    accomodate: "accommodate",
    enviroment: "environment",
    responsability: "responsibility",
    recomend: "recommend",
    recomendation: "recommendation",
    buisness: "business",
    begining: "beginning",
    goverment: "government",
    sucessful: "successful",
    untill: "until",
    wich: "which",
    thier: "their",
    abbeviation: "abbreviation",
    besseched: "beseech",
    gregariuos: "gregarious",
    fossillse: "fossilise",
    ambidexterous: "ambidextrous",
    capside: "capsize"
  });

  const IRREGULAR = Object.freeze({
    crept: "creep",
    went: "go",
    gone: "go",
    wrote: "write",
    written: "write",
    spoke: "speak",
    spoken: "speak",
    took: "take",
    taken: "take",
    gave: "give",
    given: "give",
    made: "make",
    bought: "buy",
    brought: "bring",
    thought: "think",
    taught: "teach",
    found: "find",
    knew: "know",
    known: "know",
    ran: "run",
    seen: "see",
    saw: "see"
  });

  const COMMON_BASES = new Set([
    "accept", "add", "agree", "analyse", "approve", "arrive", "ask", "book",
    "build", "buy", "call", "cancel", "change", "check", "choose", "close",
    "compare", "complete", "confirm", "contact", "correct", "create", "decide",
    "deliver", "discuss", "edit", "email", "enjoy", "explain", "finish", "follow",
    "help", "include", "join", "learn", "leave", "make", "manage", "meet", "move",
    "need", "open", "order", "organise", "pay", "plan", "prepare", "receive",
    "recommend", "remove", "reply", "report", "request", "review", "save", "send",
    "share", "show", "start", "stay", "submit", "take", "talk", "travel", "update",
    "use", "visit", "wait", "walk", "work", "write"
  ]);

  const SKIP = new Map([
    ["abecedarian", "rare specialist word"],
    ["flagitious", "archaic and extremely rare"],
    ["midget", "dated and potentially offensive"],
    ["diddle", "informal and ambiguous"],
    ["loony", "informal and potentially offensive"],
    ["freaky", "very informal"],
    ["humbug", "old-fashioned in ordinary communication"],
    ["squab", "specialist and uncommon"],
    ["geomancer", "specialist and uncommon"],
    ["wastrel", "literary and uncommon"],
    ["vociferation", "rare; prefer outcry or loud protest"],
    ["dwarfish", "dated wording; use small or dwarf when appropriate"],
    ["queer", "meaning depends strongly on context; manual review required"]
  ]);

  function cleanToken(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[’]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/^[^a-z]+|[^a-z' -]+$/g, "");
  }

  function makeLibraryIndex(records) {
    const index = new Map();
    for (const record of records || []) {
      const canonical = cleanToken(record.canonical);
      if (!canonical) continue;
      index.set(canonical, canonical);
      for (const alternative of record.alternatives || []) {
        const form = cleanToken(alternative);
        if (form) index.set(form, canonical);
      }
    }
    return index;
  }

  function candidateBases(word) {
    const candidates = [];
    if (IRREGULAR[word]) candidates.push(IRREGULAR[word]);
    if (word.length > 4 && word.endsWith("ies")) candidates.push(word.slice(0, -3) + "y");
    if (word.length > 4 && word.endsWith("ied")) candidates.push(word.slice(0, -3) + "y");
    if (word.length > 5 && word.endsWith("ing")) {
      const stem = word.slice(0, -3);
      candidates.push(stem, stem + "e");
      if (/([b-df-hj-np-tv-z])\1$/.test(stem)) candidates.push(stem.slice(0, -1));
    }
    if (word.length > 4 && word.endsWith("ed")) {
      const stem = word.slice(0, -2);
      candidates.push(stem, stem + "e");
      if (/([b-df-hj-np-tv-z])\1$/.test(stem)) candidates.push(stem.slice(0, -1));
    }
    if (word.length > 4 && word.endsWith("es")) candidates.push(word.slice(0, -2), word.slice(0, -1));
    if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) candidates.push(word.slice(0, -1));
    return [...new Set(candidates.filter(Boolean))];
  }

  function analyseBatch(raw, records) {
    const source = String(raw || "").split(/[\n,;]+/).map(cleanToken).filter(Boolean);
    const unique = [...new Set(source)];
    const library = makeLibraryIndex(records);
    const items = unique.map((original, index) => {
      const corrected = SPELLING[original] || original;
      const correctedSpelling = corrected !== original;
      let normalized = library.get(corrected) || corrected;
      let baseChanged = normalized !== corrected;
      if (!baseChanged && !corrected.includes(" ")) {
        const base = candidateBases(corrected).find(item => library.has(item) || COMMON_BASES.has(item));
        if (base) {
          normalized = library.get(base) || base;
          baseChanged = normalized !== corrected;
        }
      }
      const skipReason = SKIP.get(normalized);
      const existing = library.has(normalized);
      const status = skipReason ? "skipped" : existing ? "existing" : "review";
      const reason = skipReason
        ? skipReason
        : existing
          ? "already in the vocabulary library"
          : correctedSpelling && baseChanged
            ? "spelling corrected and source form restored"
            : correctedSpelling
              ? "common spelling corrected"
              : baseChanged
                ? "source form restored"
                : "new item; usefulness and meaning need review";
      return {
        id: `${Date.now()}-${index}`,
        original,
        normalized,
        status,
        decision: status === "existing" ? "existing" : status === "skipped" ? "skipped" : "review",
        reason
      };
    });
    return {
      analysedAt: new Date().toISOString(),
      total: unique.length,
      duplicates: Math.max(0, source.length - unique.length),
      invalid: String(raw || "").split(/[\n,;]+/).map(item => item.trim()).filter(item => item && !cleanToken(item)).length,
      items
    };
  }

  const GRAMMAR_RULES = [
    { pattern: /\bi am agree\b/gi, replacement: "I agree", en: "Use 'agree' as a verb, without 'am'.", zh: "agree 本身是动词，不需要加 am。" },
    { pattern: /\bdiscuss about\b/gi, replacement: "discuss", en: "'Discuss' does not need 'about'.", zh: "discuss 后面不需要 about。" },
    { pattern: /\bdid not went\b/gi, replacement: "did not go", en: "After 'did not', use the base verb.", zh: "did not 后面使用动词原形。" },
    { pattern: /\bdidn't went\b/gi, replacement: "didn't go", en: "After 'didn't', use the base verb.", zh: "didn't 后面使用动词原形。" },
    { pattern: /\bmore better\b/gi, replacement: "better", en: "'Better' is already comparative.", zh: "better 已经是比较级，不需要 more。" },
    { pattern: /\b(he|she|it) don't\b/gi, replacement: match => `${match.split(/\s+/)[0]} doesn't`, en: "Use 'doesn't' with he, she, or it.", zh: "he、she、it 要配合 doesn't。" },
    { pattern: /\b(he|she|it) have\b/gi, replacement: match => `${match.split(/\s+/)[0]} has`, en: "Use 'has' with he, she, or it.", zh: "he、she、it 要配合 has。" },
    { pattern: /\bpeople is\b/gi, replacement: "people are", en: "'People' is plural in ordinary use.", zh: "people 通常是复数，要使用 are。" },
    { pattern: /\binformations\b/gi, replacement: "information", en: "'Information' is uncountable.", zh: "information 是不可数名词，不加 s。" },
    { pattern: /\badvices\b/gi, replacement: "advice", en: "'Advice' is uncountable.", zh: "advice 是不可数名词，不加 s。" },
    { pattern: /\bequipments\b/gi, replacement: "equipment", en: "'Equipment' is uncountable.", zh: "equipment 是不可数名词，不加 s。" },
    { pattern: /\blook forward to hear\b/gi, replacement: "look forward to hearing", en: "Use an -ing form after 'look forward to'.", zh: "look forward to 后面使用 -ing 形式。" },
    { pattern: /\bplease kindly\b/gi, replacement: "Please", en: "Using both words is usually redundant.", zh: "please 和 kindly 同时使用通常显得重复。" }
  ];

  function checkGrammar(input) {
    const original = String(input || "");
    let corrected = original.trim().replace(/\s+/g, " ");
    const issues = [];
    if (!corrected) return { original, corrected: "", issues: [], empty: true };
    if (corrected !== original.trim()) issues.push({ en: "Repeated spaces were removed.", zh: "已移除重复空格。" });
    for (const rule of GRAMMAR_RULES) {
      rule.pattern.lastIndex = 0;
      if (rule.pattern.test(corrected)) {
        rule.pattern.lastIndex = 0;
        corrected = corrected.replace(rule.pattern, rule.replacement);
        issues.push({ en: rule.en, zh: rule.zh });
      }
    }
    corrected = corrected.replace(/(^|[.!?]\s+)i\b/g, (match, prefix) => `${prefix}I`);
    if (/^[a-z]/.test(corrected)) {
      corrected = corrected[0].toUpperCase() + corrected.slice(1);
      issues.push({ en: "The sentence now starts with a capital letter.", zh: "句子开头已改为大写字母。" });
    }
    if (!/[.!?]$/.test(corrected)) {
      corrected += ".";
      issues.push({ en: "End a complete sentence with punctuation.", zh: "完整句子结尾需要标点符号。" });
    }
    return { original, corrected, issues, empty: false };
  }

  window.ENGLISH_BUILDER_V2 = Object.freeze({
    schemaVersion: "2.0.0",
    analyseBatch,
    checkGrammar,
    cleanToken
  });
})();
