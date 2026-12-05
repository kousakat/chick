/* チックの小悪魔セット：マウスストーカー（軽量版）
   カーソルの後を小さなコウモリとキラキラがついてきます。
   各ページの </body> 直前で読み込んでください。 */
(function () {
  var N = 6;               // ストーカーの数（先頭がコウモリ、残りはキラキラ）
  var chars = ["🦇", "✦", "✧", "✦", "✧", "·"];
  var colors = ["#e8d8ff", "#ff7d9c", "#c99aff", "#ff7d9c", "#c99aff", "#ff7d9c"];
  var sizes = [16, 11, 9, 10, 8, 8];
  var els = [];
  var mx = -100, my = -100;
  var pts = [];
  var i, el;

  for (i = 0; i < N; i++) {
    el = document.createElement("span");
    el.appendChild(document.createTextNode(chars[i]));
    el.style.position = "fixed";
    el.style.left = "-100px";
    el.style.top = "-100px";
    el.style.fontSize = sizes[i] + "px";
    el.style.color = colors[i];
    el.style.pointerEvents = "none";
    el.style.zIndex = "9999";
    el.style.userSelect = "none";
    document.body.appendChild(el);
    els.push(el);
    pts.push({ x: -100, y: -100 });
  }

  document.onmousemove = function (e) {
    var ev = e || window.event;
    mx = ev.clientX;
    my = ev.clientY;
  };

  function tick() {
    var tx = mx, ty = my;
    for (var j = 0; j < N; j++) {
      var p = pts[j];
      p.x += (tx - p.x) * 0.35;
      p.y += (ty - p.y) * 0.35;
      els[j].style.left = (p.x + 8) + "px";
      els[j].style.top = (p.y + 10 + Math.sin(Date.now() / 300 + j) * 2) + "px";
      tx = p.x;
      ty = p.y;
    }
  }
  setInterval(tick, 30);
})();
