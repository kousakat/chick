/* チックの部屋：ダーク／ライト表示切替
   - 既定はダーク（黒×赤×紫）。初回は端末の prefers-color-scheme に従う
   - 切替は localStorage に保存され、フレーム間（storage イベント）でも同期する
   - 各ページの <head> で読み込み、class="themeToggle" のリンクが切替ボタンになる */
(function () {
  var KEY = "chickTheme";

  var CSS = [
    "html.light body { background:#f6f1ff; color:#2a1140; }",
    "html.light a:link { color:#c2185b; }",
    "html.light a:visited { color:#7b1fa2; }",
    "html.light a:hover { color:#ffffff; background:#c2185b; }",
    "html.light h1 { color:#a4133c; }",
    "html.light h2 { color:#8e24aa; }",
    "html.light .box { background:#ffffff; border-color:#b388d9; }",
    "html.light .box h2 { color:#8e24aa; }",
    "html.light hr { border-top-color:#b388d9; }",
    "html.light hr.sep { border-top-color:#b388d9; }",
    "html.light .note { color:#6a4a8a; }",
    "html.light .small { color:#6a4a8a; }",
    "html.light .title { color:#a4133c; }",
    "html.light .soon { color:#a86e00; }",
    "html.light table.prof th { background:#8e24aa; color:#ffffff; border-color:#b388d9; }",
    "html.light table.prof td { background:#ffffff; border-color:#b388d9; }",
    "html.light textarea { background:#ffffff; color:#2a1140; border-color:#b388d9; }"
  ].join("\n");

  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function systemLight() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
  }
  function isLight() {
    var s = stored();
    if (s === "light") { return true; }
    if (s === "dark") { return false; }
    return systemLight();
  }
  function apply() {
    var light = isLight();
    var de = document.documentElement;
    var cls = " " + (de.className || "") + " ";
    if (light) {
      if (cls.indexOf(" light ") < 0) { de.className = (de.className + " light").replace(/^\s+/, ""); }
    } else {
      de.className = cls.replace(" light ", " ").replace(/^\s+|\s+$/g, "");
    }
    var label = light ? "☾ ダークモードに切替" : "☀ ライトモードに切替";
    var nodes = document.querySelectorAll ? document.querySelectorAll(".themeToggle") : [];
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].innerHTML = label;
      if (!nodes[i].onclick) {
        nodes[i].onclick = function () { window.chickToggleTheme(); return false; };
      }
    }
  }

  window.chickToggleTheme = function () {
    var next = isLight() ? "dark" : "light";
    try { window.localStorage.setItem(KEY, next); } catch (e) { }
    apply();
  };

  var st = document.createElement("style");
  st.type = "text/css";
  st.appendChild(document.createTextNode(CSS));
  (document.head || document.documentElement).appendChild(st);

  if (window.addEventListener) {
    window.addEventListener("storage", function (e) {
      if (!e.key || e.key === KEY) { apply(); }
    }, false);
  }
  if (document.addEventListener) {
    document.addEventListener("DOMContentLoaded", apply, false);
  }
  apply();
})();
