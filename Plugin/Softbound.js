//@name Softbound
//@display-name Softbound · 채팅 로그
//@api 3.0
//@update-url https://raw.githubusercontent.com/hhja37984-AI/Softbound/refs/heads/main/Plugin/Softbound.js
//@version 0.22.0
//@description 선택한 대화를 아카라이브용 HTML로 편집하고 복사합니다.
(async () => {
  // Export · 게시용 HTML 생성
  const escapeText = value => String(value).replaceAll("\u200d", "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

  // 캐시 키는 원본 그대로 두고 화면과 출력에는 텍스트만 사용한다.
  function cleanText(text) {
    return String(text).replace(/<br\s*\/?\s*>/gi, "\n")
      .replace(/<\/?(?:span|b|strong|i|em|u|s|del|mark|small|sub|sup|font)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, "")
      .replace(/\r\n?/g, "\n");
  }
  // 번역 캐시에 포함된 기존 병기 span은 중첩을 포함해 통째로 제외한다.
  function cleanTranslation(text) {
    const tag = /<\/?span\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi;
    let depth = 0, cursor = 0, result = "", match;
    while ((match = tag.exec(text))) {
      if (!depth) result += text.slice(cursor, match.index);
      if (/^<\/span/i.test(match[0])) depth = Math.max(0, depth - 1);
      else if (!/\/\s*>$/.test(match[0])) depth++;
      cursor = tag.lastIndex;
    }
    if (!depth) result += text.slice(cursor);
    return cleanText(result).replace(/\n[\t ]*\n(?:[\t ]*\n)+/g, "\n\n").trim();
  }
  function inline(text) { return escapeText(text).replace(/\r?\n/g, "<br>"); }
  const splitParagraphs = text => text.split(/\r?\n[\t ]*\r?\n(?:[\t ]*\r?\n)*/);
  function pairOriginal(original, translated) {
    const source = splitParagraphs(original), target = splitParagraphs(translated);
    if (source.length === target.length) return source;
    const lines = source.flatMap(part => part.split("\n"));
    if (lines.length !== target.reduce((n, part) => n + part.split("\n").length, 0)) return null;
    let cursor = 0;
    return target.map(part => { const count = part.split("\n").length; const result = lines.slice(cursor, cursor + count).join("\n"); cursor += count; return result; });
  }
  const PROFILE_FRAME = 128;
  function profileGeometry(image, zoom, x, y) {
    const scale = zoom / 100, side = Math.max(1, Math.round(PROFILE_FRAME / scale));
    const width = image.naturalWidth, height = image.naturalHeight;
    return {side, left:Math.max(0, Math.round((width - side) * x / 100)), top:Math.max(0, Math.round((height - side) * y / 100)),
      padX:Math.max(0, Math.floor((side - width) / 2)), padY:Math.max(0, Math.floor((side - height) / 2)), scale};
  }
  function frameImageStyle(image, zoom, x, y) {
    const crop = profileGeometry(image, zoom, x, y), scale = crop.scale;
    return "position:absolute;max-width:none;width:" + (image.naturalWidth * scale) + "px;height:" + (image.naturalHeight * scale) + "px;left:" + ((crop.padX - crop.left) * scale) + "px;top:" + ((crop.padY - crop.top) * scale) + "px;border:0;";
  }
  function frameContainerStyle() { return "display:inline-block;position:relative;overflow:hidden;width:" + PROFILE_FRAME + "px;height:" + PROFILE_FRAME + "px;max-width:100%;"; }

  function render({title, tags, subtitle, color, font, fontSize, lineHeight, paragraphGap, letterSpacing, firstIndent, cardPadding, cardWidth, metadata, profiles, messages, chapterHeader, chapterNumber, editMode, originalMode, originalColor, originalSize, interactive = false}) {
    // 게시용 잉크와 기본 마커: Plugin/아카라이브_HTML_GUIDE_v8.0_개정판.md §§04,06.
    const guard = "background-color:rgba(0,0,0,0.004);";
    const inkStyle = shade => interactive ? "color:" + shade + ";" + guard : "color:transparent;text-shadow:0 0 0 " + shade + ";" + guard;
    const summaryStyle = interactive ? "cursor:pointer;" : "color:#302d2b;text-shadow:none;";
    const summaryText = (text, shade) => interactive ? text : '<span style="' + inkStyle(shade) + '">' + text + '</span>';
    const ink = inkStyle(color);
    const label = ink + "font-size:12px;font-weight:bold;letter-spacing:1px;";
    const block = (style, html) => '<div style="' + style + '">' + html + '</div>';
    const metaHTML = (metadata || []).filter(item => item.label.trim() && item.value.trim()).map(item => {
      let url = "";
      try {
        const candidate = item.url.trim();
        if (/^https?:\/\//i.test(candidate)) { const parsed = new URL(candidate); if ((parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.hostname) url = parsed.href; }
      } catch { /* 잘못된 링크는 텍스트로 표시 */ }
      const value = escapeText(item.value.trim());
      const attr = value => escapeText(value).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
      const content = url ? '<a href="' + attr(url) + '" target="_blank" rel="noopener noreferrer"><span style="display:inline-block;' + inkStyle(color) + '">' + value + '</span></a>' : value;
      return block("font-size:13px;margin-top:4px;", escapeText(item.label.trim()) + " · " + content);
    }).join("");
    const profileHTML = (profiles || []).filter(p => p.enabled && (p.name.trim() || p.description.trim() || p.image)).map(p => {
      let image = "";
      if (p.image && interactive) image = '<span data-profile-frame="' + p.id + '" style="' + frameContainerStyle() + '"><img src="' + p.image + '" alt="" style="' + frameImageStyle(p.decoded, p.zoom, p.x, p.y) + '"></span>';
      else if (p.image) image = '<span style="display:inline-block;width:128px;height:128px;max-width:128px;"><img src="' + p.image + '" alt="" width="128" height="128" class="fr-fic fr-dii" style="width:128px;height:128px;max-width:128px;border:0;"></span>';
      return block("margin-top:12px;", image + (p.name.trim() ? block(label, escapeText(p.name.trim())) : "") + (p.description.trim() ? block("font-size:13px;", inline(p.description.trim())) : ""));
    }).join("");
    const groups = [];
    for (const {name, text, chapter, cardOpen, cardEditorOpen, role, id, parts} of messages) {
      if (!text.trim() && !interactive) continue;
      if (!chapter || groups.at(-1)?.chapter !== chapter)
        groups.push({chapter, pages:[]});
      const showHeader = !!name.trim() || !cardOpen;
      const speakerText = name.trim() ? escapeText(name) : (interactive && !cardOpen ? (cardEditorOpen ? '▾' : '▸') : '&nbsp;');
      const cardToggle = interactive ? '<button type="button" data-card-fold="' + id + '" aria-pressed="' + String(!cardOpen) + '" aria-label="카드 접기 내보내기">' + (cardOpen ? '▽' : '▼') + '</button>' : '';
      const cardHeading = interactive && !cardOpen ? '<button type="button" class="fold-header" data-card-header="' + id + '" aria-expanded="' + String(cardEditorOpen) + '" aria-label="' + (cardEditorOpen ? '카드 내용 접기' : '카드 내용 펼치기') + '">' + speakerText + '</button>' : speakerText;
      const speaker = showHeader || interactive ? (interactive ? '<div data-header-inert style="' + label + 'position:relative;' + (showHeader ? 'padding:10px 0;' : '') + '">' + (showHeader ? cardHeading : '') + cardToggle + '</div>' : block(label + "padding:10px 0;", speakerText)) : "";
      const body = parts.map((part, partIndex) => {
        const originalStyle = inkStyle(originalColor) + "font-size:" + originalSize + "%;";
        const paragraphMatch = part.text.match(/^([^\n]*[가-힣][^\n]*)\n([^\n]*[A-Za-z][^\n]*)$/);
        const validParagraph = paragraphMatch && !/[가-힣]/.test(paragraphMatch[2]);
        let rendered = inline(part.text);
        if (validParagraph) {
          const original = inline(paragraphMatch[2]);
          rendered = inline(paragraphMatch[1]) + '<br><span style="' + originalStyle + '">' + original + '</span>';
        } else {
          const pattern = /“([^”()\n]*[가-힣][^”()\n]*?)\s+\(([^()\n]*[A-Za-z][^()\n가-힣]*)\)”|"([^"()\n]*[가-힣][^"()\n]*?)\s+\(([^()\n]*[A-Za-z][^()\n가-힣]*)\)"/g;
          let cursor = 0, result = "", match;
          while ((match = pattern.exec(part.text))) {
            const open = match[1] !== undefined ? "“" : '"', close = open === "“" ? "”" : '"';
            result += inline(part.text.slice(cursor, match.index) + open + (match[1] ?? match[3]) + " ") + '<span style="' + originalStyle + '">(' + inline(match[2] ?? match[4]) + ')</span>' + inline(close);
            cursor = pattern.lastIndex;
          }
          if (cursor) rendered = result + inline(part.text.slice(cursor));
        }
        const indentStyle = "text-indent:" + firstIndent + "em;";
        const content = interactive ? '<span class="para' + (part.hidden ? ' is-hidden' : '') + (part.selected ? ' is-selected' : '') + '" data-node="' + id + '" data-part="' + part.index + '" style="' + indentStyle + '">' + rendered + '</span>' : block(indentStyle, rendered);
        return '<div' + (interactive ? ' class="part-unit"' : '') + ' style="margin-top:' + (partIndex ? paragraphGap : 0) + 'px;">' + content + '</div>';
      }).join('');
      const card = interactive ? speaker + '<div data-card-body="' + id + '"' + (!cardOpen && !cardEditorOpen ? ' hidden' : '') + '>' + body + '</div>' : !cardOpen
        ? '<details><summary style="' + summaryStyle + "font-size:12px;font-weight:bold;letter-spacing:1px;padding:10px 0;" + '">' + summaryText(speakerText, color) + '</summary>' + body + '</details>'
        : speaker + body;
      groups.at(-1).pages.push(interactive ? '<div data-card="' + id + '">' + card + '</div>' : card);
    }
    const divider = block("border-top:1px solid #ccbfae;margin:20px 0;font-size:0;line-height:0;", "&nbsp;");
    const boxes = groups.map(({chapter, pages}, index) => {
      let content = pages.join(divider);
      if (chapterHeader) {
        const title = [chapterNumber ? "Chapter " + String(index + 1).padStart(2,"0") : "", chapter.title.trim()].filter(Boolean).join(" · ");
        const heading = title ? escapeText(title) : '&nbsp;';
        const strip = "padding:10px 0;border-bottom:1px solid #ccbfae;font-weight:bold;font-size:18px;";
        if (interactive) {
          const headingControl = !chapter.open ? '<button type="button" class="fold-header" data-chapter-header="' + chapter.id + '" aria-expanded="' + String(chapter.editorOpen) + '">' + heading + '</button>' : '<span>' + heading + '</span>';
          const toggle = '<button type="button" data-chapter-fold="' + chapter.id + '" aria-pressed="' + String(!chapter.open) + '" aria-label="챕터 접기 내보내기">' + (chapter.open ? '▽' : '▼') + '</button>';
          const header = '<div data-header-inert style="' + ink + strip + 'position:relative;">' + headingControl + toggle + '</div>';
          content = header + '<div data-chapter-body="' + chapter.id + '"' + (!chapter.open && !chapter.editorOpen ? ' hidden' : '') + ' style="padding-top:12px;">' + content + '</div>';
        } else if (!chapter.open) {
          content = '<details><summary style="' + summaryStyle + strip + '">' + summaryText(heading, color) + '</summary><div style="padding-top:12px;">' + content + '</div></details>';
        } else content = block(ink + strip, heading) + block("padding-top:12px;", content);
      }
      return block("margin:14px 0;padding:" + cardPadding + "px;border-radius:8px;background:linear-gradient(#fffefa,#fffefa);" + guard + inkStyle("#302d2b") + (interactive ? "--fold-pad:" + cardPadding + "px;" : ""), content);
    });
    if (!boxes.length) return "";
    return block((cardWidth ? "max-width:" + cardWidth + "px;" : "") + "margin:auto;font-family:" + font + ";font-size:" + fontSize + "px;line-height:" + lineHeight + ";letter-spacing:" + letterSpacing + "em;",
      block("border-top:3px solid " + color + ";padding:22px " + cardPadding + "px;text-align:center;background:linear-gradient(#fffefa,#fffefa);" + guard + inkStyle("#302d2b"),
        (subtitle.trim() ? block(label, escapeText(subtitle)) : "") +
        (title.trim() ? block("font-size:26px;font-weight:bold;margin:8px 0;", escapeText(title)) : "") +
        tags.split(",").map(t => t.trim()).filter(Boolean).map(t =>
          '<span style="display:inline-block;margin:3px;padding:1px 10px;border:1px solid #ccbfae;border-radius:20px;font-size:13px;">' +
          escapeText(t) + '</span>').join("") + metaHTML + profileHTML) +
      boxes.join("") +
      block("text-align:center;font-size:12px;padding-top:10px;", "© Softbound"));
  }

  // 성공한 캐시 조회와 확인된 미스는 플러그인 실행 중에만 보관한다.
  const translationMemory = new Map();
  // 다른 메시지의 번역이 섞이지 않도록 공백 차이까지만 허용한다.
  async function cachedText(source, current) {
    const valid = value => typeof value === "string" && value.trim();
    if (typeof Risuai.getTranslationCache === "function") {
      const hit = await Risuai.getTranslationCache(source);
      if (!current()) return null;
      return valid(hit) ? hit : null;
    }
    if (!current()) return null;
    const normalize = text => text.trim().replace(/\s+/g, " ");
    if (typeof Risuai.searchTranslationCache === "function") {
      const key = normalize(source);
      const chunk = key.split(" ").sort((a,b) => b.length-a.length)[0].slice(0,64);
      const matches = await Risuai.searchTranslationCache(chunk);
      if (!Array.isArray(matches)) throw new Error("캐시 검색 실패");
      const values = new Set(matches.filter(item => typeof item?.key === "string" &&
        item.key === source && valid(item.value)).map(item => item.value));
      if (values.size === 1) return [...values][0];
    }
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

  async function readChat(current) {
    const check = () => { if (!current()) throw new Error("닫힌 편집기"); };
    const ci = await Risuai.getCurrentCharacterIndex(); check();
    const index = await Risuai.getCurrentChatIndex(); check();
    const character = await Risuai.getCharacter(); check();
    const chat = character?.chats?.[index] ?? await Risuai.getChatFromIndex(ci, index); check();
    const bot = character?.name || character?.data?.name || "캐릭터";
    const rows = Array.isArray(chat) ? chat : chat?.message;
    if (!Array.isArray(rows)) throw new Error("현재 채팅을 읽을 수 없습니다.");
    function recentMessages(limit) {
      const messages = [];
      for (let i = rows.length - 1; i >= 0 && (!limit || messages.length < limit); i--) {
        const m = rows[i];
        if (!["user", "char", "assistant"].includes(m?.role) || typeof m.data !== "string" || !m.data.trim()) continue;
        messages.push({name:"", pickerName:m.role === "user" ? "나" : bot, role:m.role, text:m.data, number:i+1});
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

  async function copySource(text, signal) {
    if (legacyCopy(text, true)) return true;
    let timeout, abort;
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => { timeout = setTimeout(reject, 1600); abort = () => reject(new Error("closed")); signal.addEventListener("abort", abort, {once:true}); })
      ]);
      return true;
    } catch {
      return !signal.aborted && legacyCopy(text, false);
    } finally { clearTimeout(timeout); signal.removeEventListener("abort", abort); }
  }

  function richPlainText(html) {
    const root = document.createElement("div"); root.innerHTML = html;
    function read(node) {
      if (node.nodeType === Node.TEXT_NODE) return node.data;
      if (node.nodeType !== Node.ELEMENT_NODE) return "";
      if (node.tagName === "BR") return "\n";
      const text = [...node.childNodes].map(read).join("");
      return /^(DIV|P|DETAILS|SUMMARY)$/.test(node.tagName) ? text + "\n" : text;
    }
    return read(root).replace(/\n{3,}/g, "\n\n").trim();
  }
  function richLegacyCopy(html, plain) {
    const selection = window.getSelection(), previous = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
    const temp = document.createElement("span"); temp.textContent = "Softbound";
    temp.style.cssText = "position:fixed;left:0;top:0;opacity:0.01;pointer-events:none";
    let written = false;
    function copy(event) {
      if (!event.clipboardData) return;
      try { event.clipboardData.setData("text/html", html); event.clipboardData.setData("text/plain", plain); event.preventDefault(); written = true; } catch { /* 복사 실패 */ }
    }
    try { document.body.append(temp); selection.selectAllChildren(temp); document.addEventListener("copy", copy, true); return document.execCommand("copy") && written; }
    catch { return false; }
    finally { document.removeEventListener("copy", copy, true); temp.remove(); selection?.removeAllRanges(); if (previous) selection.addRange(previous); }
  }
  async function richCopy(html, plain, signal) {
    let timer, abort;
    try {
      if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") throw new Error("unsupported");
      const item = new ClipboardItem({"text/html":new Blob([html], {type:"text/html"}), "text/plain":new Blob([plain], {type:"text/plain"})});
      await Promise.race([navigator.clipboard.write([item]), new Promise((_, reject) => { timer = setTimeout(reject, 1600); abort = () => reject(new Error("closed")); signal.addEventListener("abort", abort, {once:true}); })]);
      return true;
    } catch { return !signal.aborted && richLegacyCopy(html, plain); }
    finally { clearTimeout(timer); if (abort) signal.removeEventListener("abort", abort); }
  }
  // Editor · 메시지 선택과 출력
  let activeCleanup = null;
  let settingsWrites = Promise.resolve();
  async function openEditor() {
    activeCleanup?.();
    const controller = new AbortController();
    let closed = false, timer, previewTimer, copyTimer, richTimer, generation = 0;
    function cleanup() {
      if (closed) return;
      closed = true; generation++;
      controller.abort();
      clearTimeout(timer); clearTimeout(previewTimer); clearTimeout(copyTimer); clearTimeout(richTimer);
      if (activeCleanup === cleanup) activeCleanup = null;
    }
    activeCleanup = cleanup;
    document.body.classList.remove("editor-active"); delete document.body.dataset.theme;
    document.body.innerHTML = `
      <style>
        *{box-sizing:border-box}body{margin:0;background:#ebe7df;color:#322e2a;font:15px/1.6 sans-serif}
        main{margin:auto;padding:16px}nav{max-width:720px;margin:auto;padding:16px}
        nav,#editor>details>summary,.row,footer{display:flex;align-items:center;justify-content:space-between;gap:8px}
        nav{font:bold 25px Georgia}button,select,input,textarea{font:inherit;color:inherit;border:1px solid #d9d2c7;border-radius:9px;background:#fffefa;padding:9px}
        button{font:600 14px sans-serif;cursor:pointer;min-height:42px}
        input:not([type=checkbox]):not([type=radio]),textarea,select{width:100%;font-size:16px}
        input[type=checkbox]{width:19px;height:19px;accent-color:#754334}
        #editor>details,article{background:#f9f7f3;padding:14px;margin-bottom:10px;border-radius:12px}
        #editor>details>summary{cursor:pointer;font-weight:bold}label{display:block;margin:8px 0}small{color:#675e54}
        footer{position:sticky;bottom:0;background:#ebe7df;padding:12px 0;z-index:2}
        footer button{flex:1}#copy{background:#693f34;color:white}#preview{overflow-wrap:anywhere}
        button:disabled{opacity:.5;cursor:default}
        .snippet{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;color:#675e54}
        #list label{cursor:pointer;padding:12px;background:#f9f7f3;border-radius:10px;border:1px solid transparent}
        #list label:has(:checked){border-color:#804633}
        #list input{flex:none}h1,h2{font-size:18px;margin:0 0 12px}
        #copyControls{position:relative;display:flex;flex:2;gap:4px;min-width:0}
        #copyMenuToggle{flex:none;min-width:42px} #copyRich{flex:1}
        #copyMenu{position:absolute;right:0;bottom:100%;background:#f9f7f3;border:1px solid #d9d2c7;border-radius:9px;padding:5px;z-index:2;white-space:nowrap}
        .profile-row{padding:10px 0;border-bottom:1px solid #d9d2c7} .profile-row textarea{min-height:70px} .profile-frame{vertical-align:top} .profile-sliders label{display:flex;align-items:center;gap:6px} .profile-sliders input{flex:1;min-width:0} .profile-sliders output{min-width:44px;text-align:right} .profile-actions{display:flex;gap:6px;flex-wrap:wrap}.profile-actions label{max-width:100%}.profile-file{display:block;max-width:100%;width:200px}
        .meta-row{display:grid;grid-template-columns:56px minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:center;margin:6px 0}
        .meta-row input{min-width:0}
        .meta-row .meta-wide{grid-column:2 / 4}
        .meta-row .meta-remove{grid-column:2 / 4;justify-self:end}
        #typographySettings input[type=checkbox]{justify-self:end}
        #setup{background:#faf7f2;border-radius:14px;padding:10px;margin-bottom:12px}
        #setup .row>label{flex:1;text-align:center;cursor:pointer;margin:3px 0;padding:10px 0;border-radius:9px}
        #setup label:has(:checked){background:#693f34;color:white}
        #setup input[type=radio]{position:absolute;opacity:0;width:1px}
        #setup label:focus-within{outline:2px solid #b98f74}
        #setup label:has(:disabled){opacity:.5;cursor:default}
        #setup #limit{width:78px;text-align:center}
        #setup small{display:block;margin:6px 4px}
        header{position:sticky;top:0;background:#ebe7df;z-index:3;border-bottom:1px solid #d9d2c7}
        #changes{white-space:pre-wrap;overflow-wrap:anywhere;max-height:32vh;overflow:auto}
        #result{min-height:calc(100dvh - 132px)}
        #settings{position:absolute;top:100%;left:50%;transform:translateX(-50%);width:100%;max-width:720px;height:0}
        #settingsPanel{position:absolute;top:0;left:0;right:0;max-height:calc(100dvh - 86px);overflow-y:auto;overscroll-behavior:contain;background:#ebe7df;padding:16px;border:1px solid #d9d2c7;border-radius:0 0 14px 14px;box-shadow:0 10px 22px #322e2a24;transform-origin:top;animation:menuOpen .2s ease-out}
        @keyframes menuOpen{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        #menuToggle{min-height:44px;min-width:44px}
        #settingsPanel details{background:#f9f7f3;padding:12px;margin-bottom:8px;border:1px solid #e0d8cd;border-radius:12px}
        #settingsPanel label{margin:7px 0}#settingsPanel details>summary{padding:2px 0}
        #typographySettings{padding:4px 2px;margin:8px 0;border-top:1px solid #d9d2c7;border-bottom:1px solid #d9d2c7}
        #settingsPanel summary{cursor:pointer;font-weight:bold}
        @media (prefers-reduced-motion:reduce){#settingsPanel{animation:none}}
        #preview{overflow-wrap:anywhere}
        #preview [data-speaker],#preview .para{cursor:pointer}
        #preview [data-card-fold],#preview [data-chapter-fold]{position:absolute;right:calc(-1 * var(--fold-pad, 18px) - 12px);top:0;z-index:1;display:inline-block;background:#fffefa;border:1px solid #c7b9a9;border-radius:8px;box-shadow:0 1px 3px #322e2a22;min-height:34px;min-width:30px;width:30px;height:34px;padding:0;color:#693f34;font-size:14px}
        #preview [data-card-fold][aria-pressed=true],#preview [data-chapter-fold][aria-pressed=true]{background:#693f34;color:white;border-color:#693f34}
        #preview .fold-header{display:block;width:100%;flex:1;text-align:left;font:inherit;color:inherit;background:transparent;border:0;border-radius:0;box-shadow:none;padding:0;min-height:40px;cursor:pointer}
        #headerList .header-card{margin-left:16px}
        #preview .para{display:block;white-space:normal}
        #preview .is-selected{outline:2px solid #a46b50;background:#f4dfce}
        #preview .is-hidden{opacity:.35}
        #testPanel{position:sticky;bottom:66px;z-index:1;display:flex;align-items:center;gap:6px;background:#f9f7f3;border:1px solid #d9d2c7;border-radius:10px;padding:6px;min-width:0}
        #testPanel button{min-height:36px;padding:5px 8px;flex:none;white-space:nowrap}
        #testPanel::before,footer::before{content:"";position:absolute;z-index:-1;top:0;bottom:0;left:-16px;right:-16px;background:inherit}
        #selectMode{flex:none}
        #selectActions{display:flex;align-items:center;gap:6px;overflow-x:auto;min-width:0;white-space:nowrap}
        #selectionInfo{flex:none}
        #testPanel button[aria-pressed="true"],#showHidden[aria-pressed="true"]{background:#693f34;color:#fff;border-color:#693f34}
        #editorTop{position:absolute;top:100%;right:max(16px,calc((100% - 688px)/2));height:0;z-index:1;padding:0}
        #settings{z-index:2}
        #preview .inline-field{display:block;width:100%;min-height:1.85em;overflow:hidden;resize:none;border:0;border-radius:0;padding:0;background:transparent;color:inherit;font:inherit;line-height:inherit;letter-spacing:inherit;text-indent:inherit;outline:none}
        #preview .inline-field:focus{outline:1px solid #b98f74}
        #preview .inline-paragraph{position:relative;margin:0}
        #preview .inline-paragraph.inline-hidden .inline-field{opacity:.4}
        footer button{padding:6px 2px}
        #typographySettings>label,#originalSettings>label:has(input[type=number]){display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,55%);align-items:center;gap:8px}
        .number-control{display:flex;align-items:center;gap:4px;min-width:0}.number-control input{width:0;flex:1;min-width:58px;text-align:center;padding:5px;appearance:textfield}.number-control input::-webkit-inner-spin-button,.number-control input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.number-control button{flex:none;min-width:36px;min-height:36px;padding:0}
        #chapterSettings .row{flex-wrap:wrap}#chapterSettings .row button{flex:1;min-width:85px}
        body.editor-active{background:#ffffff}body.editor-active[data-theme=dark]{background:#1a1a1d;color:#eee}
        @media(max-width:600px){body.editor-active{background:#f1f3f6}body.editor-active[data-theme=dark]{background:#111214}}
        body.editor-active[data-theme=dark] header,body.editor-active[data-theme=dark] footer{background:#1a1a1d;color:#eee}
        body.editor-active[data-theme=dark] #settingsPanel,body.editor-active[data-theme=dark] #settingsPanel details,body.editor-active[data-theme=dark] #testPanel{background:#323337;color:#eee}
        body.editor-active[data-theme=dark] #settingsPanel small,body.editor-active[data-theme=dark] #testPanel small{color:#ddd}
        body.editor-active[data-theme=dark] #settingsPanel button,body.editor-active[data-theme=dark] #settingsPanel input,body.editor-active[data-theme=dark] #settingsPanel select,body.editor-active[data-theme=dark] #settingsPanel textarea{color:#322e2a;background:#fffefa}
        body.editor-active[data-theme=dark] #showHidden{color:#322e2a;background:#fffefa}
        body.editor-active[data-theme=dark] #showHidden[aria-pressed=true]{color:#fff;background:#693f34;border-color:#693f34}
        body.editor-active[data-theme=dark] header button,body.editor-active[data-theme=dark] footer button,body.editor-active[data-theme=dark] #testPanel button{color:#322e2a}
        body.editor-active[data-theme=dark] #testPanel button[aria-pressed=true],body.editor-active[data-theme=dark] #showHidden[aria-pressed=true],body.editor-active[data-theme=dark] #copy{color:white}
        [hidden]{display:none!important}
      </style>
      <header><nav><span>Softbound</span><span><button id="themeToggle" type="button" hidden aria-label="편집 배경 전환" aria-pressed="false">☾</button> <button id="menuToggle" type="button" aria-expanded="false" aria-controls="settingsPanel">설정</button> <button id="close">닫기</button></span></nav>
      <div id="editorTop" hidden><button id="showHidden" type="button" aria-pressed="false">숨김 표시</button></div>
      <div id="settings"><div id="settingsPanel" hidden>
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
            <button id="refreshTranslations" type="button" disabled>번역 새로고침</button>
            <small id="cacheInfo" role="status">메시지를 불러오는 중…</small>
          </div>
          <div id="editorSettings" hidden>
        <details><summary>표지와 디자인</summary>
          <label>제목<input id="title"></label><label>태그 (쉼표로 구분)<input id="tags"></label>
          <label>부제 (선택)<input id="subtitle"></label>
          <div class="meta-row"><label for="model">Model</label><input id="model" class="meta-wide" placeholder="모델"></div>
          <div class="meta-row"><label for="prompt">Prompt</label><input id="prompt" placeholder="프롬프트"><input id="promptLink" aria-label="프롬프트 링크" placeholder="링크"></div>
          <div class="meta-row"><label for="bot">Bot</label><input id="bot" placeholder="봇 이름"><input id="botLink" aria-label="봇 링크" placeholder="링크"></div>
          <div id="customMeta"></div><button id="addMeta" type="button">항목 추가</button>
          <label>강조색<select id="color"><option value="#804633">밤색</option><option value="#285c50">청록</option></select></label>
        </details>
        <details id="profilesSettings"><summary>프로필</summary>
          <label>프로필 내보내기<select id="profileExport"><option value="webp">WebP 잘라내기</option><option value="png">PNG 잘라내기 (호환)</option></select></label>
          <small>WebP 미지원 시 PNG로 내보냅니다.</small>
          <div id="profiles"></div><button type="button" id="addProfile">사람 추가</button><small id="profileStatus" role="status"></small>
        </details>
        <details id="headerManagement"><summary>헤더 관리</summary><div id="headerList"></div></details>
        <details id="chapterSettings"><summary>챕터와 카드</summary>
          <label><input id="chapterHeader" type="checkbox" checked> 챕터 헤더</label><label><input id="chapterNumber" type="checkbox" checked> 챕터 번호</label>
          <div class="row"><button type="button" data-bulk="chapterOnly">챕터만 접기</button><button type="button" data-bulk="cardsOnly">카드만 접기</button><button type="button" data-bulk="none">모두 해제</button></div>
        </details>
        <div id="typographySettings">
          <label>카드 너비<select id="cardWidth"><option value="0">전체</option><option value="760">760px</option><option value="570">570px</option></select></label>
          <label>글꼴<select id="font"><option value="serif">명조</option><option value="sans-serif">고딕</option></select></label>
          <label>글자 크기 (px)<input id="fontSize" type="number" min="12" max="32" step="1" value="16"></label>
          <label>문단 간격 (px)<input id="paragraphGap" type="number" min="0" max="64" step="1" value="16"></label>
          <label>자간 (em)<input id="letterSpacing" type="number" min="-0.2" max="0.5" step="0.01" value="0"></label>
          <label>줄 간격<input id="lineHeight" type="number" min="1" max="3" step="0.05" value="1.85"></label>
          <label>첫 줄 들여쓰기<input id="firstIndent" type="checkbox"></label>
          <label>카드 안쪽 여백 (px)<input id="cardPadding" type="number" min="0" max="64" step="1" value="18"></label>
        </div>
        <details id="originalSettings"><summary>원문 병기</summary>
          <label>표시 방식<select id="originalMode"><option value="paragraph">문단</option><option value="quotes">대사</option></select></label>
          <label>원문 색상<input id="originalColor" type="color" value="#766b61"></label>
          <label>원문 크기 (%)<input id="originalSize" type="number" min="50" max="150" value="85"></label>
          <button id="applyOriginal" type="button">원문 병기 적용</button><small id="pairStatus" role="status"></small>
        </details>
        <details id="regex"><summary>정규식 치환</summary>
          <div id="rules"></div>
          <button type="button" id="addRule">규칙 추가</button>
          <div id="changes" role="status"></div>
        </details>
          </div>
      </div></div></header>
      <main>
        <section id="picker">
          <h1>01　메시지 선택</h1>
          <div class="row"><strong id="count"></strong><button id="all" disabled>전체 선택</button></div>
          <div id="list"></div>
          <footer><button id="next" disabled>결과 보기 →</button></footer>
        </section>
        <section id="editor" hidden>
        <section id="result"><div id="preview"></div></section>
        <!-- 이 패널은 기능 시험용 임시 UI이며 추후 교체할 수 있습니다. -->
        <div id="testPanel">
          <button id="selectMode" type="button" aria-pressed="false">문단 선택</button>
          <div id="selectActions" hidden>
            <button id="rangeMode" type="button" aria-pressed="false" disabled>두 점 범위 선택</button><button id="splitAbove" type="button">위에서 자르기</button><button id="splitBelow" type="button">아래에서 자르기</button><button id="hideSelected" type="button">선택 숨기기</button><button id="keepSelected" type="button">선택만 남기기</button><button id="restoreSelected" type="button">선택 복원</button><button id="groupSelected" type="button">카드 묶기</button><button id="ungroupSelected" type="button">묶음 해제</button><small id="selectionInfo" role="status"></small>
          </div>
        </div>
        <footer><button id="back">← 선택</button><div id="copyControls"><button id="copyMenuToggle" type="button" aria-label="코드 복사 메뉴" aria-expanded="false" aria-controls="copyMenu">⌃</button><button id="copyRich">서식 복사</button><div id="copyMenu" hidden><button id="copy" type="button">코드 복사</button></div></div></footer>
        </section>
        <div role="status" id="status"></div><textarea id="source" readonly hidden rows="5" aria-label="복사용 HTML"></textarea>
      </main>`;
    const el = id => document.getElementById(id);
    const supported = ["getTranslationCache","searchTranslationCache"].some(key => typeof Risuai[key] === "function");
    const setup = el("setup");
    const cacheInfo = el("cacheInfo");
    const menuToggle = el("menuToggle"), settingsPanel = el("settingsPanel");
    function closeMenu() {
      settingsPanel.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    }
    menuToggle.onclick = () => {
      const opening = settingsPanel.hidden;
      settingsPanel.hidden = !opening;
      menuToggle.setAttribute("aria-expanded", String(opening));
    };
    document.addEventListener("click", event => {
      if (!settingsPanel.hidden && !el("settings").contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
        if (!event.target.closest("#next, #back, #close, #themeToggle")) { event.preventDefault(); event.stopPropagation(); }
      }
    }, {capture:true, signal:controller.signal});
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !settingsPanel.hidden) { closeMenu(); menuToggle.focus(); }
    }, {signal:controller.signal});
    el("themeToggle").onclick = () => { const dark = document.body.dataset.theme !== "dark"; document.body.dataset.theme = dark ? "dark" : "light"; el("themeToggle").setAttribute("aria-pressed", String(dark)); el("themeToggle").textContent = dark ? "☀" : "☾"; el("themeToggle").setAttribute("aria-label", dark ? "밝은 배경으로 전환" : "어두운 배경으로 전환"); };
    const prefKey = "softbound.import";
    el("close").onclick = () => {
      cleanup();
      closeMenu();
      Risuai.hideContainer();
    };
    await Risuai.showContainer("fullscreen");
    if (closed || !setup.isConnected) return;
    let chat;
    try {
      chat = await readChat(() => !closed && setup.isConnected);
    } catch (error) {
      if (closed || !setup.isConnected) return;
      cacheInfo.textContent = error.message;
      el("status").textContent = error.message;
      return;
    }
    if (closed || !setup.isConnected) return;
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
    el("bot").value = chat.bot;
    let rows = [];
    let nodes = [];
    let nextCardId = -1;
    const known = new Map();
    let nextChapterId = 0;
    const newChapter = () => ({id:++nextChapterId, title:"", open:true, editorOpen:true});
    function makeRow({name, pickerName, role, text, number}) {
      const label = document.createElement("label");
      label.innerHTML = '<span class="row"><strong></strong><input type="checkbox"></span><span class="snippet"></span>';
      const caption = number + " · " + pickerName;
      label.querySelector("strong").textContent = caption;
      return { id:number, chapter:newChapter(), cardOpen:true, cardEditorOpen:true, role, caption, name, text:cleanText(text), imported:cleanText(text), original:text, pairs:null, pairIssue:false, hiddenParts:new Set(), label, check:label.querySelector("input"), snippet:label.querySelector(".snippet") };
    }

    function refreshSnippet(row) {
      const plain = row.imported.replace(/\s+/g, " ").trim();
      row.snippet.textContent = plain.length > 90 ? plain.slice(0, 90) + "…" : plain || "(빈 메시지)";
    }
    function refreshSnippets() { for (const row of rows) refreshSnippet(row); }

    let selected = [];
    let loading = false;
    let saving = Promise.resolve();
    const verifiedThisOpen = new Set();
    function applyImported(row, translated, updateDraft) {
      const original = cleanText(row.original);
      row.imported = translated ? cleanTranslation(translated) || original : original;
      if (updateDraft && !row.locked && !row.edited && !row.hiddenParts.size) {
        row.text = row.imported;
        row.pairs = translated && original.trim() !== row.text.trim() ? pairOriginal(original, row.text) : null;
        row.pairIssue = !!translated && original.trim() !== row.text.trim() && !row.pairs;
      }
    }
    async function reload(save = true, force = false) {
      clearTimeout(timer);
      const id = ++generation, current = () => id === generation && !closed && setup.isConnected;
      const limit = el("limit"), cached = el("cached").checked;
      limit.hidden = el("everything").checked;
      el("refreshTranslations").disabled = !cached || !supported;
      if (!limit.hidden && (!limit.validity.valid || !Number.isSafeInteger(limit.valueAsNumber))) {
        loading = false; updateSelection();
        cacheInfo.textContent = "최근 메시지 수를 1 이상의 정수로 입력해 주세요."; return;
      }
      if (save) {
        const value = JSON.stringify({cached, all:limit.hidden, limit:limit.valueAsNumber});
        saving = saving.then(() => !closed && Risuai.pluginStorage?.setItem(prefKey, value)).catch(() => {});
      }
      for (const row of rows) row.visible = false;
      const added = [];
      rows = chat.recentMessages(limit.hidden ? 0 : limit.valueAsNumber).map(message => {
        let row = known.get(message.number);
        if (!row) { row = makeRow(message); known.set(message.number, row); added.push(row); }
        row.visible = true;
        applyImported(row, cached && translationMemory.has(row.original) ? translationMemory.get(row.original) : null, true);
        return row;
      });
      if (added.length) nodes = added.concat(nodes);
      const list = el("list"); list.replaceChildren(); for (const row of rows) list.append(row.label);
      refreshSnippets();
      const targets = cached ? rows.filter(row => force || !verifiedThisOpen.has(row.original)) : [];
      loading = targets.length > 0 && targets.every(row => !translationMemory.has(row.original));
      updateSelection();
      if (!targets.length) {
        cacheInfo.textContent = !rows.length ? "내보낼 메시지가 없습니다." : (cached ? "번역 캐시 확인 완료" : supported ? "원문 " + rows.length + "개" : "번역 캐시 미지원 · 원문 표시");
        return;
      }
      const lookup = new Map(); let errors = 0, cursor = 0;
      async function worker() {
        while (current() && cursor < targets.length) {
          const row = targets[cursor++];
          cacheInfo.textContent = "번역 캐시 확인 중 · " + cursor + " / " + targets.length;
          try {
            if (!lookup.has(row.original)) lookup.set(row.original, cachedText(row.original, current));
            const translated = await lookup.get(row.original);
            if (!current()) return;
            translationMemory.set(row.original, translated); verifiedThisOpen.add(row.original);
            applyImported(row, translated, el("editor").hidden);
            refreshSnippet(row);
          } catch { if (current()) errors++; }
        }
      }
      await Promise.all(Array.from({length:4}, worker));
      if (!current()) return;
      const found = rows.filter(row => !!translationMemory.get(row.original)).length;
      cacheInfo.textContent = "번역 " + found + "개 · 원문 " + (rows.length - found) + "개" + (errors ? " (조회 오류 " + errors + "개 · 이전 결과 유지)" : "");
      loading = false; updateSelection();
    }
    setup.onchange = () => reload();
    el("refreshTranslations").onclick = () => reload(false, true);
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

    let pendingAnchor = null;
    function refreshPreview() {
      clearTimeout(previewTimer);
      if (!closed && setup.isConnected) {
        const anchor = pendingAnchor; pendingAnchor = null;
        const restore = anchor && !el("editor").hidden && Math.abs(window.scrollY - anchor.scrollY) < 2;
        el("preview").innerHTML = buildHTML(true) || "표시할 본문이 없습니다. 숨긴 문단은 ‘숨김 표시’에서 복원할 수 있습니다."; syncPanel(); syncHeaderList();
        if (restore) {
          const part = el("preview").querySelector('[data-node="' + anchor.id + '"][data-part="' + anchor.index + '"]');
          if (part) { const shift = part.getBoundingClientRect().top - anchor.top; if (Math.abs(shift) > .5) window.scrollBy(0, shift); }
        }
      }
    }
    function update() {
      clearTimeout(previewTimer);
      previewTimer = setTimeout(refreshPreview, 150);
      el("status").textContent = "";
      el("source").hidden = true;
      const hasOutput = layout().some(({node}) => !node.kind && paragraphs(node).some((text, i) => !node.hiddenParts.has(i) && text.trim()));
      el("copy").disabled = !hasOutput; el("copyRich").disabled = !hasOutput;
    }

    function exportHTML() { return buildHTML(false); }
    function buildHTML(interactive) {
      const options = {};
      for (const key of ["title","subtitle","tags","color","font"]) options[key] = el(key).value;
      options.profiles = [...el("profiles").children].map(row => {
        const state = row._profileImage, enabled = row.querySelector(".profile-enabled").checked;
        const zoom = Number(row.querySelector(".profile-zoom").value), x = Number(row.querySelector(".profile-x").value), y = Number(row.querySelector(".profile-y").value);
        const format = el("profileExport").value;
        return {id:row.dataset.id, enabled, name:row.querySelector(".profile-name").value, description:row.querySelector(".profile-description").value,
          image:state && enabled ? (interactive ? state.data : cropProfile(state, zoom, x, y, format)) : "",  decoded:state?.image, zoom, x, y};
      });
      options.metadata = [
        {label:"Model", value:el("model").value, url:""},
        {label:"Prompt", value:el("prompt").value, url:el("promptLink").value},
        {label:"Bot", value:el("bot").value, url:el("botLink").value},
        ...[...el("customMeta").children].map(row => ({label:row.querySelector(".meta-label").value, value:row.querySelector(".meta-value").value, url:row.querySelector(".meta-url").value}))
      ];
      const number = (id, min, max, fallback) => {
        const input = el(id), value = input.value === "" ? fallback : Number(input.value);
        return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
      };
      options.font = options.font === "sans-serif" ? "sans-serif" : "serif";
      options.cardWidth = ["760","570"].includes(el("cardWidth").value) ? Number(el("cardWidth").value) : 0;
      options.fontSize = number("fontSize", 12, 32, 16);
      options.paragraphGap = number("paragraphGap", 0, 64, 16);
      options.letterSpacing = number("letterSpacing", -0.2, 0.5, 0);
      options.lineHeight = number("lineHeight", 1, 3, 1.85);
      options.firstIndent = el("firstIndent").checked ? 1 : 0;
      options.cardPadding = number("cardPadding", 0, 64, 18);
      for (const key of ["chapterHeader","chapterNumber"]) options[key] = el(key).checked;
      options.editMode = mode === "edit";
      options.originalMode = el("originalMode").value;
      options.originalColor = /^#[0-9a-f]{6}$/i.test(el("originalColor").value) ? el("originalColor").value : "#766b61";
      options.originalSize = Math.max(50, Math.min(150, Number(el("originalSize").value) || 85));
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
      const messages = layout().filter(item => !item.node.kind).map(({node}) => {
        const parts = paragraphs(node).map((text, index) => ({index, text:cleanText(rules.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text)), hidden:node.hiddenParts.has(index), selected:selection.has(key(node, index)), original:node.pairs?.[index] || ""}));
        const shown = parts.filter(part => !part.hidden || (interactive && revealHidden));
        const text = shown.map(part => part.text).join("\n\n");
        return {id:node.id, name:node.name, text, parts:shown, chapter:node.chapter, cardOpen:node.cardOpen, cardEditorOpen:node.cardEditorOpen, role:node.role};
      });
      const missing = layout().filter(item => item.node.pairIssue).length;
      el("pairStatus").textContent = missing ? "문단을 안전하게 짝지을 수 없는 메시지 " + missing + "개에서 일부 원문을 생략합니다." : "";
      return render({...options, messages:messages.filter(message => message.text.trim()), interactive});
    }

    // 현재 표시 순서에서 한 챕터가 끊기면 뒤쪽 구간에 별도 정체성을 부여한다.
    function layout() {
      const visible = nodes.filter(node => !node.check || ((node.sourceRow || node).visible && node.check.checked));
      const seen = new Set(); let previous = null, current = null;
      for (const node of visible) {
        const original = node.chapter;
        if (original !== previous) {
          current = seen.has(original) ? {...original, id:++nextChapterId} : original;
          seen.add(original); previous = original;
        }
        node.chapter = current;
      }
      return visible.map(node => ({node, chapter:node.chapter}));
    }

    // 편집·선택 상태와 동작은 임시 패널과 독립적으로 유지한다.
    const selection = new Set();
    let mode = "edit", revealHidden = false, rangeStart = null, editTarget = null;
    const paragraphs = node => splitParagraphs(node.text);
    const key = (node, index) => node.id + ":" + index;
    const activeNodes = () => layout().map(item => item.node).filter(node => !node.kind);
    const selectedNodes = () => activeNodes().filter(node => paragraphs(node).some((_, i) => selection.has(key(node, i))));
    function orderedParts() {
      return activeNodes().flatMap(node => paragraphs(node).map((_, index) => ({node, index})).filter(({index}) => revealHidden || !node.hiddenParts.has(index)));
    }
    function syncSelection() {
      for (const part of el("preview").querySelectorAll("[data-node][data-part]"))
        part.classList.toggle("is-selected", selection.has(part.dataset.node + ":" + part.dataset.part));
      syncPanel();
    }
    function selectPart(node, index) {
      const k = key(node, index);
      if (selection.has(k)) {
        selection.delete(k);
        if (rangeStart === k) rangeStart = null;
      } else if (mode === "range") {
        if (!rangeStart) { rangeStart = k; selection.add(k); }
        else {
          const all = orderedParts(), a = all.findIndex(x => key(x.node,x.index) === rangeStart), b = all.findIndex(x => key(x.node,x.index) === k);
          if (a >= 0 && b >= 0) all.slice(Math.min(a,b), Math.max(a,b)+1).forEach(x => selection.add(key(x.node,x.index)));
          rangeStart = null;
        }
      } else selection.add(k);
      syncSelection();
    }
    function syncPanel() {
      const chosen = selectedNodes();
      const only = chosen.length === 1 && selection.size === 1 ? chosen[0] : null;
      const selectedIndex = only ? paragraphs(only).findIndex((_, i) => selection.has(key(only, i))) : -1;
      el("splitAbove").disabled = !only || selectedIndex <= 0;
      el("splitBelow").disabled = !only || selectedIndex < 0 || selectedIndex >= paragraphs(only).length - 1;
      el("selectionInfo").textContent = selection.size + "개 문단 선택" + (rangeStart ? " · 범위 끝을 선택하세요" : "");
      el("keepSelected").disabled = chosen.length !== 1;
      for (const id of ["hideSelected","restoreSelected","groupSelected","ungroupSelected"]) el(id).disabled = !chosen.length;
      el("selectMode").setAttribute("aria-pressed", String(mode !== "edit"));
      el("selectActions").hidden = mode === "edit";
      el("rangeMode").setAttribute("aria-pressed", String(mode === "range"));
      el("rangeMode").disabled = mode === "edit";
      el("showHidden").setAttribute("aria-pressed", String(revealHidden));
    }
    function mirrorStyle(field, element) {
      const style = getComputedStyle(field);
      element.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;box-sizing:" + style.boxSizing + ";";
      for (const property of ["font", "lineHeight", "letterSpacing", "textIndent", "padding", "border", "width", "whiteSpace", "wordBreak", "overflowWrap"]) element.style[property] = style[property];
    }
    function sizeField(field) {
      const mirror = document.createElement("textarea"); mirrorStyle(field, mirror);
      mirror.wrap = field.wrap; mirror.rows = 1; mirror.value = field.value; mirror.style.height = "0px"; mirror.style.overflow = "hidden";
      document.body.append(mirror);
      const style = getComputedStyle(mirror), border = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      const height = mirror.scrollHeight + (style.boxSizing === "border-box" ? border : -parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
      mirror.remove(); field.style.height = Math.max(0, height) + "px";
    }
    let lastFocusedField = null;
    function visibleRunAnchor(target) {
      const candidates = []; let outputIndex = 0;
      for (const run of target.entries) {
        const value = run.field ? cleanText(run.field.value) : run.initial;
        const chunks = [], separator = /\r?\n[\t ]*\r?\n(?:[\t ]*\r?\n)*/g;
        let start = 0, match;
        while ((match = separator.exec(value))) { if (value.slice(start, match.index).trim()) chunks.push(start); start = separator.lastIndex; }
        if (value.slice(start).trim()) chunks.push(start);
        if (run.field && chunks.length) {
          const mirror = document.createElement("div"); mirrorStyle(run.field, mirror);
          mirror.style.whiteSpace = "pre-wrap"; mirror.style.overflowWrap = "break-word";
          const rect = run.field.getBoundingClientRect(); mirror.style.left = rect.left + "px"; mirror.style.top = rect.top + "px";
          let offset = 0; const markers = [];
          chunks.forEach(pos => { mirror.append(document.createTextNode(value.slice(offset, pos))); const marker = document.createElement("span"); marker.textContent = "\u200b"; mirror.append(marker); markers.push(marker); offset = pos; });
          document.body.append(mirror);
          markers.forEach((marker, i) => {
            const top = marker.getBoundingClientRect().top;
            const focused = document.activeElement === run.field || (document.activeElement === document.body && lastFocusedField === run.field);
            const caret = run.field.selectionStart;
            const caretParagraph = focused && chunks[i] <= caret && (i + 1 === chunks.length || caret < chunks[i + 1]);
            if (top >= 0 && top < window.innerHeight) candidates.push({id:target.node.id, index:outputIndex + i, top, scrollY:window.scrollY, caretParagraph});
          });
          mirror.remove();
        }
        outputIndex += chunks.length;
      }
      const center = window.innerHeight / 2;
      candidates.sort((a, b) => Number(b.caretParagraph) - Number(a.caretParagraph) || Math.abs(a.top - center) - Math.abs(b.top - center));
      return candidates[0] || null;
    }
    function makeField(value, label) {
      const field = document.createElement("textarea");
      field.className = "inline-field"; field.rows = 1; field.value = value;
      field.setAttribute("aria-label", label);
      field.addEventListener("input", () => sizeField(field));
      field.addEventListener("focus", () => { lastFocusedField = field; });
      return field;
    }
    // 각 입력 영역의 숨김 상태는 텍스트가 이동해도 해당 영역에 남는다.
    function commitEdit() {
      if (!editTarget) return;
      const target = editTarget; editTarget = null;
      if (target.entries) {
        pendingAnchor = visibleRunAnchor(target);
        const parts = [], hidden = new Set(), nextSelection = new Set(), pairs = [];
        const old = paragraphs(target.node);
        for (const run of target.entries) {
          const value = run.field ? cleanText(run.field.value) : run.initial;
          const segments = splitParagraphs(value).filter(text => text.trim());
          const unchanged = value === run.initial;
          segments.forEach((text, position) => {
            const oldIndex = unchanged || (segments.length === run.values.length && text === run.values[position]) ? run.indices[position] : null, index = parts.length;
            parts.push(text); if (run.hidden) hidden.add(index);
            pairs.push(oldIndex == null ? null : target.node.pairs?.[oldIndex] || null);
            if (oldIndex != null && selection.has(key(target.node, oldIndex))) nextSelection.add(key(target.node, index));
          });
        }
        for (const item of [...selection]) if (item.startsWith(target.node.id + ":")) selection.delete(item);
        nextSelection.forEach(item => selection.add(item));
        const changed = target.entries.some(run => run.field && cleanText(run.field.value) !== run.initial);
        if (changed) {
          target.node.text = parts.join("\n\n"); target.node.edited = true;
          if (target.node.pairs) target.node.pairs = pairs;
        }
        target.node.hiddenParts = hidden;
      } else {
        if (target.node) { if (target.node.name !== target.field.value) target.node.edited = true; target.node.name = target.field.value; }
        else el(target.name).value = target.field.value;
      }
      update();
    }
    function openCardEdit(node, index, offset) {
      if (pendingAnchor) refreshPreview();
      const source = el("preview").querySelector('[data-node="' + node.id + '"][data-part="' + index + '"]');
      const originalTop = source?.getBoundingClientRect().top;
      editTarget = {node, entries:[]};
      refreshPreview();
      const card = el("preview").querySelector('[data-card="' + node.id + '"]');
      const texts = paragraphs(node), runs = [];
      texts.forEach((text, i) => {
        const hidden = node.hiddenParts.has(i), prior = runs.at(-1);
        if (!prior || prior.hidden !== hidden) runs.push({hidden, indices:[], values:[]});
        runs.at(-1).indices.push(i); runs.at(-1).values.push(text);
      });
      for (const run of runs) {
        run.initial = run.values.join("\n\n"); run.field = null;
        editTarget.entries.push(run);
        if (run.hidden && !revealHidden) continue;
        const first = card.querySelector('[data-part="' + run.indices[0] + '"]');
        if (!first) continue;
        const wrapper = document.createElement("div"); wrapper.className = "inline-paragraph"; wrapper.style.textIndent = first.style.textIndent;
        wrapper.classList.toggle("inline-hidden", run.hidden);
        run.field = makeField(run.initial, "본문 문단 " + (run.indices[0] + 1));
        wrapper.append(run.field); first.replaceWith(wrapper);
        for (const i of run.indices.slice(1)) card.querySelector('[data-part="' + i + '"]')?.closest('.part-unit')?.remove();
        sizeField(run.field);
      }
      const run = runs.find(item => item.indices.includes(index));
      const focused = run?.field;
      if (focused) {
        const before = run.values.slice(0, run.indices.indexOf(index)).reduce((n, value) => n + value.length + 2, 0);
        focused.focus({preventScroll:true}); const position = Math.min(before + offset, focused.value.length); focused.setSelectionRange(position, position);
        if (originalTop != null) {
          const style = getComputedStyle(focused), mirror = document.createElement("div"), marker = document.createElement("span");
          mirror.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;white-space:pre-wrap;overflow-wrap:break-word;box-sizing:border-box;";
          for (const property of ["font", "lineHeight", "letterSpacing", "textIndent", "padding", "border", "width"]) mirror.style[property] = style[property];
          mirror.style.left = focused.getBoundingClientRect().left + "px"; mirror.style.top = focused.getBoundingClientRect().top + "px";
          mirror.append(document.createTextNode(focused.value.slice(0, before)), marker); marker.textContent = "\u200b";
          document.body.append(mirror); const shift = marker.getBoundingClientRect().top - originalTop; mirror.remove();
          if (Math.abs(shift) > .5) window.scrollBy(0, shift);
        }
      }
    }

    function openFieldEdit(element, target, value, label) {
      refreshPreview();
      element = target.node ? el("preview").querySelector('[data-speaker="' + target.node.id + '"]') : el("preview").querySelector('[data-cover="' + target.name + '"]');
      if (!element) return;
      const field = makeField(value, label); editTarget = {...target, field};
      element.replaceWith(field); sizeField(field); field.focus({preventScroll:true});
    }
    // 바깥 포인터 이벤트 전에 상태만 반영한다. 클릭 대상은 다시 그리지 않아 동작을 잃지 않는다.
    document.addEventListener("pointerdown", event => {
      if (!editTarget) return;
      if (editTarget.entries && event.target.closest('[data-card="' + editTarget.node.id + '"]') && !event.target.closest("[data-speaker], summary, [data-card-fold], [data-card-header], [data-chapter-fold], [data-chapter-header]")) return;
      if (!editTarget.entries && event.target === editTarget.field) return;
      commitEdit();
    }, {capture:true, signal:controller.signal});
    el("preview").onclick = event => {
      if (event.target.closest("[data-original], summary, [data-chapter-edit]")) return;
      const speaker = event.target.closest("[data-speaker]"), part = event.target.closest("[data-node]");
      const node = activeNodes().find(n => String(n.id) === (speaker?.dataset.speaker || part?.dataset.node));
      if (!node) return;
      if (mode === "edit") {
        if (part) {
          const caret = document.caretRangeFromPoint?.(event.clientX, event.clientY);
          let offset = 0;
          if (caret && part.contains(caret.startContainer)) {
            const before = document.createRange(); before.selectNodeContents(part);
            before.setEnd(caret.startContainer, caret.startOffset);
            const count = node => node.nodeType === Node.TEXT_NODE ? node.data.length :
              node.nodeName === "BR" ? 1 : [...node.childNodes].reduce((total, child) => total + count(child), 0);
            offset = count(before.cloneContents());
          }
          openCardEdit(node, Number(part.dataset.part), offset);
        }
        return;
      }
      if (speaker) {
        const indices = paragraphs(node).map((_,i) => i).filter(i => revealHidden || !node.hiddenParts.has(i));
        const all = indices.every(i => selection.has(key(node,i)));
        indices.forEach(i => all ? selection.delete(key(node,i)) : selection.add(key(node,i)));
        rangeStart = null; syncSelection();
      } else if (part) selectPart(node, Number(part.dataset.part));
    };
    // 아래 연결부는 기능 시험용 패널을 상태 동작에 연결한다.
    el("selectMode").onclick = () => {
      commitEdit();
      if (mode === "edit") mode = "select";
      else { mode = "edit"; selection.clear(); }
      rangeStart = null; refreshPreview();
    };
    el("rangeMode").onclick = () => {
      if (mode === "edit") return;
      mode = mode === "range" ? "select" : "range";
      rangeStart = null; syncPanel();
    };
    el("result").addEventListener("click", event => {
      if (mode === "edit" || event.target.closest("[data-cover], [data-speaker], [data-node], [data-original], [data-header-inert], summary, button, input, textarea, select, a")) return;
      selection.clear(); rangeStart = null; syncSelection();
    });
    el("preview").addEventListener("click", event => {
      const button = event.target.closest("[data-chapter-fold], [data-card-fold], [data-chapter-header], [data-card-header]"); if (!button) return;
      event.preventDefault(); event.stopPropagation();
      const chapterId = button.dataset.chapterFold || button.dataset.chapterHeader;
      const cardId = button.dataset.cardFold || button.dataset.cardHeader;
      const node = chapterId ? nodes.find(n => String(n.chapter.id) === chapterId) : nodes.find(n => String(n.id) === cardId);
      if (!node) return;
      const chapter = !!chapterId, option = button.hasAttribute(chapter ? "data-chapter-fold" : "data-card-fold");
      if (option) {
        const open = chapter ? (node.chapter.open = !node.chapter.open) : (node.cardOpen = !node.cardOpen);
        if (chapter) node.chapter.editorOpen = open; else node.cardEditorOpen = open;
      } else if (chapter) node.chapter.editorOpen = !node.chapter.editorOpen;
      else node.cardEditorOpen = !node.cardEditorOpen;
      refreshPreview();
    }, true);
    el("chapterSettings").addEventListener("click", event => {
      const button = event.target.closest("[data-bulk]"); if (!button) return;
      const type = button.dataset.bulk, active = activeNodes();
      if (type === "chapterOnly") el("chapterHeader").checked = true;
      active.forEach(node => { node.chapter.open = type !== "chapterOnly"; node.chapter.editorOpen = node.chapter.open; node.cardOpen = type !== "cardsOnly"; node.cardEditorOpen = node.cardOpen; });
      update(); refreshPreview();
    });
    let headerSignature = "";
    function syncHeaderList() {
      const all = activeNodes(), signature = all.map(node => node.chapter.id + ":" + node.id).join("|");
      if (signature === headerSignature) return;
      headerSignature = signature;
      const list = el("headerList"); list.replaceChildren(); let previous = null, number = 0;
      for (const node of all) {
        if (node.chapter !== previous) {
          previous = node.chapter; number++;
          const label = document.createElement("label"); label.textContent = "챕터 " + number + " 제목";
          const input = document.createElement("input"); input.className = "header-chapter-title"; input.dataset.chapterId = node.chapter.id; input.value = node.chapter.title;
          const chapter = node.chapter;
          input.addEventListener("input", event => { event.stopPropagation(); chapter.title = input.value; update(); });
          label.append(input); list.append(label);
        }
        const label = document.createElement("label"); label.className = "header-card"; label.textContent = "카드 소제목";
        const input = document.createElement("input"); input.className = "header-card-name"; input.dataset.cardId = node.id; input.value = node.name;
        input.addEventListener("input", event => { event.stopPropagation(); node.name = input.value; node.edited = true; update(); });
        label.append(input); list.append(label);
      }
      if (!all.length) list.textContent = "선택된 카드가 없습니다.";
    }
    function redrawAfterAction() { rangeStart = null; update(); refreshPreview(); }
    function hideSelection() { for (const n of selectedNodes()) paragraphs(n).forEach((_,i) => { if (selection.has(key(n,i))) n.hiddenParts.add(i); }); selection.clear(); }
    function restoreSelection() { for (const n of selectedNodes()) paragraphs(n).forEach((_,i) => { if (selection.has(key(n,i))) n.hiddenParts.delete(i); }); selection.clear(); }
    function keepSelection() { const chosen = selectedNodes(); if (chosen.length !== 1) return; const n = chosen[0]; paragraphs(n).forEach((_,i) => { if (!selection.has(key(n,i))) n.hiddenParts.add(i); }); selection.clear(); }
    // 선택된 챕터를 현재 표시 순서에서 통째로 확장해 이웃한 구간만 묶는다.
    function groupSelection() {
      const all = activeNodes(), chosen = selectedNodes();
      if (!chosen.length) return false;
      const touched = new Set(chosen.map(node => node.chapter));
      const indices = all.map((node, index) => touched.has(node.chapter) ? index : -1).filter(index => index >= 0);
      if (!indices.length) return false;
      const first = indices[0], last = indices.at(-1);
      if (all.slice(first, last + 1).some(node => !touched.has(node.chapter))) return false;
      if (touched.size === 1) return true;
      const chapter = newChapter(), firstChapter = all[first].chapter;
      chapter.title = all.slice(first, last + 1).map(node => node.chapter.title).find(title => title.trim()) || ""; chapter.open = firstChapter.open; chapter.editorOpen = firstChapter.editorOpen;
      for (const node of nodes) if (touched.has(node.chapter)) node.chapter = chapter;
      return true;
    }
    function ungroupSelection() {
      const touched = new Set(selectedNodes().map(node => node.chapter)), seen = new Set();
      for (const node of nodes) if (touched.has(node.chapter)) {
        const previous = node.chapter, chapter = newChapter(); chapter.open = previous.open; chapter.editorOpen = previous.editorOpen;
        if (!seen.has(previous)) { chapter.title = previous.title; seen.add(previous); }
        node.chapter = chapter;
      }
    }
    function splitCard(after) {
      const chosen = selectedNodes();
      if (selection.size !== 1 || chosen.length !== 1) return;
      const node = chosen[0], texts = paragraphs(node);
      const selectedIndex = texts.findIndex((_, i) => selection.has(key(node, i)));
      const cut = selectedIndex + (after ? 1 : 0);
      if (selectedIndex < 0 || cut <= 0 || cut >= texts.length) return;
      const sourceRow = node.sourceRow || node;
      const oldHidden = node.hiddenParts, oldPairs = node.pairs;
      const right = {...node, id:nextCardId--, sourceRow, text:texts.slice(cut).join("\n\n"),
        hiddenParts:new Set([...oldHidden].filter(i => i >= cut).map(i => i - cut)),
        pairs:oldPairs ? oldPairs.slice(cut) : null};
      node.text = texts.slice(0, cut).join("\n\n");
      node.hiddenParts = new Set([...oldHidden].filter(i => i < cut));
      node.pairs = oldPairs ? oldPairs.slice(0, cut) : null;
      node.edited = true; right.edited = true; sourceRow.locked = true;
      const position = nodes.indexOf(node), chapter = node.chapter;
      const nextChapter = newChapter(); nextChapter.open = chapter.open; nextChapter.editorOpen = chapter.editorOpen; right.chapter = nextChapter;
      for (let i = position + 1; i < nodes.length; i++) {
        const next = nodes[i];
        if (next.chapter === chapter) next.chapter = nextChapter;
        else if (!next.check || ((next.sourceRow || next).visible && next.check.checked)) break;
      }
      nodes.splice(position + 1, 0, right);
      selection.clear(); rangeStart = null; redrawAfterAction();
    }
    el("splitAbove").onclick = () => splitCard(false);
    el("splitBelow").onclick = () => splitCard(true);
    el("hideSelected").onclick = () => { hideSelection(); redrawAfterAction(); };
    el("restoreSelected").onclick = () => { restoreSelection(); redrawAfterAction(); };
    el("keepSelected").onclick = () => { keepSelection(); redrawAfterAction(); };
    el("showHidden").onclick = () => {
      revealHidden = !revealHidden;
      if (!revealHidden) for (const node of activeNodes()) for (const index of node.hiddenParts) selection.delete(key(node, index));
      redrawAfterAction();
    };
    el("groupSelected").onclick = () => { if (!groupSelection()) { el("selectionInfo").textContent = "서로 이웃한 카드 두 개 이상을 선택하세요."; return; } redrawAfterAction(); };
    el("ungroupSelected").onclick = () => { ungroupSelection(); redrawAfterAction(); };
    el("applyOriginal").onclick = () => {
      commitEdit();
      const mode = el("originalMode").value;
      if (mode === "off") { el("pairStatus").textContent = "병기 방식을 선택해 주세요."; return; }
      let applied = 0;
      for (const node of activeNodes()) {
        if (!node.pairs) continue;
        const texts = paragraphs(node); let changed = false;
        texts.forEach((text, i) => {
          const source = node.pairs[i];
          if (!source || source.trim() === text.trim()) return;
          if (mode === "paragraph") { texts[i] = text + "\n" + source; }
          else {
            const pattern = /“([^”\n]+)”|"([^"\n]+)"/g;
            const korean = [...text.matchAll(pattern)], english = [...source.matchAll(pattern)];
            if (!korean.length || korean.length !== english.length) return;
            if (korean.some((m, j) => !/[가-힣]/.test(m[1] ?? m[2]) || /[()]/.test(m[1] ?? m[2]) || !/[A-Za-z]/.test(english[j][1] ?? english[j][2]) || /[가-힣()]/.test(english[j][1] ?? english[j][2]))) return;
            let cursor = 0, result = "";
            korean.forEach((m, j) => {
              const open = m[1] !== undefined ? "“" : '"', close = open === "“" ? "”" : '"';
              result += text.slice(cursor, m.index) + open + (m[1] ?? m[2]) + " (" + (english[j][1] ?? english[j][2]) + ")" + close;
              cursor = m.index + m[0].length;
            });
            texts[i] = result + text.slice(cursor);
          }
          node.pairs[i] = null; applied++; changed = true;
        });
        if (changed) { node.text = texts.join("\n\n"); node.edited = true; }
      }
      update(); refreshPreview(); el("pairStatus").textContent = applied + "개 문단에 원문을 적용했습니다.";
    };
    function closeCopyMenu() { el("copyMenu").hidden = true; el("copyMenuToggle").setAttribute("aria-expanded", "false"); }
    el("copyMenuToggle").onclick = () => { const opening = el("copyMenu").hidden; el("copyMenu").hidden = !opening; el("copyMenuToggle").setAttribute("aria-expanded", String(opening)); };
    document.addEventListener("click", event => { if (!el("copyControls").contains(event.target)) closeCopyMenu(); }, {signal:controller.signal});
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !el("copyMenu").hidden) { closeCopyMenu(); el("copyMenuToggle").focus(); } }, {signal:controller.signal});

    function bytesData(bytes, mime = "image/png") {
      const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      let binary = ""; for (let i = 0; i < data.length; i += 8192) binary += String.fromCharCode(...data.subarray(i, i + 8192));
      return "data:" + mime + ";base64," + btoa(binary);
    }
    async function imageData(value) {
      if (value instanceof Blob) {
        if (!/^image\/(png|jpeg|webp|gif)$/i.test(value.type)) throw new Error("지원하지 않는 이미지 형식입니다.");
        return bytesData(await value.arrayBuffer(), value.type);
      }
      if (value instanceof ArrayBuffer || ArrayBuffer.isView(value) || Array.isArray(value)) return bytesData(value instanceof ArrayBuffer ? value : ArrayBuffer.isView(value) ? new Uint8Array(value.buffer, value.byteOffset, value.byteLength) : value);
      if (typeof value !== "string") throw new Error("이미지를 읽을 수 없습니다.");
      if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(value)) return value;
      if (/^[A-Za-z0-9+/=\s]+$/.test(value) && value.length > 128) return "data:image/png;base64," + value.replace(/\s/g, "");
      if (/^(?:https?:|data:|\/\/)/i.test(value)) throw new Error("로컬 이미지 키가 아닙니다.");
      if (typeof Risuai.readImage !== "function") throw new Error("이미지 읽기를 지원하지 않습니다.");
      const key = value.replace(/^assets\//, ""); let result;
      try { result = await Risuai.readImage(key); } catch { /* 전체 키로 재시도 */ }
      if (!result && key !== value) result = await Risuai.readImage(value);
      if (typeof result === "string" && result === value) throw new Error("이미지를 읽을 수 없습니다.");
      return imageData(result);
    }
    async function loadProfileImage(value) {
      const data = await imageData(value), image = new Image();
      await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = data; });
      if (!image.naturalWidth || !image.naturalHeight) throw new Error("이미지가 비어 있습니다.");
      return {data, image, cacheKey:null, cache:null};
    }
    function cropProfile(state, zoom, x, y, format) {
      const key = [zoom, x, y, format].join(":"), crop = profileGeometry(state.image, zoom, x, y);
      if (state.cacheKey === key) return state.cache;
      const canvas = document.createElement("canvas"), nativeSize = Math.max(1, Math.round(crop.side)), size = Math.min(384, nativeSize), scale = size / nativeSize;
      canvas.width = size; canvas.height = size;
      const context = canvas.getContext("2d"); if (!context) throw new Error("이미지를 처리할 수 없습니다.");
      const width = Math.min(nativeSize, state.image.naturalWidth - crop.left), height = Math.min(nativeSize, state.image.naturalHeight - crop.top);
      context.imageSmoothingEnabled = true; context.imageSmoothingQuality = "high";
      context.drawImage(state.image, crop.left, crop.top, width, height, crop.padX * scale, crop.padY * scale, width * scale, height * scale);
      let png = "";
      if (format === "webp") { try { png = canvas.toDataURL("image/webp", 0.85); } catch { /* PNG 대체 */ } }
      if (!/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(png)) png = canvas.toDataURL("image/png");
      if (!/^data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+$/.test(png)) throw new Error("PNG 생성 실패");
      state.cache = png; state.cacheKey = key; return png;
    }
    let profileId = 0;
    function addProfile(kind) {
      const row = document.createElement("div"); row.className = "profile-row"; row.dataset.kind = kind; row.dataset.id = String(++profileId);
      row.innerHTML = '<strong>' + (kind === "bot" ? "봇" : kind === "persona" ? "페르소나" : "추가 인물") + '</strong><label><input type="checkbox" class="profile-enabled"> 표시</label><input class="profile-name" aria-label="프로필 이름" placeholder="이름"><textarea class="profile-description" aria-label="프로필 설명" placeholder="설명"></textarea><span class="profile-frame" hidden><img class="profile-preview" alt="프로필 미리보기"></span><div class="profile-sliders" hidden><label>확대 <input class="profile-zoom" type="range" min="0.1" max="100" step="0.1" value="100"><output>100%</output></label><label>가로 <input class="profile-x" type="range" min="0" max="100" value="50"><output>50%</output></label><label>세로 <input class="profile-y" type="range" min="0" max="100" value="50"><output>50%</output></label><button type="button" class="profile-reset">위치 초기화</button></div><div class="profile-actions"><button type="button" class="profile-load">RisuAI 불러오기</button><label>파일 첨부 <input type="file" class="profile-file" accept="image/png,image/jpeg,image/webp,image/gif"></label><button type="button" class="profile-image-remove">이미지 제거</button><button type="button" class="profile-remove">사람 삭제</button></div>';
      row.querySelector(".profile-load").hidden = kind === "custom"; row.querySelector(".profile-remove").hidden = kind !== "custom";
      let revision = 0;
      const current = token => token === revision && !closed && setup.isConnected && row.isConnected;
      function syncFrame() {
        const state = row._profileImage; if (!state) return;
        const zoom = Number(row.querySelector(".profile-zoom").value), x = Number(row.querySelector(".profile-x").value), y = Number(row.querySelector(".profile-y").value);
        row.querySelectorAll(".profile-sliders input").forEach(input => { input.nextElementSibling.textContent = input.value + "%"; });
        const style = frameImageStyle(state.image, zoom, x, y);
        row.querySelector(".profile-preview").style.cssText = style;
        const displayed = el("preview").querySelector('[data-profile-frame="' + row.dataset.id + '"] img');
        if (displayed) displayed.style.cssText = style;
        el("status").textContent = ""; el("source").hidden = true;
      }
      row.querySelectorAll(".profile-sliders input").forEach(input => input.addEventListener("input", event => { event.stopPropagation(); syncFrame(); }));
      row.querySelector(".profile-reset").onclick = () => { row.querySelector(".profile-zoom").value = row.querySelector(".profile-zoom").min; row.querySelector(".profile-x").value = 50; row.querySelector(".profile-y").value = 50; syncFrame(); };
      function setImage(state) {
        row._profileImage = state; const frame = row.querySelector(".profile-frame"), preview = row.querySelector(".profile-preview");
        frame.style.cssText = frameContainerStyle(); frame.hidden = !state; row.querySelector(".profile-sliders").hidden = !state;
        if (state) {
          const minZoom = Math.min(100, Math.ceil(Math.max(PROFILE_FRAME / state.image.naturalWidth, PROFILE_FRAME / state.image.naturalHeight) * 1000) / 10);
          row.querySelector(".profile-zoom").min = String(Math.max(0.1, minZoom));
          preview.src = state.data; row.querySelector(".profile-reset").click();
        } else preview.removeAttribute("src");
        update();
      }
      row.querySelector(".profile-image-remove").onclick = () => { revision++; setImage(null); };
      row.querySelector(".profile-remove").onclick = () => { revision++; row.remove(); update(); };
      row.querySelector(".profile-file").onchange = async event => {
        const file = event.target.files[0], token = ++revision; event.target.value = ""; if (!file) return;
        try { const data = await loadProfileImage(file); if (current(token)) { setImage(data); el("profileStatus").textContent = "이미지를 첨부했습니다."; } }
        catch { if (current(token)) el("profileStatus").textContent = "이미지를 불러오지 못했습니다."; }
      };
      row.querySelector(".profile-load").onclick = async () => {
        const token = ++revision; el("profileStatus").textContent = "프로필을 불러오는 중…";
        try {
          let profile;
          if (kind === "bot") profile = await Risuai.getCharacter();
          else {
            if (typeof Risuai.getDatabase !== "function") throw new Error();
            const db = await Risuai.getDatabase(["personas", "selectedPersona"]);
            const personas = db?.personas ?? db?.[0], selected = db?.selectedPersona ?? db?.[1];
            profile = Array.isArray(personas) ? personas.find((p, i) => String(i) === String(selected) || (p?.id != null && String(p.id) === String(selected)) || p?.name === selected) : personas?.[selected];
          }
          if (!current(token)) return;
          if (!profile) throw new Error();
          const input = row.querySelector(".profile-name"); if (!input.value.trim() && typeof profile.name === "string") input.value = profile.name;
          const image = kind === "bot" ? profile.image : (profile.icon || profile.image || profile.avatar || profile.thumbnail);
          if (image) { const data = await loadProfileImage(image); if (!current(token)) return; setImage(data); }
          update(); el("profileStatus").textContent = image ? "프로필을 불러왔습니다." : "이름을 확인했지만 이미지가 없습니다. 파일을 직접 첨부할 수 있습니다.";
        } catch { if (current(token)) el("profileStatus").textContent = "프로필을 불러오지 못했습니다. 파일을 직접 첨부할 수 있습니다."; }
      };
      el("profiles").append(row);
    }
    addProfile("bot"); addProfile("persona");
    el("addProfile").onclick = () => { addProfile("custom"); update(); };
    el("addMeta").onclick = () => {
      const row = document.createElement("div"); row.className = "meta-row";
      row.innerHTML = '<input class="meta-label" aria-label="항목 이름" placeholder="이름"><input class="meta-value" aria-label="항목 값" placeholder="값"><input class="meta-url" aria-label="항목 링크" placeholder="링크"><button type="button" class="meta-remove">삭제</button>';
      row.querySelector(".meta-remove").onclick = () => { row.remove(); update(); };
      el("customMeta").append(row); row.querySelector(".meta-label").focus(); update();
    };
    const typographyIds = ["font", "cardWidth", "fontSize", "paragraphGap", "letterSpacing", "lineHeight", "firstIndent", "cardPadding"];
    function writeSettings(key, value) { settingsWrites = settingsWrites.then(() => Risuai.pluginStorage?.setItem(key, JSON.stringify(value))).catch(() => {}); }
    function saveTypography() { const values = {}; for (const id of typographyIds) values[id] = id === "firstIndent" ? el(id).checked : el(id).value; writeSettings("softbound.typography", values); }
    function saveRules() { writeSettings("softbound.regex", [...el("rules").children].map(row => ({enabled:row.querySelector(".enabled").checked, pattern:row.querySelector(".pattern").value, flags:row.querySelector(".flags").value, replacement:row.querySelector(".replacement").value}))); }
    function addRule(rule = {}) {
      const row = document.createElement("div");
      row.innerHTML = `<label><input class="enabled" type="checkbox" checked> 사용</label>
        <label>찾기<input class="pattern" placeholder="패턴"></label><label>옵션<input class="flags" value="g"></label>
        <label>바꾸기<input class="replacement" placeholder="$1 사용 가능"></label><button type="button" class="remove">삭제</button>`;
      row.querySelector(".enabled").checked = rule.enabled !== false;
      for (const key of ["pattern","flags","replacement"]) if (typeof rule[key] === "string") row.querySelector("." + key).value = rule[key];
      row.querySelector(".remove").onclick = () => { row.remove(); saveRules(); update(); };
      el("rules").append(row);
    }
    el("addRule").onclick = () => { addRule(); saveRules(); update(); };
    el("editorSettings").oninput = event => {
      if (typographyIds.includes(event.target.id)) saveTypography();
      if (event.target.closest("#rules")) saveRules();
      update();
    };
    for (const id of ["fontSize", "paragraphGap", "letterSpacing", "lineHeight", "cardPadding", "originalSize"]) {
      const input = el(id), wrapper = document.createElement("span"); wrapper.className = "number-control";
      input.before(wrapper); wrapper.append(input);
      for (const [text, delta] of [["−",-1],["+",1]]) {
        const button = document.createElement("button"); button.type = "button"; button.textContent = text; button.setAttribute("aria-label", input.parentElement.parentElement.textContent.trim() + (delta < 0 ? " 줄이기" : " 늘리기"));
        button.onclick = () => { try { delta < 0 ? input.stepDown() : input.stepUp(); } catch {} input.dispatchEvent(new Event("input", {bubbles:true})); };
        if (delta < 0) wrapper.prepend(button); else wrapper.append(button);
      }
    }
    try {
      await settingsWrites;
      const values = JSON.parse(await Risuai.pluginStorage?.getItem("softbound.typography")) || {};
      if (closed || !setup.isConnected) return;
      for (const id of typographyIds) if (Object.hasOwn(values, id)) {
        if (id === "firstIndent") el(id).checked = values[id] === true;
        else if (typeof values[id] === "string" || typeof values[id] === "number") el(id).value = values[id];
      }
    } catch { /* 저장된 설정이 없으면 기본값 */ }
    try {
      const saved = JSON.parse(await Risuai.pluginStorage?.getItem("softbound.regex"));
      if (closed || !setup.isConnected) return;
      if (Array.isArray(saved)) saved.forEach(rule => { if (rule && typeof rule === "object") addRule(rule); });
    } catch { /* 저장된 규칙이 없으면 기본값 */ }
    if (closed || !setup.isConnected) return;
    let listScroll = 0;
    el("next").onclick = () => {
      listScroll = window.scrollY;
      closeMenu();
      update();
      refreshPreview();
      el("setup").hidden = true;
      el("editorSettings").hidden = false;
      el("editorTop").hidden = false;
      el("picker").hidden = true;
      el("editor").hidden = false; el("themeToggle").hidden = false; document.body.classList.add("editor-active");
      window.scrollTo(0,0);
    };
    el("back").onclick = () => {
      closeCopyMenu(); commitEdit(); pendingAnchor = null; selection.clear(); rangeStart = null; mode = "edit"; refreshPreview();
      closeMenu();
      updateSelection();
      refreshSnippets();
      el("setup").hidden = false;
      el("editorSettings").hidden = true;
      el("editorTop").hidden = true;
      el("editor").hidden = true; el("themeToggle").hidden = true; document.body.classList.remove("editor-active");
      for (const row of rows) applyImported(row, el("cached").checked ? translationMemory.get(row.original) : null, true);
      refreshSnippets();
      el("picker").hidden = false;
      el("status").textContent = "";
      el("source").hidden = true;
      window.scrollTo(0,listScroll);
    };
    el("copyRich").onclick = async () => {
      closeCopyMenu(); commitEdit(); refreshPreview();
      el("status").textContent = ""; el("source").hidden = true;
      let clean;
      try { clean = exportHTML(); } catch {
        el("status").textContent = "프로필 이미지를 복사할 수 없습니다."; el("copyRich").textContent = "복사 실패";
        clearTimeout(richTimer); richTimer = setTimeout(() => { if (!closed && setup.isConnected) el("copyRich").textContent = "서식 복사"; }, 1600); return;
      }
      if (!clean) { el("status").textContent = "복사할 본문이 없습니다."; return; }
      const success = await richCopy(clean, richPlainText(clean), controller.signal);
      if (closed || !setup.isConnected) return;
      el("status").textContent = success ? "서식과 텍스트를 복사했습니다." : "서식 복사에 실패했습니다. 브라우저의 클립보드 권한을 확인해 주세요.";
      el("copyRich").textContent = success ? "복사 완료" : "복사 실패";
      clearTimeout(richTimer); richTimer = setTimeout(() => { if (!closed && setup.isConnected) el("copyRich").textContent = "서식 복사"; }, 1600);
    };
    el("copy").onclick = async () => {
      closeCopyMenu(); commitEdit();
      refreshPreview();
      let html;
      try { html = exportHTML(); } catch {
        el("status").textContent = "프로필 이미지를 복사할 수 없습니다."; el("copy").textContent = "복사 실패";
        el("copyMenu").hidden = false; el("copyMenuToggle").setAttribute("aria-expanded", "true");
        clearTimeout(copyTimer); copyTimer = setTimeout(() => { if (!closed && setup.isConnected) el("copy").textContent = "코드 복사"; }, 1600); return;
      }
      if (!html) { el("status").textContent = "본문을 입력해 주세요."; return; }
      const success = await copySource(html, controller.signal);
      if (closed || !setup.isConnected) return;
      el("source").hidden = success;
      if (!success) {
        el("source").value = html;
        el("source").scrollIntoView({block:"center"});
      }
      el("status").textContent = success ? "HTML 소스를 복사했습니다." : "아래 소스를 길게 눌러 복사해 주세요.";
      if (success) {
        el("copy").textContent = "복사 완료";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => { if (!closed && setup.isConnected) el("copy").textContent = "코드 복사"; }, 1600);
      }
    };
    await reload(false);
    if (closed || !setup.isConnected) return;
    window.scrollTo(0,0);
  }

  await Risuai.registerButton({name:"Softbound", icon:"📖", iconType:"html", location:"chat"}, openEditor);
})();
