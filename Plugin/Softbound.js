//@name Softbound
//@display-name Softbound · 채팅 로그
//@api 3.0
//@version 0.9.0
//@description 선택한 대화를 아카라이브용 HTML로 편집하고 복사합니다.
(async () => {
  const escapeText = value => String(value).replaceAll("\u200d", "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

  // 원문에서 허용한 클래스만 인라인 스타일로 변환한다.
  function inline(text, ink) {
    const styles = { accent: ink + "font-weight:bold;", thought: "font-style:italic;" };
    return escapeText(text).replace(
      /&lt;span class=["'](accent|thought)["']&gt;([\s\S]*?)&lt;\/span&gt;/g,
      (_, name, content) => '<span style="' + styles[name] + '">' + content + '</span>'
    ).replace(/\r?\n/g, "<br>");
  }

  function render({title, tags, subtitle, color, font, messages}) {
    const guard = "background-color:rgba(0,0,0,0.004);";
    const ink = "color:" + color + ";" + guard;
    const label = ink + "font-size:12px;font-weight:bold;letter-spacing:1px;";
    const block = (style, html) => '<div style="' + style + '">' + html + '</div>';
    const groups = [];
    for (const {name, text, chapter, fold} of messages) {
      if (!text.trim()) continue;
      if (!chapter || groups.at(-1)?.chapter !== chapter)
        groups.push({chapter, pages:[]});
      const speaker = name.trim() ? block(label + "margin-bottom:8px;", escapeText(name)) : "";
      const body = inline(text.trim(), ink);
      groups.at(-1).pages.push(fold
        ? '<details><summary style="' + label + 'cursor:pointer;">' + escapeText(name.trim() || "본문") +
          '</summary>' + block("padding-top:8px;", body) + '</details>'
        : speaker + body);
    }
    const divider = block("border-top:1px solid #ccbfae;margin:20px 0;font-size:0;line-height:0;", "&nbsp;");
    const boxes = groups.map(({chapter, pages}) => {
      let content = pages.join(divider);
      if (chapter?.title.trim()) {
        const heading = escapeText(chapter.title.trim());
        const style = ink + "font-weight:bold;font-size:18px;";
        const body = block("padding-top:16px;", content);
        content = chapter.fold
          ? '<details><summary style="' + style + 'cursor:pointer;">' +
            heading + '</summary>' + body + '</details>'
          : block(style, heading) + body;
      }
      return block("margin:14px 0;padding:18px;border-radius:8px;background:linear-gradient(#fffefa,#fffefa);", content);
    });
    if (!boxes.length) return "";
    return block("max-width:660px;margin:auto;padding:22px 16px;background:linear-gradient(#f7f2ea,#f7f2ea);" +
      "color:#302d2b;" + guard + "font:16px/1.85 " + font + ";word-break:break-word;",
      block("border-top:3px solid " + color + ";padding:22px 0;text-align:center;",
        (subtitle.trim() ? block(label, escapeText(subtitle)) : "") +
        block("font-size:26px;font-weight:bold;margin:8px 0;", escapeText(title || "무제")) +
        tags.split(",").map(t => t.trim()).filter(Boolean).map(t =>
          '<span style="display:inline-block;margin:3px;padding:1px 10px;border:1px solid #ccbfae;border-radius:20px;font-size:13px;">' +
          escapeText(t) + '</span>').join("")) +
      boxes.join("") +
      block("text-align:center;font-size:12px;padding-top:10px;", "© Softbound"));
  }

  // 다른 메시지의 번역이 섞이지 않도록 공백 차이까지만 허용한다.
  async function cachedText(source) {
    const valid = value => typeof value === "string" && value.trim();
    let failed = false;
    if (typeof Risuai.getTranslationCache === "function") {
      try {
        const hit = await Risuai.getTranslationCache(source);
        if (valid(hit)) return hit;
      } catch { failed = true; }
    }
    const normalize = text => text.trim().replace(/\s+/g, " ");
    if (typeof Risuai.searchTranslationCache === "function") {
      const key = normalize(source);
      const chunk = key.split(" ").sort((a,b) => b.length-a.length)[0].slice(0,64);
      const matches = await Risuai.searchTranslationCache(chunk);
      if (!Array.isArray(matches)) throw new Error("캐시 검색 실패");
      const values = new Set(matches.filter(item => typeof item?.key === "string" &&
        normalize(item.key) === key && valid(item.value)).map(item => item.value));
      if (values.size === 1) return [...values][0];
    }
    if (failed) throw new Error("캐시 조회 실패");
    return null;
  }

  function splitText(text, pos) {
    let left = text.slice(0,pos), right = text.slice(pos);
    if (!left.trim() || !right.trim() || /[\uD800-\uDBFF]$/.test(left)) return null;
    for (const match of text.matchAll(/(<span class=["'](?:accent|thought)["']>)([\s\S]*?)<\/span>/g)) {
      const start = match.index + match[1].length, end = start + match[2].length;
      if (pos <= match.index || pos >= match.index + match[0].length) continue;
      if (pos < start || pos > end) return null;
      if (pos === start) return splitText(text, match.index);
      if (pos === end) return splitText(text, match.index + match[0].length);
      left += "</span>";
      right = match[1] + right;
    }
    return [left,right];
  }

  async function readChat() {
    const ci = await Risuai.getCurrentCharacterIndex();
    const index = await Risuai.getCurrentChatIndex();
    const character = await Risuai.getCharacter();
    const chat = character?.chats?.[index] ?? await Risuai.getChatFromIndex(ci, index);
    const bot = character?.name || character?.data?.name || "캐릭터";
    const rows = Array.isArray(chat) ? chat : chat?.message;
    if (!Array.isArray(rows)) throw new Error("현재 채팅을 읽을 수 없습니다.");
    function recentMessages(limit) {
      const messages = [];
      for (let i = rows.length - 1; i >= 0 && (!limit || messages.length < limit); i--) {
        const m = rows[i];
        if (!["user", "char", "assistant"].includes(m?.role) || typeof m.data !== "string" || !m.data.trim()) continue;
        messages.push({name:m.role === "user" ? "나" : bot, text:m.data, number:i+1});
      }
      return messages.reverse();
    }
    return {bot, title:chat.name || bot, recentMessages};
  }

  // HTML 소스는 서식 없이 문자열 그대로 복사한다.
  function legacyCopy(text, useEvent) {
    const selection = window.getSelection();
    const previous = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
    const temp = document.createElement(useEvent ? "span" : "textarea");
    temp.style.cssText = "position:fixed;left:0;top:0;opacity:0.01;width:1px;height:1px;pointer-events:none";
    let written = false;
    function intercept(event) {
      if (!event.clipboardData) return;
      event.clipboardData.setData("text/plain", text);
      event.preventDefault();
      written = true;
    }
    try {
      document.body.append(temp);
      if (useEvent) {
        temp.textContent = "Softbound";
        selection.selectAllChildren(temp);
        document.addEventListener("copy", intercept, true);
      } else {
        temp.readOnly = true;
        temp.value = text;
        temp.select();
        temp.setSelectionRange(0, text.length);
      }
      return document.execCommand("copy") && (!useEvent || written);
    } catch { return false; }
    finally {
      document.removeEventListener("copy", intercept, true);
      temp.remove();
      selection?.removeAllRanges();
      if (previous) selection.addRange(previous);
    }
  }

  async function copySource(text) {
    if (legacyCopy(text, true)) return true;
    let timeout;
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => { timeout = setTimeout(reject, 1600); })
      ]);
      return true;
    } catch {
      return legacyCopy(text, false);
    } finally { clearTimeout(timeout); }
  }

  async function openEditor() {
    document.body.innerHTML = `
      <style>
        *{box-sizing:border-box}body{margin:0;background:#ebe7df;color:#322e2a;font:15px/1.6 sans-serif}
        main,nav{max-width:720px;margin:auto;padding:16px}
        nav,#editor>details>summary,.row,footer{display:flex;align-items:center;justify-content:space-between;gap:8px}
        nav{font:bold 25px Georgia}button,select,input,textarea{font:inherit;color:inherit;border:1px solid #d9d2c7;border-radius:9px;background:#fffefa;padding:9px}
        button{font:600 14px sans-serif;cursor:pointer;min-height:42px}
        input:not([type=checkbox]):not([type=radio]),textarea,select{width:100%;font-size:16px}
        input[type=checkbox]{width:19px;height:19px;accent-color:#754334}
        #editor>details,article{background:#f9f7f3;padding:14px;margin-bottom:10px;border-radius:12px}
        #editor>details>summary{cursor:pointer;font-weight:bold}label{display:block;margin:8px 0}small{color:#675e54}
        footer{position:sticky;bottom:0;background:#ebe7df;padding:12px 0}
        footer button{flex:1}#copy{background:#693f34;color:white}#preview{overflow-wrap:anywhere}
        button:disabled{opacity:.5;cursor:default}
        .snippet{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;color:#675e54}
        #list label{cursor:pointer;padding:12px;background:#f9f7f3;border-radius:10px;border:1px solid transparent}
        #list label:has(:checked){border-color:#804633}
        #list input{flex:none}h1,h2{font-size:18px;margin:0 0 12px}
        #cards article{margin:0;overflow-wrap:anywhere}
        #cards .chapter{background:#dfcdbb;border-top:3px solid #804633}
        #cards .inside{margin-left:10px;border-left:3px solid #b98f74}
        #cards .end{background:#dfcdbb;padding:6px 12px}
        .insert,.tools,.checks{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
        .insert{justify-content:center;padding:5px 0}
        .insert button{background:transparent;border:0;color:#754334}
        .tools strong{flex:1;min-width:70px;font-size:14px}
        .tools button{min-width:40px}
        .checks label{display:flex;align-items:center;font-size:14px}
        #cards textarea{resize:vertical;line-height:1.6;margin-top:8px}
        #cards input{min-width:0}
        #cards article,#cards textarea{scroll-margin:12vh}
        #setup{background:#faf7f2;border-radius:14px;padding:10px;margin-bottom:12px}
        #setup .row>label{flex:1;text-align:center;cursor:pointer;margin:3px 0;padding:10px 0;border-radius:9px}
        #setup label:has(:checked){background:#693f34;color:white}
        #setup input[type=radio]{position:absolute;opacity:0;width:1px}
        #setup label:focus-within{outline:2px solid #b98f74}
        #setup label:has(:disabled){opacity:.5;cursor:default}
        #setup #limit{width:78px;text-align:center}
        #setup small{display:block;margin:6px 4px}
        nav{position:sticky;top:0;background:#ebe7df;z-index:3;border-bottom:1px solid #d9d2c7}
        #changes{white-space:pre-wrap;overflow-wrap:anywhere;max-height:32vh;overflow:auto}
        #result{margin-top:32px;padding-top:14px;border-top:1px solid #ccbfae;scroll-margin-top:86px;min-height:calc(100dvh - 132px)}
        #result>.row{margin-bottom:12px}
        #preview{overflow-wrap:anywhere}
        footer button{padding:6px 2px}
        [hidden]{display:none!important}
      </style>
      <nav>Softbound<button id="close">닫기</button></nav>
      <main>
        <section id="picker">
          <h1>01　메시지 선택</h1>
          <div id="setup" inert>
            <div class="row">
              <label><input type="radio" name="mode" id="raw" checked>원문</label>
              <label><input type="radio" name="mode" id="cached">번역 캐시</label>
            </div>
            <div class="row">
              <label><input type="radio" name="scope" id="recent" checked>최근 N개</label>
              <label><input type="radio" name="scope" id="everything">전체</label>
              <input aria-label="최근 메시지 수" id="limit" type="number" inputmode="numeric" value="30" required min="1" step="1">
            </div>
            <small id="cacheInfo" role="status">메시지를 불러오는 중…</small>
          </div>
          <div class="row"><strong id="count"></strong><button id="all" disabled>전체 선택</button></div>
          <div id="list"></div>
          <footer><button id="next" disabled>카드 편집 →</button></footer>
        </section>
        <section id="editor" hidden>
        <h1>02　카드 편집</h1>
        <details><summary>표지와 디자인 ＋</summary>
          <label>제목<input id="title"></label><label>태그 (쉼표로 구분)<input id="tags"></label>
          <label>부제 (선택)<input id="subtitle"></label>
          <div class="row"><select id="color" aria-label="강조색"><option value="#804633">밤색</option><option value="#285c50">청록</option></select>
          <select id="font" aria-label="글꼴"><option value="serif">명조</option><option value="sans-serif">고딕</option></select></div>
        </details>
        <details id="regex"><summary>정규식 치환 ＋</summary>
          <div id="rules"></div>
          <button type="button" id="addRule">규칙 추가</button>
          <div id="changes" role="status"></div>
        </details>
        <small>챕터 아래의 카드는 다음 챕터나 ‘챕터 끝’까지 함께 묶여요. ↑ ↓로 위치를 바꿀 수 있어요.</small>
        <div id="cards"></div>
        <small>창을 닫으면 편집한 사본이 사라집니다.</small>
        <section id="result"><div class="row"><strong>미리보기</strong></div><div id="preview"></div></section>
        <footer><button id="back">← 선택</button><button id="peek">미리보기 ↓</button><button id="copy">소스 복사</button></footer>
        </section>
        <div role="status" id="status"></div><textarea id="source" readonly hidden rows="5" aria-label="복사용 HTML"></textarea>
      </main>`;
    const el = id => document.getElementById(id);
    const supported = ["getTranslationCache","searchTranslationCache"].some(key => typeof Risuai[key] === "function");
    const setup = el("setup");
    const cacheInfo = el("cacheInfo");
    const prefKey = "softbound.import";
    let closed = false;
    el("close").onclick = () => {
      closed = true;
      syncJump();
      Risuai.hideContainer();
    };
    await Risuai.showContainer("fullscreen");
    let chat;
    try {
      chat = await readChat();
    } catch (error) {
      cacheInfo.textContent = error.message;
      return;
    }
    let prefs = {};
    try {
      prefs = JSON.parse(await Risuai.pluginStorage?.getItem(prefKey)) || {};
    } catch { /* 저장소가 없으면 기본값 사용 */ }
    if (closed || !setup.isConnected) return;
    el("cached").disabled = !supported;
    el("cached").checked = supported && prefs.cached === true;
    el("everything").checked = prefs.all === true;
    if (Number.isSafeInteger(prefs.limit) && prefs.limit > 0) el("limit").value = prefs.limit;
    setup.inert = false;
    el("title").value = chat.title;
    el("tags").value = chat.bot;
    let rows = [];
    let nodes = [];
    const known = new Map();
    function makeRow({name, text, number}) {
      const label = document.createElement("label");
      label.innerHTML = '<span class="row"><strong></strong><input type="checkbox"></span><span class="snippet"></span>';
      const caption = number + " · " + name;
      label.querySelector("strong").textContent = caption;
      return { caption, name, text, original:text, label, check:label.querySelector("input"), snippet:label.querySelector(".snippet") };
    }

    function refreshSnippets() {
      for (const row of rows) {
        const plain = row.text.replace(/<\/?span\b[^>]*>/gi, "").replace(/\s+/g, " ").trim();
        row.snippet.textContent = plain.length > 90 ? plain.slice(0, 90) + "…" : plain || "(빈 메시지)";
      }
    }

    let selected = [];
    let loading = false;
    let generation = 0;
    let timer;
    let saving = Promise.resolve();
    async function reload(save = true) {
      clearTimeout(timer);
      const limit = el("limit");
      limit.hidden = el("everything").checked;
      if (!limit.hidden && (!limit.validity.valid || !Number.isSafeInteger(limit.valueAsNumber))) {
        cacheInfo.textContent = "최근 메시지 수를 1 이상의 정수로 입력해 주세요.";
        return;
      }
      const id = ++generation;
      const current = () => id === generation && !closed && setup.isConnected;
      const cached = el("cached").checked;
      if (save) {
        const value = JSON.stringify({cached, all:limit.hidden, limit:limit.valueAsNumber});
        saving = saving.then(() => Risuai.pluginStorage?.setItem(prefKey, value)).catch(() => {});
      }

      // 범위 밖의 카드는 숨기고, 새로 불러온 과거 메시지만 앞에 붙인다.
      for (const row of rows) row.visible = false;
      const added = [];
      rows = chat.recentMessages(limit.hidden ? 0 : limit.valueAsNumber).map(message => {
        let row = known.get(message.number);
        if (!row) {
          row = makeRow(message);
          known.set(message.number, row);
          added.push(row);
        }
        row.visible = true;
        if (!row.edited) row.text = row.original;
        return row;
      });
      if (added.length) nodes = added.concat(nodes);
      const list = el("list");
      list.replaceChildren();
      for (const row of rows) list.append(row.label);
      refreshSnippets();
      const targets = rows.filter(row => !row.edited);
      const protectedCount = rows.length - targets.length;
      const note = protectedCount ? " · 편집 유지 " + protectedCount + "개" : "";
      loading = cached && targets.length > 0;
      updateSelection();
      if (!loading) {
        cacheInfo.textContent = !rows.length ? "내보낼 메시지가 없습니다." :
          (supported ? "메시지 " + rows.length + "개" : "번역 캐시 미지원 · 원문 표시") + note;
        return;
      }
      const lookup = new Map();
      let found = 0, errors = 0, cursor = 0;
      async function worker() {
        while (current() && cursor < targets.length) {
          const row = targets[cursor++];
          cacheInfo.textContent = "번역 캐시 조회 중 · " + cursor + " / " + targets.length;
          try {
            if (!lookup.has(row.original)) lookup.set(row.original, cachedText(row.original));
            const translated = await lookup.get(row.original);
            if (!current()) return;
            if (translated) {
              row.text = translated;
              found++;
            }
          } catch { errors++; }
        }
      }
      await Promise.all(Array.from({length:4}, worker));
      if (!current()) return;
      refreshSnippets();
      cacheInfo.textContent = "번역 " + found + "개 · 원문 " + (targets.length-found) + "개" +
        (errors ? " (조회 오류 " + errors + "개)" : "") + note;
      loading = false;
      updateSelection();
    }
    setup.onchange = () => reload();
    el("limit").oninput = () => {
      clearTimeout(timer);
      timer = setTimeout(reload, 350);
    };
    function updateSelection() {
      selected = rows.filter(row => row.check.checked);
      el("count").textContent = selected.length + " / " + rows.length + "개 선택";
      el("all").textContent = selected.length === rows.length ? "전체 해제" : "전체 선택";
      el("next").disabled = loading || (!selected.length && !nodes.some(n => !n.check && !n.kind));
      el("all").disabled = loading || !rows.length;
      el("list").inert = loading;
    }
    el("list").onchange = updateSelection;
    el("all").onclick = () => {
      const select = selected.length < rows.length;
      rows.forEach(row => row.check.checked = select);
      updateSelection();
    };

    let previewTimer;
    function refreshPreview() {
      clearTimeout(previewTimer);
      if (!closed && setup.isConnected) el("preview").innerHTML = exportHTML() || "본문을 입력해 주세요.";
    }
    function update() {
      requestAnimationFrame(syncJump);
      clearTimeout(previewTimer);
      previewTimer = setTimeout(refreshPreview, 150);
      el("status").textContent = "";
      el("source").hidden = true;
      el("copy").disabled = !nodes.some(n => !n.kind && (!n.check || (n.visible && n.check.checked)) && n.text.trim());
    }

    function exportHTML() {
      const options = {};
      for (const key of ["title","subtitle","tags","color","font"]) options[key] = el(key).value;
      const rules = [];
      let invalid = 0;
      for (const row of el("rules").children) {
        if (!row.querySelector(".enabled").checked) continue;
        const pattern = row.querySelector(".pattern").value;
        if (!pattern) continue;
        try {
          rules.push([new RegExp(pattern, row.querySelector(".flags").value), row.querySelector(".replacement").value]);
        } catch (_) { invalid++; }
      }
      el("changes").textContent = invalid ? "잘못된 규칙 " + invalid + "개 제외" : "";
      const messages = layout().filter(item => !item.node.kind)
        .map(({node, chapter}) => ({name:node.name, text:rules.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), node.text), fold:node.fold, chapter}));
      return render({...options, messages});
    }

    // 편집 순서가 소속을 결정한다. 선택 해제된 원본 카드는 자리를 유지한다.
    function layout() {
      let chapter = null;
      const items = [];
      for (const node of nodes) {
        if (node.check && (!node.visible || !node.check.checked)) continue;
        if (node.kind === "chapter") chapter = node;
        if (node.kind === "end") chapter = null;
        items.push({node, chapter});
      }
      return items;
    }

    function action(parent, title, run) {
      const button = document.createElement("button");
      button.textContent = title;
      button.onclick = run;
      parent.append(button);
      return button;
    }

    function draw(focus) {
      const cards = el("cards");
      const items = layout();
      cards.replaceChildren();
      let target;
      function insertBar(after, chapter) {
        const bar = document.createElement("div");
        bar.className = "insert";
        function insert(node) {
          nodes.splice(nodes.indexOf(after)+1, 0, node);
          draw(node);
        }
        action(bar, "＋ 챕터", () => insert({kind:"chapter", title:"", fold:true}));
        action(bar, "＋ 카드", () => insert({name:"", text:""}));
        if (chapter) action(bar, "챕터 끝", () => insert({kind:"end"}));
        cards.append(bar);
      }
      insertBar(null, null);
      let number = 0;
      items.forEach(({node, chapter}, i) => {
        const box = document.createElement("article");
        box.className = node.kind || (chapter ? "inside" : "single");
        if (node === focus) target = box;
        const tools = document.createElement("div");
        tools.className = "tools";
        const caption = document.createElement("strong");
        caption.textContent = node.kind === "chapter" ? "CHAPTER " + String(++number).padStart(2,"0")
          : node.kind === "end" ? "챕터 끝" : node.caption || "새 카드";
        tools.append(caption);
        box.append(tools);
        for (const delta of [-1,1]) {
          const other = items[i+delta]?.node;
          const move = action(tools, delta < 0 ? "↑" : "↓", () => {
            const from = nodes.indexOf(node), to = nodes.indexOf(other);
            [nodes[from], nodes[to]] = [nodes[to], nodes[from]];
            draw(node);
          });
          move.disabled = !other;
          move.setAttribute("aria-label", delta < 0 ? "위로 이동" : "아래로 이동");
        }
        action(tools, node.check ? "제외" : "삭제", () => {
          if (node.check) {
            node.check.checked = false;
            updateSelection();
          } else {
            if ((node.title || node.text) && !confirm("이 항목을 삭제할까요? 다른 카드는 유지됩니다.")) return;
            nodes.splice(nodes.indexOf(node), 1);
          }
          draw();
        });

        function field(key, hint, multiline=false) {
          const input = document.createElement(multiline ? "textarea" : "input");
          if (multiline) input.rows = 4;
          input.placeholder = hint;
          input.setAttribute("aria-label", hint);
          input.value = node[key];
          input.oninput = () => { node[key] = input.value; node.edited = true; };
          box.append(input);
          return input;
        }
        if (!node.kind || node.kind === "chapter") {
          const chapter = node.kind === "chapter";
          const title = chapter ? field("title","챕터 제목 (비우면 헤더 생략)") : null;
          const label = document.createElement("label");
          const fold = document.createElement("input");
          fold.type = "checkbox";
          const sync = () => {
            fold.disabled = chapter && !node.title.trim();
            fold.checked = !fold.disabled && !!node.fold;
          };
          if (title) title.addEventListener("input", sync);
          sync();
          fold.oninput = () => { node.fold = fold.checked; };
          label.append(fold, chapter ? " 챕터 접기" : " HTML에서 카드 접기");
          box.append(label);
        }
        if (!node.kind) {
          if (!node.check) field("name","화자 이름 (선택)");
          const draft = field("text","카드 본문",true);
          const hint = document.createElement("small");
          hint.setAttribute("role","status");
          action(box, "커서에서 나누기", () => {
            const parts = splitText(draft.value, draft.selectionStart);
            if (!parts) {
              hint.textContent = "본문 중간에 커서를 놓아 주세요.";

              return;
            }
            node.text = parts[0];
            node.edited = true;
            const tail = {name:node.name, text:parts[1], caption:"분리한 카드", fold:node.fold};
            nodes.splice(nodes.indexOf(node)+1, 0, tail);
            draw(tail);
          });
          box.append(hint);
        }
        cards.append(box);
        insertBar(node, chapter);
      });
      update();
      if (target) {
        target.scrollIntoView({block:"nearest"});

      }
    }
    let editScroll = 0;
    function inPreview() {
      const top = document.querySelector("nav").getBoundingClientRect().bottom;
      const bottom = el("peek").parentElement.getBoundingClientRect().top;
      return el("result").getBoundingClientRect().top <= (top + bottom) / 2;
    }
    function syncJump() {
      if (!setup.isConnected || closed) {
        window.removeEventListener("scroll", syncJump);
        window.removeEventListener("resize", syncJump);
        return;
      }
      if (!el("editor").hidden) el("peek").textContent = inPreview() ? "편집으로 ↑" : "미리보기 ↓";
    }
    window.addEventListener("scroll", syncJump, {passive:true});
    window.addEventListener("resize", syncJump);
    el("peek").onclick = () => {
      if (inPreview()) window.scrollTo(0,editScroll);
      else {
        editScroll = window.scrollY;
        refreshPreview();
        el("result").scrollIntoView();
      }
      syncJump();
    };
    el("addRule").onclick = () => {
      const row = document.createElement("div");
      row.innerHTML = `<label><input class="enabled" type="checkbox" checked> 사용</label>
        <label>찾기<input class="pattern" placeholder="패턴"></label>
        <label>옵션<input class="flags" value="g"></label>
        <label>바꾸기<input class="replacement" placeholder="$1 사용 가능"></label>
        <button type="button" class="remove">삭제</button>`;
      row.querySelector(".remove").onclick = () => { row.remove(); update(); };
      el("rules").append(row);
      update();
    };
    el("editor").oninput = update;
    let listScroll = 0;
    el("next").onclick = () => {
      listScroll = window.scrollY;
      draw();
      el("picker").hidden = true;
      el("editor").hidden = false;
      window.scrollTo(0,0);
    };
    el("back").onclick = () => {
      updateSelection();
      refreshSnippets();
      el("editor").hidden = true;
      el("picker").hidden = false;
      el("status").textContent = "";
      el("source").hidden = true;
      window.scrollTo(0,listScroll);
    };
    el("copy").onclick = async () => {
      const html = exportHTML();
      if (!html) { el("status").textContent = "본문을 입력해 주세요."; return; }
      const success = await copySource(html);
      if (closed || !setup.isConnected) return;
      el("source").hidden = success;
      if (!success) {
        el("source").value = html;
        el("source").scrollIntoView({block:"center"});
      }
      el("status").textContent = success ? "HTML 소스를 복사했습니다." : "아래 소스를 길게 눌러 복사해 주세요.";
      if (success) {
        el("copy").textContent = "복사 완료";
        setTimeout(() => { if (setup.isConnected) el("copy").textContent = "소스 복사"; }, 1600);
      }
    };
    await reload(false);
    if (closed || !setup.isConnected) return;
    window.scrollTo(0,0);
  }

  await Risuai.registerButton({name:"Softbound", icon:"📖", iconType:"html", location:"chat"}, openEditor);
})();
