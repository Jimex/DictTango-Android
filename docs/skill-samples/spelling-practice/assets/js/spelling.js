// The page's data comes in the URL fragment, as JSON the app encoded. Text goes in with textContent only.
(function () {
  var data = {};
  try { data = JSON.parse(decodeURIComponent(location.hash.slice(1))) || {}; } catch (e) { data = {}; }
  var words = Array.isArray(data.words) ? data.words : [];

  var lang = (navigator.language || "en").toLowerCase();
  var zh = lang.indexOf("zh") === 0, tw = zh && /tw|hk|mo|hant/.test(lang);
  var t = zh ? (tw ? { check: "檢查", reveal: "顯示答案", next: "下一個", good: "正確！", bad: "再試一次", answer: "答案：", done: "完成！答對 %1 / %2", again: "重新開始" }
                   : { check: "检查", reveal: "显示答案", next: "下一个", good: "正确！", bad: "再试一次", answer: "答案：", done: "完成！答对 %1 / %2", again: "重新开始" })
             : { check: "Check", reveal: "Show answer", next: "Next", good: "Correct!", bad: "Not quite, try again", answer: "Answer: ", done: "Done! %1 of %2 right", again: "Start again" };

  var $ = function (id) { return document.getElementById(id); };
  var index = 0, score = 0, settled = false;

  $("title").textContent = data.title || "";
  $("check").textContent = t.check;
  $("reveal").textContent = t.reveal;

  function show() {
    settled = false;
    var done = index >= words.length;
    $("count").textContent = done ? "" : (index + 1) + " / " + words.length;
    $("hint").textContent = done ? t.done.replace("%1", score).replace("%2", words.length) : words[index].hint;
    $("form").style.display = done ? "none" : "";
    $("reveal").disabled = done;
    $("next").textContent = done ? t.again : t.next;
    $("answer").value = "";
    setResult("", "");
    if (!done) $("answer").focus();
  }

  function setResult(text, kind) {
    $("result").textContent = text;
    $("result").className = kind;
  }

  function same(a, b) { return a.trim().toLowerCase() === b.trim().toLowerCase(); }

  // Not a <form>: a page sandboxed without allow-forms never gets the submit event.
  function check() {
    if (index >= words.length) return;
    if (same($("answer").value, words[index].word)) {
      if (!settled) score++;
      settled = true;
      setResult(t.good, "good");
    } else {
      setResult(t.bad, "bad");
    }
  }
  $("check").addEventListener("click", check);
  $("answer").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
  $("reveal").addEventListener("click", function () {
    settled = true;
    setResult(t.answer + words[index].word, "bad");
  });
  $("next").addEventListener("click", function () {
    if (index >= words.length) { index = 0; score = 0; } else { index++; }
    show();
  });

  show();
})();
