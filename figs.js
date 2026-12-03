/* ══════════════════════════════════════════════════════════════
   시퀀스·PLC 마스터 — 그림 모음 (그림07 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · lesson.js(수업 슬라이드)가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', stage:[단계…], cards:['lesson.js 주제 제목'…], draw:function(){ … } }
       stage — 게임 단계(1~9). 그 단계 시작 화면 「📖 먼저 배우기」의 그림 격자에 나온다
       cards — lesson.js RAW 의 제목(t)과 **똑같이**. 그 배우기 카드에 🖼️ 단추가 생긴다
     순서 = 화면에 나오는 순서.

   그림 내용은 이 도구의 lesson.js 요점 · 게임 해설을 그대로 옮긴 것이다(수치도 거기 있는 것만:
   Y-Δ 기동 전류 1/3 · 타이머 0.1초 단위 · TON T0000 30 = 3초 · 3상 380V · 단상 220V/DC 24V).
   접점 기호는 게임과 같은 KS 유접점 표기(a = 떨어진 접점, b = 붙은 접점 + 사선).
   래더는 X(입력) · Y(출력) 표기 — 이 도구의 약속. LS 실물 PLC 의 P 번지는 참고로만 적는다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow;

  /* ── 작은 도우미 ─────────────────────────────── */
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; }
  /* 전선 — w(x1,y,x2[,색,흐름]) 은 가로선, w(x1,y1,x2,y2[,색,흐름]) 은 두 점 사이 */
  function w(x1, y1, x2, y2, c, flow) {
    if (typeof y2 !== 'number') { flow = c; c = y2; y2 = y1; }
    return line(x1, y1, x2, y2, { c: c || C.ink, w: 2, flow: flow });
  }
  function wp(pts, c, flow) { return F.poly(pts, { c: c || C.ink, w: 2, flow: flow }); }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }

  /* 유접점(시퀀스) 접점 — 가로. 단자는 x-hw · x+hw
     o.closed(기본: a=열림 · b=닫힘) · o.push 누름버튼 · o.timer 한시 · o.limit 리밋 · o.c 색 */
  function sc(type, x, y, o) {
    o = o || {};
    var hw = o.hw || 18, c = o.c || C.ink, L = x - hw, R = x + hw, fx = x + 7, s = '';
    var closed = o.closed != null ? o.closed : type === 'b';
    s += dot(L, y, 2.6, c);
    s += closed ? line(L, y, fx, y, { c: c, w: 2.4 }) : line(L, y, x + 3, y - 16, { c: c, w: 2.4 });
    s += line(fx, y, R, y, { c: c, w: 2.4 });
    if (type === 'a') s += line(fx, y - 6, fx, y + 6, { c: c, w: 2 });
    if (type === 'b') s += line(x - 5, y + 9, x + 10, y - 12, { c: c, w: 1.8 });
    if (o.push) s += line(x + 1, closed ? y - 3 : y - 15, x + 1, y - 30, { c: c, w: 1.8 }) + line(x - 9, y - 30, x + 11, y - 30, { c: c, w: 2.4 });
    if (o.timer) s += F.path('M' + (x - 12) + ',' + (y - 22) + ' A12,12 0 0 1 ' + (x + 12) + ',' + (y - 22), { c: c, w: 1.8 });
    if (o.limit) s += line(L, y, L - 11, y - 14, { c: c, w: 1.8 }) + F.circle(L - 14, y - 18, 4.5, { fill: C.paper, c: c, w: 1.8 });
    return s;
  }
  /* 세로 a접점(주회로용) — y0 에서 y0+34 까지 */
  function vc(x, y0, c) {
    c = c || C.ink;
    return line(x, y0, x, y0 + 8, { c: c, w: 2.4 }) + line(x, y0 + 26, x, y0 + 34, { c: c, w: 2.4 }) +
      line(x, y0 + 26, x + 10, y0 + 10, { c: c, w: 2.4 }) + dot(x, y0 + 26, 2.4, c);
  }
  /* 릴레이·MC 코일(원) */
  function coil(x, y, lbl, o) {
    o = o || {};
    return F.circle(x, y, o.r || 16, { fill: o.on ? C.greenL : C.paper, c: o.c || (o.on ? C.green : C.ink), w: 2.2 }) +
      (lbl ? t(x, y + 0.5, lbl, { a: 'm', size: o.size || 13, b: 1, c: o.c || (o.on ? C.green : C.ink), halo: false }) : '');
  }
  /* 표시등(원 + X) */
  function lamp(x, y, o) {
    o = o || {};
    var c = o.c || C.ink, r = o.r || 15, k = r * 0.7;
    return F.circle(x, y, r, { fill: o.on ? C.yellowL : C.paper, c: c, w: 2.2 }) +
      line(x - k, y - k, x + k, y + k, { c: c, w: 1.8 }) + line(x - k, y + k, x + k, y - k, { c: c, w: 1.8 });
  }
  /* 끊어진 선 표시 */
  function cut(x, y) {
    return line(x - 6, y - 7, x + 6, y + 7, { c: C.red, w: 2.4 }) + line(x - 6, y + 7, x + 6, y - 7, { c: C.red, w: 2.4 });
  }

  /* PLC 래더 — a접점 ┤├ (단자 x±6) · b접점은 o.b · 이름표는 위(o.below 면 아래) */
  function la(x, y, lbl, o) {
    o = o || {};
    var c = o.c || C.ink, s = line(x - 6, y - 14, x - 6, y + 14, { c: c, w: 2.4 }) + line(x + 6, y - 14, x + 6, y + 14, { c: c, w: 2.4 });
    if (o.b) s += line(x - 10, y + 12, x + 10, y - 12, { c: c, w: 2 });
    if (lbl) s += t(x, o.below ? y + 27 : y - 27, lbl, { a: 'm', size: o.size || 14, b: 1, c: c });
    return s;
  }
  /* 래더 코일 ( ) — 단자 x±9 */
  function lc(x, y, lbl, o) {
    o = o || {};
    var c = o.c || C.blue;
    return F.path('M' + (x - 3) + ',' + (y - 14) + ' Q' + (x - 15) + ',' + y + ' ' + (x - 3) + ',' + (y + 14), { c: c, w: 2.4 }) +
      F.path('M' + (x + 3) + ',' + (y - 14) + ' Q' + (x + 15) + ',' + y + ' ' + (x + 3) + ',' + (y + 14), { c: c, w: 2.4 }) +
      (lbl ? t(x, o.below ? y + 27 : y - 27, lbl, { a: 'm', size: o.size || 14, b: 1, c: c }) : '');
  }
  /* 래더 명령 상자 [TON …] — 왼쪽 끝 x, 폭 bw */
  function lbox(x, y, bw, txt, o) {
    o = o || {};
    return box(x, y - 16, bw, 32, { fill: o.fill || C.paper, c: o.c || C.ink, w: 1.8, r: 3 }) +
      t(x + bw / 2, y + 0.5, txt, { a: 'm', size: o.size || 14, b: 1, halo: false, c: o.c || C.ink });
  }
  function bus(x, y1, y2, c) { return line(x, y1, x, y2, { c: c || C.ink, w: 3.4 }); }
  /* 신호 파형 — [x, 높음?] 목록을 계단선으로 */
  function wave(xs, lo, hi, x0, x1, o) {
    o = o || {};
    var pts = [[x0, lo]], lvl = lo;
    xs.forEach(function (x) { pts.push([x, lvl]); lvl = lvl === lo ? hi : lo; pts.push([x, lvl]); });
    pts.push([x1, lvl]);
    return F.poly(pts, { c: o.c || C.ink, w: o.w || 2.4 });
  }

  return {

  /* ─────────── 1 · 제어반 배선 ─────────── */
  'seq-fb': { stage: [1], cards: ['시퀀스 제어 — 정해진 순서대로 간다'],
    cap: '시퀀스는 조건이 맞으면 다음 순서로, 피드백은 결과를 되먹여 목표와 비교한다',
    draw: function () {
      var s = t(120, 28, '시퀀스 제어', { a: 'm', b: 1, size: 17, c: C.blue }) +
        t(360, 28, '피드백(서보) 제어', { a: 'm', b: 1, size: 17, c: C.green }) + divider(240, 16, 244);
      var st = ['급수', '세탁', '탈수'], cond = ['물이 다 차면', '세탁이 끝나면'];
      for (var i = 0; i < 3; i++) {
        var y = 52 + i * 68;
        s += box(62, y, 116, 40, { fill: C.blueL, c: C.blue, label: st[i] }) + F.num(62, y, i + 1, { c: C.blue });
        if (i < 2) s += arrow(120, y + 42, 120, y + 66, { c: C.blue, w: 2, head: 9 }) + t(130, y + 54, cond[i], { size: 13, c: C.sub });
      }
      s += t(120, 244, '세탁기 · 신호등 · 컨베이어', { a: 'm', size: 13, c: C.sub });
      /* 피드백 고리 */
      s += t(340, 56, '목표값', { a: 'm', b: 1 }) + arrow(340, 68, 340, 88, { w: 2, head: 9 });
      s += box(290, 90, 100, 36, { fill: C.greenL, c: C.green, label: '비교' });
      s += arrow(340, 126, 340, 146, { w: 2, head: 9 });
      s += box(290, 148, 100, 36, { fill: C.greenL, c: C.green, label: '제어 (히터)' });
      s += arrow(340, 184, 340, 204, { w: 2, head: 9 }) + t(340, 218, '결과 (온도)', { a: 'm', b: 1 });
      s += F.route([[392, 218], [448, 218], [448, 108], [393, 108]], { c: C.green, w: 2, head: 10 });
      s += t(442, 164, '되먹임', { a: 'e', size: 14, b: 1, c: C.green });
      s += t(360, 244, '온도 · 위치 · 속도 제어', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 262, s);
    } },

  'sym-contact': { stage: [1], cards: ['전기 기호 — 이 여덟 개면 도면이 읽힌다'],
    cap: '접점 기호 — 힘을 주지 않은 평소 상태로 그린다 (a는 떨어진 접점, b는 붙은 접점 + 사선)',
    draw: function () {
      var cx = [85, 240, 395], cy = [74, 190], s = '';
      var it = [
        ['a', {}, 'a접점 (NO)'], ['b', {}, 'b접점 (NC)'], ['a', { timer: 1 }, '한시 접점 (TR)'],
        ['a', { push: 1 }, '기동 버튼 (a)'], ['b', { push: 1 }, '정지 버튼 (b)'], ['a', { limit: 1 }, '리밋 스위치 (LS)']];
      for (var i = 0; i < 6; i++) {
        var x = cx[i % 3], y = cy[Math.floor(i / 3)];
        s += w(x - 58, y, x - 18) + w(x + 18, y, x + 58) + sc(it[i][0], x, y, it[i][1]);
        s += t(x, y + 32, it[i][2], { a: 'm', b: 1, size: 15, ans: 1 });
      }
      s += line(16, 130, 464, 130, { c: C.edge, w: 1.4 });
      return F.svg(480, 244, s);
    } },

  'sym-device': { stage: [1], cards: ['전기 기호 — 이 여덟 개면 도면이 읽힌다'],
    cap: '기기 기호 — 코일은 원, 표시등은 원 + X, 과부하계전기는 히터(물결), 전동기는 M 3~',
    draw: function () {
      var s = '', r1 = [62, 178, 302, 418], r2 = [100, 240, 380], y1 = 66, y2 = 176;
      function wires(x, y, a, b) { return w(x - 48, y, x - a) + w(x + b, y, x + 48); }
      /* 1줄 */
      s += wires(r1[0], y1, 16, 16) + coil(r1[0], y1, '') + t(r1[0], y1 + 34, '릴레이 코일', { a: 'm', b: 1, size: 15, ans: 1 });
      s += wires(r1[1], y1, 18, 18) + coil(r1[1], y1, 'MC', { r: 18 }) + t(r1[1], y1 + 34, '전자접촉기', { a: 'm', b: 1, size: 15, ans: 1 });
      s += wires(r1[2], y1, 20, 20) + box(r1[2] - 20, y1 - 14, 40, 28, { fill: C.paper, c: C.ink, w: 2.2, r: 2 }) +
        F.path('M' + (r1[2] - 17) + ',' + y1 + ' q6,-8 11,0 q6,8 11,0 q6,-8 12,0', { w: 1.8 }) +
        t(r1[2], y1 + 34, '과부하계전기', { a: 'm', b: 1, size: 15, ans: 1 }) + t(r1[2], y1 + 54, 'EOCR · THR', { a: 'm', size: 13, c: C.sub });
      s += wires(r1[3], y1, 15, 15) + lamp(r1[3], y1) + t(r1[3], y1 + 34, '표시등 (PL)', { a: 'm', b: 1, size: 15, ans: 1 });
      /* 2줄 */
      var bx = r2[0], by = y2 + 8;
      s += w(bx - 48, by, bx - 18) + w(bx + 18, by, bx + 48) +
        F.path('M' + (bx - 18) + ',' + by + ' A18,18 0 0 1 ' + (bx + 18) + ',' + by + ' Z', { fill: C.paper, w: 2.2 }) +
        t(bx, y2 + 34, '부저 (BZ)', { a: 'm', b: 1, size: 15, ans: 1 });
      s += wires(r2[1], y2, 20, 20) + F.poly([[r2[1], y2 - 18], [r2[1] + 20, y2], [r2[1], y2 + 18], [r2[1] - 20, y2]], { close: 1, fill: C.paper, w: 2.2 }) +
        t(r2[1], y2 + 34, '근접센서', { a: 'm', b: 1, size: 15, ans: 1 });
      s += wires(r2[2], y2, 20, 20) + F.circle(r2[2], y2, 20, { fill: C.paper, w: 2.2 }) +
        t(r2[2], y2 - 5, 'M', { a: 'm', b: 1, size: 16, halo: false }) + t(r2[2], y2 + 10, '3~', { a: 'm', size: 13, halo: false }) +
        t(r2[2], y2 + 38, '3상 유도전동기', { a: 'm', b: 1, size: 15, ans: 1 });
      s += line(16, 136, 464, 136, { c: C.edge, w: 1.4 });
      return F.svg(480, 236, s);
    } },

  ab: { stage: [1, 2], cards: ['a접점과 b접점 — 평소 상태가 다르다'],
    cap: 'a접점은 누르면 닫혀 켜지고, b접점은 누르면 열려 꺼진다',
    draw: function () {
      var s = t(185, 26, '평소 (손 안 댐)', { a: 'm', b: 1 }) + t(385, 26, '눌렀을 때', { a: 'm', b: 1, c: C.orange });
      s += t(46, 96, 'a접점', { a: 'm', b: 1, size: 17, c: C.blue }) + t(46, 118, 'NO', { a: 'm', size: 13, c: C.sub });
      s += t(46, 206, 'b접점', { a: 'm', b: 1, size: 17, c: C.red }) + t(46, 228, 'NC', { a: 'm', size: 13, c: C.sub });
      s += line(92, 148, 470, 148, { c: C.edge, w: 1.4 }) + line(285, 40, 285, 250, { c: C.edge, w: 1.4 });
      function cell(cx, y, type, pressed) {
        var on = type === 'a' ? pressed : !pressed, c = on ? C.green : C.ink, o = '';
        o += w(cx - 84, y, cx - 58, c) + sc(type, cx - 40, y, { push: 1, closed: on, c: c }) + w(cx - 22, y, cx + 24, c) +
          lamp(cx + 40, y, { on: on, c: on ? C.orange : C.ink }) + w(cx + 55, y, cx + 84, c);
        if (pressed) o += arrow(cx - 39, y - 56, cx - 39, y - 36, { c: C.orange, w: 1.8, head: 8 });
        o += t(cx, y + 36, on ? '켜짐' : '꺼짐', { a: 'm', b: 1, size: 15, c: on ? C.green : C.sub });
        return o;
      }
      s += cell(185, 96, 'a', 0) + cell(385, 96, 'a', 1) + cell(185, 206, 'b', 0) + cell(385, 206, 'b', 1);
      return F.svg(480, 262, s);
    } },

  failsafe: { stage: [1], cards: ['a접점과 b접점 — 평소 상태가 다르다'],
    cap: '정지 버튼을 b접점으로 — 선이 끊어져도 멈추는 쪽으로 고장 난다(페일세이프)',
    draw: function () {
      var s = t(120, 26, 'b접점 정지 — 올바름', { a: 'm', b: 1, c: C.green }) + t(360, 26, 'a접점 정지 — 위험', { a: 'm', b: 1, c: C.red }) +
        divider(240, 14, 208);
      /* 왼쪽: 전원 - 정지(b) - 단선 - MC */
      var y = 96;
      s += w(18, y, 50) + sc('b', 68, y, { push: 1 }) + w(86, y, 116) + cut(124, y) + w(132, y, 164) + coil(182, y, 'MC') + w(198, y, 226);
      s += t(68, y - 44, '정지', { a: 'm', size: 13, b: 1 }) + t(124, y + 22, '단선', { a: 'm', size: 13, c: C.red, b: 1 });
      s += t(120, 150, '선이 끊어지면', { a: 'm', size: 14, c: C.sub }) + t(120, 174, 'MC 가 바로 꺼진다', { a: 'm', b: 1, c: C.green }) +
        t(120, 198, '→ 멈춘다 (안전)', { a: 'm', b: 1, c: C.green });
      /* 오른쪽: 정지(a) - 단선 - 정지 릴레이 */
      s += w(258, y, 290) + sc('a', 308, y, { push: 1 }) + w(326, y, 356) + cut(364, y) + w(372, y, 404) + coil(422, y, '정지', { size: 12 }) + w(438, y, 466);
      s += t(308, y - 44, '정지', { a: 'm', size: 13, b: 1 }) + t(364, y + 22, '단선', { a: 'm', size: 13, c: C.red, b: 1 });
      s += t(360, 150, '선이 끊어지면', { a: 'm', size: 14, c: C.sub }) + t(360, 174, '눌러도 신호가 안 간다', { a: 'm', b: 1, c: C.red }) +
        t(360, 198, '→ 못 멈춘다 (위험)', { a: 'm', b: 1, c: C.red });
      s += t(240, 236, '고장 나도 안전한 쪽으로 — 비상정지 · 정지 · EOCR 은 b접점', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 256, s);
    } },

  /* ─────────── 2 · 회로 실습 ─────────── */
  'and-or': { stage: [2, 4], cards: ['AND 는 직렬, OR 는 병렬'],
    cap: 'AND 는 직렬(둘 다), OR 는 병렬(하나만), NOT 은 b접점(누르면 꺼짐)',
    draw: function () {
      var s = '';
      /* AND */
      var y = 64;
      s += t(40, y - 4, 'AND', { a: 'm', b: 1, size: 17, c: C.blue }) + t(40, y + 18, '직렬', { a: 'm', size: 13, c: C.sub });
      s += w(80, y, 127) + sc('a', 145, y) + w(163, y, 207) + sc('a', 225, y) + w(243, y, 315) + lamp(330, y) + w(345, y, 358);
      s += t(145, y - 30, 'PB1', { a: 'm', size: 13, b: 1 }) + t(225, y - 30, 'PB2', { a: 'm', size: 13, b: 1 });
      s += t(372, y - 10, '둘 다 눌러야', { size: 14 }) + t(372, y + 10, '켜진다', { size: 14, b: 1, c: C.blue });
      /* OR */
      var y1 = 140, y2 = 180;
      s += t(40, y1 + 14, 'OR', { a: 'm', b: 1, size: 17, c: C.green }) + t(40, y1 + 36, '병렬', { a: 'm', size: 13, c: C.sub });
      s += w(80, y1, 110) + w(110, y1, 167) + sc('a', 185, y1) + w(203, y1, 260) +
        w(110, y1, 110, y2) + w(110, y2, 167) + sc('a', 185, y2) + w(203, y2, 260) + w(260, y2, 260, y1) +
        w(260, y1, 315) + lamp(330, y1) + w(345, y1, 358) + dot(110, y1, 3.2) + dot(260, y1, 3.2);
      s += t(185, y1 - 30, 'PB1', { a: 'm', size: 13, b: 1 }) + t(185, y2 + 20, 'PB2', { a: 'm', size: 13, b: 1 });
      s += t(372, y1 - 10, '하나만 눌러도', { size: 14 }) + t(372, y1 + 10, '켜진다', { size: 14, b: 1, c: C.green });
      /* NOT */
      var y3 = 262;
      s += t(40, y3 - 4, 'NOT', { a: 'm', b: 1, size: 17, c: C.red }) + t(40, y3 + 18, 'b접점', { a: 'm', size: 13, c: C.sub });
      s += w(80, y3, 167) + sc('b', 185, y3) + w(203, y3, 315) + lamp(330, y3) + w(345, y3, 358);
      s += t(185, y3 - 30, 'PB1', { a: 'm', size: 13, b: 1 });
      s += t(372, y3 - 10, '누르면', { size: 14 }) + t(372, y3 + 10, '꺼진다', { size: 14, b: 1, c: C.red });
      s += line(16, 104, 464, 104, { c: C.edge, w: 1.4 }) + line(16, 214, 464, 214, { c: C.edge, w: 1.4 });
      return F.svg(480, 292, s);
    } },

  valve52: { stage: [2], cards: ['전자밸브 — 전기로 공기 길을 바꾼다'],
    cap: '5포트 2위치 편솔 밸브 — 네모 칸 수가 위치 수, 드나드는 구멍 수가 포트 수 (파일럿 포트는 세지 않는다)',
    draw: function () {
      var s = t(240, 24, '5포트 2위치 편솔 밸브', { a: 'm', b: 1, size: 17 });
      /* 칸 두 개 */
      s += box(160, 80, 70, 70, { fill: C.paper, c: C.ink, w: 2.2, r: 0 }) + box(230, 80, 70, 70, { fill: C.blueL, c: C.ink, w: 2.2, r: 0 });
      /* 오른쪽 칸(평소) — 공급 → 출력, 출력 → 배기, 한 배기는 막힘 */
      s += arrow(265, 148, 284, 83, { w: 1.8, head: 9 }) + arrow(245, 82, 240, 147, { w: 1.8, head: 9 });
      s += line(290, 150, 290, 138, { w: 1.8 }) + line(283, 138, 297, 138, { w: 1.8 });
      /* 왼쪽 칸(여자) */
      s += arrow(195, 148, 176, 83, { w: 1.8, head: 9 }) + arrow(215, 82, 220, 147, { w: 1.8, head: 9 });
      s += line(170, 150, 170, 138, { w: 1.8 }) + line(163, 138, 177, 138, { w: 1.8 });
      /* 포트(바깥 선은 평소 칸에만) */
      s += line(245, 80, 245, 60, { w: 2 }) + line(285, 80, 285, 60, { w: 2 });
      s += line(240, 150, 240, 172, { w: 2 }) + line(265, 150, 265, 172, { w: 2 }) + line(290, 150, 290, 172, { w: 2 });
      /* 솔레노이드 · 스프링 */
      s += box(124, 97, 36, 36, { fill: C.paper, c: C.ink, w: 2, r: 0 }) + line(127, 130, 157, 100, { w: 2 });
      s += F.poly([[300, 115], [306, 103], [314, 127], [322, 103], [330, 127], [336, 115], [344, 115]], { w: 2 });
      s += t(265, 46, '출력 ×2', { a: 'm', size: 14 }) + t(265, 188, '공급 1 · 배기 2', { a: 'm', size: 14 });
      s += t(142, 162, '솔레노이드', { a: 'm', size: 14, b: 1, c: C.blue }) + t(322, 88, '스프링', { a: 'm', size: 14, b: 1 });
      s += t(195, 66, '전기 ON', { a: 'm', size: 13, c: C.blue, b: 1 }) + t(334, 150, '평소', { a: 'm', size: 13, c: C.sub, b: 1 });
      s += t(240, 222, '칸 2개 = 2위치 · 구멍 5개 = 5포트', { a: 'm', b: 1, size: 15 });
      s += t(240, 246, '빗금 네모 = 솔레노이드 · 지그재그 = 복귀 스프링', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 262, s);
    } },

  'sol-single-double': { stage: [2], cards: ['전자밸브 — 전기로 공기 길을 바꾼다'],
    cap: '편솔은 전기가 끊기면 스프링이 초기 위치로 되돌리고, 양솔은 마지막 위치를 기억한다',
    draw: function () {
      function mv(cx, y, dbl, act) {
        var x0 = cx - 64, o = '';
        o += box(x0, y + 6, 24, 28, { fill: C.paper, c: C.ink, w: 1.8, r: 0 }) + line(x0 + 2, y + 32, x0 + 22, y + 8, { w: 1.6 });
        o += box(x0 + 24, y, 40, 40, { fill: act === 1 ? C.orangeL : C.paper, c: C.ink, w: 2, r: 0 });
        o += box(x0 + 64, y, 40, 40, { fill: act === 2 ? C.blueL : C.paper, c: C.ink, w: 2, r: 0 });
        o += arrow(x0 + 34, y + 36, x0 + 54, y + 5, { w: 1.5, head: 7 }) + arrow(x0 + 84, y + 36, x0 + 84, y + 5, { w: 1.5, head: 7 });
        if (dbl) o += box(x0 + 104, y + 6, 24, 28, { fill: C.paper, c: C.ink, w: 1.8, r: 0 }) + line(x0 + 106, y + 32, x0 + 126, y + 8, { w: 1.6 });
        else o += F.poly([[x0 + 104, y + 20], [x0 + 108, y + 10], [x0 + 113, y + 30], [x0 + 118, y + 10], [x0 + 123, y + 30], [x0 + 128, y + 20]], { w: 1.6 });
        return o;
      }
      var s = t(120, 26, '편솔', { a: 'm', b: 1, size: 17, c: C.blue }) + t(120, 48, '솔레노이드 1 + 스프링', { a: 'm', size: 13, c: C.sub }) +
        t(360, 26, '양솔', { a: 'm', b: 1, size: 17, c: C.orange }) + t(360, 48, '솔레노이드 2', { a: 'm', size: 13, c: C.sub }) +
        divider(240, 14, 184);
      s += mv(120, 70, 0, 2) + mv(360, 70, 1, 1);
      s += t(120, 136, '전기가 끊기면', { a: 'm', size: 14 }) + t(120, 160, '스프링 쪽 칸으로 복귀', { a: 'm', b: 1, c: C.blue });
      s += t(360, 136, '전기가 끊기면', { a: 'm', size: 14 }) + t(360, 160, '마지막 칸 그대로', { a: 'm', b: 1, c: C.orange });
      s += t(240, 206, '정전 때 반드시 원위치로 가야 하면 → 편솔', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 226, s);
    } },

  /* ─────────── 3 · 자기유지 · 정역 ─────────── */
  'self-hold': { stage: [3], cards: ['손을 떼도 계속 돌게 — 자기유지'],
    cap: '자기유지 — 버튼에서 손을 떼도 MC 자기 a접점이 전기를 물고 있다',
    draw: function () {
      var G = C.green, y = 86, y2 = 152, s = bus(24, 48, 176) + bus(456, 48, 176);
      /* 전기가 흐르는 길(초록) — 손을 뗀 뒤 */
      s += w(24, y, 70, G, 1) + w(70, y, 70, y2, G, 1) + w(70, y2, 88, G, 1) + sc('a', 106, y2, { closed: true, c: G }) +
        w(124, y2, 150, G, 1) + w(150, y2, 150, y, G, 1) + w(150, y, 172, G, 1) + sc('b', 190, y, { push: 1, c: G }) +
        w(208, y, 244, G, 1) + sc('b', 262, y, { c: G }) + w(280, y, 364, G, 1) + coil(382, y, 'MC', { on: 1, r: 18 }) + w(400, y, 456, G, 1);
      /* 손을 뗀 기동 버튼 */
      s += w(70, y, 88) + sc('a', 106, y, { push: 1 }) + w(124, y, 150) + dot(70, y, 3.2) + dot(150, y, 3.2, G);
      s += t(106, y - 44, 'PB-ON', { a: 'm', size: 13, b: 1 }) + t(190, y - 44, 'PB-OFF', { a: 'm', size: 13, b: 1, c: C.red }) +
        t(262, y - 30, 'EOCR', { a: 'm', size: 13, b: 1, c: C.red });
      s += t(106, y2 + 24, 'MC a접점', { a: 'm', size: 13, b: 1, c: G });
      s += t(330, 128, 'b접점 — 누르거나 과부하면 끊김', { a: 'm', size: 13, c: C.red });
      s += F.num(34, 210, 1, { c: C.blue }) + t(52, 210, 'PB-ON 을 누르면 MC 가 켜진다', { size: 14 });
      s += F.num(34, 238, 2, { c: G }) + t(52, 238, 'MC a접점이 닫혀 전기를 물고 있다 → 손을 떼도 유지', { size: 14, b: 1, c: G });
      return F.svg(480, 258, s);
    } },

  interlock: { stage: [3], cards: ['인터록 — 둘이 동시에 켜지면 큰일 난다'],
    cap: '인터록 — MC1 이 켜지면 역회전 줄의 MC1 b접점이 열려 MC2 는 켜질 수 없다',
    draw: function () {
      var G = C.green, y1 = 84, y2 = 176, s = bus(24, 44, 206) + bus(456, 44, 206);
      s += w(24, y1, 86, G, 1) + sc('a', 104, y1, { push: 1, closed: true, c: G }) + w(122, y1, 200, G, 1) + sc('b', 218, y1, { c: G }) +
        w(236, y1, 364, G, 1) + coil(382, y1, 'MC1', { on: 1, r: 18, size: 12 }) + w(400, y1, 456, G, 1);
      s += w(24, y2, 86) + sc('a', 104, y2, { push: 1 }) + w(122, y2, 200) + sc('b', 218, y2, { closed: false, c: C.red }) +
        w(236, y2, 364) + coil(382, y2, 'MC2', { r: 18, size: 12 }) + w(400, y2, 456);
      s += t(104, y1 - 44, '정회전 PB', { a: 'm', size: 13, b: 1 }) + t(218, y1 - 30, 'MC2 b접점', { a: 'm', size: 13, b: 1 });
      s += t(104, y2 + 26, '역회전 PB', { a: 'm', size: 13, b: 1 }) + t(218, y2 + 26, 'MC1 b접점', { a: 'm', size: 13, b: 1, c: C.red });
      s += t(382, y1 - 32, '정회전 ON', { a: 'm', size: 13, b: 1, c: G }) + t(382, y2 + 30, '못 켜짐', { a: 'm', size: 13, b: 1, c: C.red });
      s += F.poly([[382, 104], [382, 132], [226, 132], [226, 160]], { c: C.orange, w: 1.6, dash: '5 4' });
      s += t(304, 120, 'MC1 이 켜지면 이 접점이 열린다', { a: 'm', size: 13, b: 1, c: C.orange });
      s += t(240, 238, '서로 상대의 b접점을 직렬로 — 동시에 켜질 수 없다', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 256, s);
    } },

  'fwd-rev': { stage: [3, 5], cards: ['손을 떼도 계속 돌게 — 자기유지'],
    cap: '정역 운전 주회로 — MC2 쪽에서 3상 중 두 선(R·T)을 바꿔 넣으면 반대로 돈다',
    draw: function () {
      var s = '', ph = [['R', 46], ['S', 62], ['T', 78]], out = [178, 194, 210];
      ph.forEach(function (p) { s += line(44, p[1], 380, p[1], { w: 2.2 }) + t(32, p[1], p[0], { a: 'm', b: 1, size: 14, c: C.red }); });
      out.forEach(function (y, i) { s += line(110, y, 406, y, { w: 2.2 }) + t(98, y, ['U', 'V', 'W'][i], { a: 'm', size: 13, b: 1 }); });
      /* MC1 — 그대로 */
      [110, 130, 150].forEach(function (x, i) {
        s += line(x, ph[i][1], x, 100, { w: 2.2 }) + dot(x, ph[i][1], 3.2) + vc(x, 100) + line(x, 134, x, out[i], { w: 2.2 }) + dot(x, out[i], 3.2);
      });
      s += t(168, 112, 'MC1', { b: 1 }) + t(168, 132, '정회전', { size: 13, c: C.sub });
      /* MC2 — R 과 T 를 바꿈 */
      [300, 320, 340].forEach(function (x, i) { s += line(x, ph[i][1], x, 100, { w: 2.2 }) + dot(x, ph[i][1], 3.2) + vc(x, 100, i === 1 ? C.ink : C.red); });
      s += F.poly([[300, 134], [340, 160], [340, 210]], { c: C.red, w: 2.4 }) + F.poly([[340, 134], [300, 160], [300, 178]], { c: C.red, w: 2.4 }) +
        line(320, 134, 320, 194, { w: 2.2 }) + dot(300, 178, 3.2, C.red) + dot(320, 194, 3.2) + dot(340, 210, 3.2, C.red);
      s += t(358, 112, 'MC2', { b: 1, c: C.red }) + t(358, 132, '역회전', { size: 13, c: C.sub });
      s += t(292, 150, 'R↔T', { a: 'e', size: 14, b: 1, c: C.red });
      /* 전동기 */
      s += line(406, 178, 422, 184, { w: 2.2 }) + line(406, 194, 420, 194, { w: 2.2 }) + line(406, 210, 422, 204, { w: 2.2 });
      s += F.circle(442, 194, 22, { fill: C.paper, w: 2.2 }) + t(442, 188, 'M', { a: 'm', b: 1, halo: false }) + t(442, 204, '3~', { a: 'm', size: 13, halo: false });
      s += t(240, 244, '두 선을 바꾸면 반대로 · 세 선을 다 바꾸면 그대로', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 4 · 래더 · PLC ─────────── */
  'ladder-read': { stage: [4], cards: ['래더 다이어그램 — 왼쪽에서 오른쪽으로 읽는다'],
    cap: '래더는 왼쪽 모선 → 접점 → 코일(오른쪽 끝) 순서로, 한 줄(렁)씩 위에서 아래로 실행한다',
    draw: function () {
      var y1 = 100, y2 = 170, s = bus(44, 60, 196) + bus(436, 60, 196);
      s += t(44, 48, '왼쪽 모선', { a: 'm', size: 13, c: C.sub }) + t(436, 48, '오른쪽 모선', { a: 'm', size: 13, c: C.sub });
      s += w(44, y1, 124) + la(130, y1, 'X0') + w(136, y1, 204) + la(210, y1, 'X1', { b: 1 }) + w(216, y1, 371) + lc(380, y1, 'Y0') + w(389, y1, 436);
      s += w(44, y2, 124) + la(130, y2, 'X2') + w(136, y2, 371) + lc(380, y2, 'Y1') + w(389, y2, 436);
      s += F.num(20, y1, 1, { c: C.blue, r: 10, size: 12 }) + F.num(20, y2, 2, { c: C.blue, r: 10, size: 12 });
      s += t(130, y1 + 26, '접점', { a: 'm', size: 13, c: C.sub }) + t(380, y1 + 26, '코일', { a: 'm', size: 13, c: C.sub });
      s += arrow(150, 22, 310, 22, { c: C.blue, w: 1.8, head: 9 }) + t(320, 22, '왼 → 오', { size: 14, b: 1, c: C.blue });
      s += arrow(458, 80, 458, 186, { c: C.blue, w: 1.8, head: 9 }) + t(476, 206, '위 → 아래', { a: 'e', size: 13, b: 1, c: C.blue });
      s += t(240, 228, '접점은 왼쪽 · 코일은 오른쪽 끝', { a: 'm', b: 1, size: 15, c: C.orange });
      return F.svg(480, 248, s);
    } },

  'relay-ladder': { stage: [4], cards: ['래더 다이어그램 — 왼쪽에서 오른쪽으로 읽는다'],
    cap: '릴레이 자기유지 회로를 그대로 래더로 옮긴다 — PB-ON→X0 · PB-OFF→X1 · MC→Y0',
    draw: function () {
      var y = 90, yh = 150, s = t(118, 24, '릴레이 회로', { a: 'm', b: 1, size: 15 }) + t(362, 24, '래더 (PLC)', { a: 'm', b: 1, size: 15, c: C.blue });
      /* 왼쪽 — 유접점 */
      s += bus(14, 62, 170) + bus(226, 62, 170);
      s += w(14, y, 36) + sc('a', 50, y, { push: 1, hw: 14 }) + w(64, y, 98) + sc('b', 112, y, { push: 1, hw: 14 }) + w(126, y, 170) + coil(186, y, 'MC', { r: 15, size: 12 }) + w(201, y, 226);
      s += w(24, y, 24, yh) + w(24, yh, 36) + sc('a', 50, yh, { hw: 14 }) + w(64, yh, 80) + w(80, yh, 80, y) + dot(24, y, 3) + dot(80, y, 3);
      s += t(50, y - 44, 'PB-ON', { a: 'm', size: 13, b: 1 }) + t(114, y - 44, 'PB-OFF', { a: 'm', size: 13, b: 1 }) + t(50, yh + 22, 'MC', { a: 'm', size: 13, b: 1 });
      /* 오른쪽 — 래더 */
      s += bus(258, 62, 170) + bus(466, 62, 170);
      s += w(258, y, 294) + la(300, y, 'X0') + w(306, y, 354) + la(360, y, 'X1', { b: 1 }) + w(366, y, 421) + lc(430, y, 'Y0') + w(439, y, 466);
      s += w(276, y, 276, yh) + w(276, yh, 294) + la(300, yh, 'Y0', { below: 1 }) + w(306, yh, 326) + w(326, yh, 326, y) + dot(276, y, 3) + dot(326, y, 3);
      s += t(240, 218, 'PB-ON → X0 · PB-OFF → X1 · MC → Y0', { a: 'm', size: 14, b: 1 });
      s += t(240, 242, '같은 자기유지 — 모양이 그대로 옮겨진다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 258, s);
    } },

  'timer-chart': { stage: [4, 8], cards: ['타이머 — 켜짐 지연과 꺼짐 지연'],
    cap: 'TON 은 켜지고 t 뒤에 켜지고, TOFF 는 꺼지고 t 뒤에 꺼진다 (t = 설정 시간)',
    draw: function () {
      var s = divider(190, 36, 226) + divider(330, 36, 226);
      s += t(190, 24, '입력 켜짐', { a: 'm', size: 13, c: C.sub }) + t(330, 24, '입력 꺼짐', { a: 'm', size: 13, c: C.sub });
      s += t(20, 60, '입력', { b: 1 });
      s += wave([190, 330], 72, 46, 140, 452);
      s += t(20, 126, 'TON', { b: 1, c: C.blue }) + t(20, 146, '켜짐 지연', { size: 13, c: C.sub });
      s += wave([260, 330], 140, 114, 140, 452, { c: C.blue });
      s += F.dim(190, 154, 260, 154, 't', { c: C.blue, side: -1 });
      s += t(20, 194, 'TOFF', { b: 1, c: C.green }) + t(20, 214, '꺼짐 지연', { size: 13, c: C.sub });
      s += wave([190, 400], 208, 182, 140, 452, { c: C.green });
      s += F.dim(330, 222, 400, 222, 't', { c: C.green, side: -1 });
      s += t(240, 252, '입력이 t 전에 끊기면 현재값은 0 으로 — 처음부터 다시 센다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 266, s);
    } },

  'ctu-chart': { stage: [4, 7, 8], cards: ['타이머 — 켜짐 지연과 꺼짐 지연'],
    cap: '카운터(CTU) — 입력이 들어올 때마다 1씩 세고, 설정값(예: 5)에 닿으면 접점 ON · 리셋하면 0',
    draw: function () {
      var s = '', xs = [160, 200, 240, 280, 320], pts = [];
      xs.forEach(function (x) { pts.push(x, x + 16); });
      s += t(16, 54, '센서 입력', { b: 1, size: 15 }) + wave(pts, 64, 42, 136, 462);
      s += t(16, 96, '현재값', { size: 14, c: C.sub });
      xs.forEach(function (x, i) { s += t(x + 8, 96, String(i + 1), { a: 'm', b: 1, size: 15, c: i === 4 ? C.blue : C.ink }); });
      s += t(436, 96, '0', { a: 'm', b: 1, size: 15, c: C.red });
      s += t(16, 140, 'C 접점', { b: 1, size: 15, c: C.blue }) + wave([320, 400], 150, 126, 136, 462, { c: C.blue });
      s += t(360, 116, '5 에 닿음', { a: 'm', size: 13, b: 1, c: C.blue });
      s += t(16, 198, '리셋', { b: 1, size: 15, c: C.red }) + wave([400, 416], 208, 186, 136, 462, { c: C.red });
      s += divider(320, 30, 214) + divider(400, 30, 214);
      s += t(240, 238, '시간(T)이 아니라 횟수(C)를 센다', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 256, s);
    } },

  /* ─────────── 5 · 주회로 배선 ─────────── */
  'main-ctrl': { stage: [5], cards: ['제어회로와 주회로는 다른 길이다'],
    cap: '주회로는 모터로 가는 큰 전류(굵은 선), 제어회로는 MC 코일만 켜고 끄는 작은 신호(가는 선)',
    draw: function () {
      var R = C.red, s = t(110, 24, '주회로 (동력)', { a: 'm', b: 1, size: 16, c: R }) + t(352, 24, '제어회로 (신호)', { a: 'm', b: 1, size: 16, c: C.blue });
      var xs = [70, 110, 150];
      xs.forEach(function (x, i) {
        s += t(x, 44, ['R', 'S', 'T'][i], { a: 'm', b: 1, size: 14, c: R });
        s += line(x, 54, x, 76, { c: R, w: 3 }) + line(x, 100, x, 118, { c: R, w: 3 }) + vc(x, 118) + line(x, 152, x, 172, { c: R, w: 3 }) +
          line(x, 196, x, 206, { c: R, w: 3 }) + line(x, 206, 110 + (x - 110) * 0.35, 220, { c: R, w: 3 });
      });
      s += box(48, 76, 124, 24, { fill: C.redL, c: R, label: 'MCCB', size: 14 });
      s += box(48, 172, 124, 24, { fill: C.redL, c: R }) + F.path('M58,184 q6,-8 12,0 q6,8 12,0 q6,-8 12,0', { w: 1.6 }) + t(132, 184, 'EOCR', { a: 'm', b: 1, size: 14, halo: false });
      s += t(56, 135, 'MC', { a: 'e', b: 1, size: 14 });
      s += F.circle(110, 240, 22, { fill: C.paper, c: R, w: 2.4 }) + t(110, 234, 'M', { a: 'm', b: 1, halo: false }) + t(110, 250, '3~', { a: 'm', size: 13, halo: false });
      s += t(110, 282, '3상 380V · 굵은 선', { a: 'm', size: 13, c: C.sub });
      /* 제어회로 */
      var y = 92, yh = 146, K = { c: C.ink };
      s += line(240, 54, 240, 186, { w: 2 }) + line(466, 54, 466, 186, { w: 2 });
      s += w(240, y, 258) + sc('a', 272, y, { push: 1, hw: 14 }) + w(286, y, 318) + sc('b', 332, y, { push: 1, hw: 14 }) + w(346, y, 374) +
        sc('b', 388, y, { hw: 14 }) + w(402, y, 424) + coil(440, y, 'MC', { r: 15, size: 12, c: C.blue }) + w(455, y, 466);
      s += w(250, y, 250, yh) + w(250, yh, 258) + sc('a', 272, yh, { hw: 14 }) + w(286, yh, 300) + w(300, yh, 300, y) + dot(250, y, 3) + dot(300, y, 3);
      s += t(272, 50, 'PB-ON', { a: 'm', size: 13, b: 1 }) + t(332, 50, 'PB-OFF', { a: 'm', size: 13, b: 1 }) + t(388, 64, 'EOCR', { a: 'm', size: 13, b: 1 }) +
        t(272, yh + 22, 'MC', { a: 'm', size: 13, b: 1 });
      s += t(352, 204, '단상 220V 또는 DC 24V · 가는 선', { a: 'm', size: 13, c: C.sub });
      /* MC 코일 → 주접점 */
      s += F.route([[440, 110], [440, 232], [196, 232], [196, 135], [166, 135]], { c: C.orange, w: 1.6, dash: '5 4', head: 9 });
      s += t(318, 252, 'MC 코일이 켜지면 주접점이 닫힌다', { a: 'm', size: 13, b: 1, c: C.orange });
      return F.svg(480, 298, s);
    } },

  /* ─────────── 6 · PLC 기본 ─────────── */
  scan: { stage: [6], cards: ['PLC 속은 이렇게 돌아간다 — 스캔'],
    cap: 'PLC 는 입력 읽기 → 연산 → 출력 갱신을 쉬지 않고 되풀이한다 (한 바퀴 = 1 스캔)',
    draw: function () {
      var s = '', xs = [20, 175, 330], a = ['입력 읽기', '연산', '출력 갱신'], b = ['한꺼번에 저장', '위 → 아래로 실행', '결과를 한꺼번에'];
      for (var i = 0; i < 3; i++) {
        s += box(xs[i], 60, 130, 62, { fill: C.blueL, c: C.blue }) + F.num(xs[i] + 4, 60, i + 1, { c: C.blue }) +
          t(xs[i] + 65, 83, a[i], { a: 'm', b: 1, halo: false }) + t(xs[i] + 65, 106, b[i], { a: 'm', size: 13, c: C.sub, halo: false });
      }
      s += arrow(151, 91, 173, 91, { w: 2, head: 9 }) + arrow(306, 91, 328, 91, { w: 2, head: 9 });
      s += t(85, 38, '버튼 · 센서 →', { a: 'm', size: 13, c: C.sub }) + t(395, 38, '→ 램프 · MC', { a: 'm', size: 13, c: C.sub });
      s += F.route([[395, 122], [395, 158], [85, 158], [85, 124]], { c: C.green, w: 2.2, head: 10 });
      s += t(240, 176, '끝없이 반복 — 한 바퀴 = 1 스캔', { a: 'm', b: 1, size: 15, c: C.green });
      s += t(240, 208, '한 바퀴 도는 시간 = 스캔 타임 (수 ms)', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 226, s);
    } },

  'scan-miss': { stage: [6], cards: ['PLC 속은 이렇게 돌아간다 — 스캔'],
    cap: '입력은 스캔마다 한 번 읽는다 — 읽는 순간 사이에 끝난 짧은 신호는 놓친다',
    draw: function () {
      var s = '', rd = [110, 220, 330, 440];
      rd.forEach(function (x) { s += divider(x, 40, 140) + F.poly([[x - 7, 34], [x + 7, 34], [x, 44]], { close: 1, fill: C.blue, c: C.blue, w: 1 }); });
      s += t(16, 22, '▼ = 입력을 읽는 순간', { size: 13, c: C.blue, b: 1 });
      s += t(16, 96, '센서', { b: 1 }) + wave([170, 270, 360, 390], 110, 78, 70, 462);
      s += F.circle(220, 78, 7, { fill: C.greenL, c: C.green, w: 2 }) + t(220, 60, '잡음 ✓', { a: 'm', b: 1, size: 14, c: C.green });
      s += t(375, 60, '놓침 ✕', { a: 'm', b: 1, size: 14, c: C.red });
      s += arrow(70, 150, 466, 150, { c: C.sub, w: 1.4, head: 8 });
      s += t(165, 168, '스캔 1', { a: 'm', size: 13, c: C.sub }) + t(275, 168, '스캔 2', { a: 'm', size: 13, c: C.sub }) + t(385, 168, '스캔 3', { a: 'm', size: 13, c: C.sub });
      s += t(240, 198, '짧은 신호를 꼭 잡아야 하면 → 인터럽트 · 래치', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 216, s);
    } },

  'relay-plc': { stage: [6], cards: ['PLC 란 — 릴레이 제어반을 대신한다'],
    cap: '릴레이 제어반은 동작을 바꾸려면 배선을 다시 하고, PLC 는 프로그램만 고친다',
    draw: function () {
      var s = t(118, 26, '릴레이 제어반', { a: 'm', b: 1, size: 16, c: C.red }) + t(362, 26, 'PLC', { a: 'm', b: 1, size: 16, c: C.green });
      s += box(28, 44, 180, 124, { fill: C.grayL, c: C.sub, w: 1.6 });
      for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) s += box(42 + j * 42, 56 + i * 36, 26, 20, { fill: C.paper, c: C.ink, w: 1.4, r: 3 });
      s += F.path('M55,76 C70,100 110,70 139,112', { c: C.red, w: 1.4 }) + F.path('M97,76 C60,120 150,110 181,148', { c: C.red, w: 1.4 }) +
        F.path('M181,76 C150,100 90,130 55,148', { c: C.red, w: 1.4 }) + F.path('M139,76 C160,96 100,150 97,148', { c: C.red, w: 1.4 });
      s += t(118, 192, '동작을 바꾸려면', { a: 'm', size: 14 }) + t(118, 216, '배선을 다시', { a: 'm', b: 1, size: 16, c: C.red });
      s += arrow(214, 106, 246, 106, { w: 2.2, head: 10 });
      /* PLC + 노트북 */
      s += box(262, 56, 120, 84, { fill: C.greenL, c: C.green, w: 2 }) + t(322, 86, 'PLC', { a: 'm', b: 1, size: 18, halo: false, c: C.green });
      for (var k = 0; k < 6; k++) s += box(270 + k * 18, 118, 12, 12, { fill: C.paper, c: C.ink, w: 1.2, r: 2 });
      s += box(398, 70, 64, 44, { fill: C.paper, c: C.ink, w: 1.8, r: 4 }) + F.poly([[392, 118], [468, 118], [462, 126], [398, 126]], { close: 1, fill: C.grayM, w: 1.4 });
      s += line(408, 82, 450, 82, { w: 2, c: C.blue }) + line(408, 94, 440, 94, { w: 2, c: C.blue }) + line(408, 106, 452, 106, { w: 2, c: C.blue });
      s += F.path('M382,100 C388,100 390,122 398,122', { w: 1.6 });
      s += t(362, 192, '동작을 바꾸려면', { a: 'm', size: 14 }) + t(362, 216, '프로그램만 고친다', { a: 'm', b: 1, size: 16, c: C.green });
      return F.svg(480, 234, s);
    } },

  'plc-io': { stage: [6], cards: ['입력과 출력 — 무엇이 어디에 붙나'],
    cap: 'PLC 구성 — 입력 기기(신호를 준다) → 입력부 → CPU → 출력부 → 출력 기기(움직인다)',
    draw: function () {
      var s = t(64, 26, '입력 기기', { a: 'm', b: 1, c: C.blue }) + t(420, 26, '출력 기기', { a: 'm', b: 1, c: C.orange });
      s += box(140, 56, 200, 142, { fill: C.paper, c: C.ink, w: 2 }) + t(240, 44, 'PLC', { a: 'm', b: 1, size: 15 });
      s += box(150, 76, 56, 72, { fill: C.blueL, c: C.blue, label: '입력부', size: 14 });
      s += box(214, 76, 52, 72, { fill: C.grayL, c: C.ink, label: 'CPU', size: 15 });
      s += box(274, 76, 56, 72, { fill: C.orangeL, c: C.orange, label: '출력부', size: 14 });
      s += box(150, 160, 180, 28, { fill: C.grayL, c: C.sub, label: '전원부', size: 14 });
      s += arrow(206, 112, 213, 112, { w: 1.8, head: 7 }) + arrow(266, 112, 273, 112, { w: 1.8, head: 7 });
      var yi = [76, 112, 148], li = ['누름버튼', '리밋스위치', '근접센서'], lo = ['표시등', '솔레노이드', 'MC'];
      yi.forEach(function (y, i) {
        s += t(18, y, li[i], { size: 14 }) + line(100, y, 118, y, { w: 1.6 }) + line(118, y, 118, 112, { w: 1.6 });
        s += t(372, y, lo[i], { size: 14 }) + line(346, y, 364, y, { w: 1.6 }) + line(346, y, 346, 112, { w: 1.6 });
      });
      s += arrow(118, 112, 148, 112, { w: 1.8, head: 8, c: C.blue }) + arrow(331, 112, 346, 112, { w: 1.8, head: 8, c: C.orange });
      s += arrow(400, 148, 432, 148, { w: 1.6, head: 8 }) + F.circle(450, 148, 15, { fill: C.paper, w: 1.8 }) + t(450, 148, 'M', { a: 'm', b: 1, size: 14, halo: false });
      s += t(420, 176, '모터는 MC 를 거쳐', { a: 'm', size: 13, c: C.sub });
      s += t(240, 226, '입력 = 신호를 주는 것 · 출력 = 움직이는 것', { a: 'm', b: 1, size: 15 });
      s += t(240, 250, '어느 기기를 어느 번지에? → 입출력 할당표', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 266, s);
    } },

  /* ─────────── 7 · XG5000 래더 ─────────── */
  devices: { stage: [7], cards: ['디바이스 이름 — P M T C D', '메모리 영역 — P M T C D 를 구분한다'],
    cap: '디바이스 — X·Y 는 겉의 단자(실제 기기), M·T·C·D 는 PLC 속에서만 쓴다',
    draw: function () {
      var s = box(110, 40, 260, 150, { fill: C.grayL, c: C.ink, w: 2 }) + t(240, 58, 'PLC', { a: 'm', b: 1, size: 16, halo: false });
      s += box(122, 76, 60, 90, { fill: C.blueL, c: C.blue }) + t(152, 106, 'X', { a: 'm', b: 1, size: 24, c: C.blue, halo: false }) + t(152, 138, '입력', { a: 'm', size: 14, b: 1, halo: false });
      s += box(298, 76, 60, 90, { fill: C.orangeL, c: C.orange }) + t(328, 106, 'Y', { a: 'm', b: 1, size: 24, c: C.orange, halo: false }) + t(328, 138, '출력', { a: 'm', size: 14, b: 1, halo: false });
      var dv = [['M', '릴레이', 192, 76], ['T', '타이머', 242, 76], ['C', '카운터', 192, 122], ['D', '데이터', 242, 122]];
      dv.forEach(function (d) {
        s += box(d[2], d[3], 46, 42, { fill: C.paper, c: C.green, w: 1.6, r: 5 }) +
          t(d[2] + 23, d[3] + 14, d[0], { a: 'm', b: 1, size: 16, c: C.green, halo: false }) + t(d[2] + 23, d[3] + 31, d[1], { a: 'm', size: 13, halo: false });
      });
      s += t(240, 178, '속에만 있다 — 밖으로 선 없음', { a: 'm', size: 13, c: C.green, b: 1 });
      for (var i = 0; i < 3; i++) s += box(104, 92 + i * 26, 12, 12, { fill: C.paper, c: C.ink, w: 1.2, r: 2 }) + box(364, 92 + i * 26, 12, 12, { fill: C.paper, c: C.ink, w: 1.2, r: 2 });
      s += t(52, 112, '버튼', { a: 'm', size: 14 }) + t(52, 132, '센서', { a: 'm', size: 14 }) + arrow(78, 122, 102, 122, { w: 1.8, head: 8 });
      s += arrow(378, 122, 402, 122, { w: 1.8, head: 8 }) + t(432, 112, '램프', { a: 'm', size: 14 }) + t(432, 132, 'MC', { a: 'm', size: 14 });
      s += t(240, 216, 'X · Y = 실제 기기가 붙는 단자  ·  M T C D = 프로그램 안', { a: 'm', b: 1, size: 14 });
      s += t(240, 240, '(LS 실물 PLC 는 입출력 단자를 P 번지로 부른다)', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 256, s);
    } },

  'ladder-cmd': { stage: [4, 7], cards: ['디바이스 이름 — P M T C D'],
    cap: '래더 한 줄을 명령어로 — LOAD(시작) · OR(병렬) · AND NOT(직렬 b접점) · OUT(코일)',
    draw: function () {
      var y = 84, yh = 150, s = bus(18, 50, 176) + bus(282, 50, 176);
      s += w(18, y, 50) + la(56, y, 'X0') + w(62, y, 120) + la(126, y, 'X1', { b: 1 }) + w(132, y, 241) + lc(250, y, 'Y0') + w(259, y, 282);
      s += w(36, y, 36, yh) + w(36, yh, 50) + la(56, yh, 'Y0', { below: 1 }) + w(62, yh, 90) + w(90, yh, 90, y) + dot(36, y, 3) + dot(90, y, 3);
      s += F.num(78, 62, 1, { c: C.blue, r: 10, size: 12 }) + F.num(78, yh - 22, 2, { c: C.blue, r: 10, size: 12 }) +
        F.num(148, 62, 3, { c: C.blue, r: 10, size: 12 }) + F.num(272, 62, 4, { c: C.blue, r: 10, size: 12 });
      var cmd = ['LOAD X0', 'OR Y0', 'AND NOT X1', 'OUT Y0'];
      cmd.forEach(function (c, i) {
        var yy = 64 + i * 34;
        s += F.num(314, yy, i + 1, { c: C.blue, r: 11, size: 13 }) + t(332, yy, c, { b: 1 });
      });
      s += t(384, 198, '위에서부터 차례로', { a: 'm', size: 13, c: C.sub });
      s += line(296, 42, 296, 186, { c: C.edge, w: 1.4 });
      s += t(240, 216, 'NOT = b접점 · AND = 직렬 · OR = 병렬', { a: 'm', b: 1, size: 15, c: C.orange });
      return F.svg(480, 236, s);
    } },

  'm-relay': { stage: [7], cards: ['메모리 영역 — P M T C D 를 구분한다'],
    cap: 'M(보조 릴레이)은 밖으로 나가는 선이 없는 가상 릴레이 — 중간 상태를 기억해 두고 Y 를 움직인다',
    draw: function () {
      var G = C.green, s = bus(24, 40, 230) + bus(400, 40, 230);
      s += t(212, 22, 'PLC 안 (프로그램)', { a: 'm', size: 13, c: C.sub, b: 1 }) + t(446, 22, 'PLC 밖', { a: 'm', size: 13, c: C.sub, b: 1 });
      s += divider(416, 30, 236);
      var y = 70, yh = 122, y2 = 212;
      s += w(24, y, 50) + la(56, y, 'X0') + w(62, y, 120) + la(126, y, 'X1', { b: 1 }) + w(132, y, 331) + lc(340, y, 'M0000', { c: G }) + w(349, y, 400);
      s += w(38, y, 38, yh) + w(38, yh, 50) + la(56, yh, 'M0000', { c: G, below: 1 }) + w(62, yh, 86) + w(86, yh, 86, y) + dot(38, y, 3) + dot(86, y, 3);
      s += w(24, y2, 50) + la(56, y2, 'M0000', { c: G }) + w(62, y2, 331) + lc(340, y2, 'Y0') + w(349, y2, 400);
      s += t(446, 66, '선 없음', { a: 'm', size: 13, b: 1, c: G }) + t(446, 86, '✕', { a: 'm', size: 15, b: 1, c: G });
      s += arrow(404, y2, 428, y2, { c: C.orange, w: 1.8, head: 8 }) + lamp(446, y2, { on: 1, c: C.orange }) + t(446, y2 + 26, '램프', { a: 'm', size: 13 });
      s += t(212, 254, 'M 은 가상 릴레이 — 「지금 몇 단계인지」 같은 상태를 기억', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 272, s);
    } },

  'io-table': { stage: [6, 7], cards: ['입력과 출력 — 무엇이 어디에 붙나', '프로그램 만드는 순서 — 급하면 돌아간다'],
    cap: '입출력 할당표(I/O 리스트) — 어느 기기가 어느 번지인지 먼저 정한다 (번지는 예)',
    draw: function () {
      var rows = [['X0', '기동 버튼 (PB-ON)', 1], ['X1', '정지 버튼 (PB-OFF)', 1], ['X2', '리밋 스위치 (LS1)', 1], ['Y0', '전자접촉기 (MC)', 0], ['Y1', '표시등 (PL)', 0]];
      var x0 = 80, x1 = 170, x2 = 430, y0 = 30, h = 32, s = '';
      s += box(x0, y0, x1 - x0, h, { fill: C.grayM, c: C.ink, w: 1.4, r: 0, label: '번지', size: 15 }) +
        box(x1, y0, x2 - x1, h, { fill: C.grayM, c: C.ink, w: 1.4, r: 0, label: '연결 기기', size: 15 });
      rows.forEach(function (r, i) {
        var y = y0 + h * (i + 1), c = r[2] ? C.blue : C.orange;
        s += box(x0, y, x1 - x0, h, { fill: r[2] ? C.blueL : C.orangeL, c: C.ink, w: 1.4, r: 0 }) + t((x0 + x1) / 2, y + h / 2, r[0], { a: 'm', b: 1, c: c, halo: false }) +
          box(x1, y, x2 - x1, h, { fill: C.paper, c: C.ink, w: 1.4, r: 0 }) + t(x1 + 16, y + h / 2, r[1], { size: 15, halo: false });
      });
      s += F.poly([[70, 64], [60, 64], [60, 158], [70, 158]], { c: C.blue, w: 1.8 }) + t(46, 111, '입\n력', { a: 'm', b: 1, size: 14, c: C.blue });
      s += F.poly([[70, 164], [60, 164], [60, 222], [70, 222]], { c: C.orange, w: 1.8 }) + t(46, 193, '출\n력', { a: 'm', b: 1, size: 14, c: C.orange });
      s += t(240, 248, '래더를 그리기 전에 먼저 만든다', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 266, s);
    } },

  'xg-flow': { stage: [7], cards: ['프로그램 만드는 순서 — 급하면 돌아간다'],
    cap: 'XG5000 에서 PLC 로 — 접속 → 쓰기 → 런(RUN) → 모니터',
    draw: function () {
      var s = '', xs = [14, 132, 250, 368], a = ['접속', '쓰기', '런 (RUN)', '모니터'], b = ['PC ↔ PLC 연결', '프로그램 내려보냄', 'PLC 실행', '통전 확인'],
        fl = [C.grayL, C.blueL, C.greenL, C.orangeL], cl = [C.ink, C.blue, C.green, C.orange];
      for (var i = 0; i < 4; i++) {
        s += box(xs[i], 40, 98, 52, { fill: fl[i], c: cl[i] }) + F.num(xs[i] + 4, 40, i + 1, { c: cl[i] === C.ink ? C.sub : cl[i] }) +
          t(xs[i] + 49, 66, a[i], { a: 'm', b: 1, halo: false }) + t(xs[i] + 49, 110, b[i], { a: 'm', size: 13, c: C.sub });
        if (i < 3) s += arrow(xs[i] + 100, 66, xs[i] + 116, 66, { w: 2, head: 8 });
      }
      s += t(240, 148, '고쳤으면 다시 「쓰기」 — 화면만 고치고 잊는 실수가 가장 많다', { a: 'm', b: 1, size: 14, c: C.red });
      return F.svg(480, 170, s);
    } },

  'xg-keys': { stage: [7], cards: [],
    cap: 'XG5000 래더 단축키 — F3 a접점 · F4 b접점 · F9 코일 · F10 응용 명령',
    draw: function () {
      var s = '', xs = [66, 182, 298, 414], k = ['F3', 'F4', 'F9', 'F10'], n = ['a접점', 'b접점', '코일', '응용 명령'], y = 116;
      for (var i = 0; i < 4; i++) {
        s += box(xs[i] - 34, 28, 68, 46, { fill: C.grayL, c: C.ink, w: 1.8, r: 8 }) + box(xs[i] - 30, 30, 60, 36, { fill: C.paper, c: C.grayM, w: 1, r: 6 }) +
          t(xs[i], 48, k[i], { a: 'm', b: 1, size: 18, c: C.blue, halo: false });
      }
      s += w(xs[0] - 34, y, xs[0] - 6) + la(xs[0], y, '') + w(xs[0] + 6, y, xs[0] + 34);
      s += w(xs[1] - 34, y, xs[1] - 6) + la(xs[1], y, '', { b: 1 }) + w(xs[1] + 6, y, xs[1] + 34);
      s += w(xs[2] - 34, y, xs[2] - 9) + lc(xs[2], y, '', { c: C.ink }) + w(xs[2] + 9, y, xs[2] + 34);
      s += w(xs[3] - 44, y, xs[3] - 30) + lbox(xs[3] - 30, y, 60, 'TON') + w(xs[3] + 30, y, xs[3] + 44);
      for (var j = 0; j < 4; j++) s += t(xs[j], 156, n[j], { a: 'm', b: 1, ans: 1 });
      return F.svg(480, 178, s);
    } },

  'xg-ton': { stage: [7], cards: [],
    cap: '타이머 T 의 설정값 1 = 0.1초 — TON T0000 30 은 30 × 0.1초 = 3초',
    draw: function () {
      var y1 = 60, y2 = 116, s = bus(20, 32, 140) + bus(460, 32, 140);
      s += w(20, y1, 90) + la(96, y1, 'X0') + w(102, y1, 290) + lbox(290, y1, 136, 'TON T0000 30', { c: C.blue }) + w(426, y1, 460);
      s += w(20, y2, 90) + la(96, y2, 'T0000') + w(102, y2, 391) + lc(400, y2, 'Y0') + w(409, y2, 460);
      s += t(20, 182, 'X0', { b: 1 }) + wave([150], 192, 170, 110, 460);
      s += t(20, 228, 'Y0', { b: 1, c: C.blue }) + wave([240], 238, 216, 110, 460, { c: C.blue });
      s += divider(150, 160, 244) + divider(240, 160, 244);
      s += F.dim(150, 204, 240, 204, '3초', { c: C.blue, size: 14 });
      s += t(240, 264, '설정값 1 = 0.1초 → 30 × 0.1초 = 3초', { a: 'm', b: 1, size: 15, c: C.blue });
      return F.svg(480, 282, s);
    } },

  'double-coil': { stage: [7], cards: [],
    cap: '이중 코일 금지 — 같은 코일을 두 줄에 쓰면 스캔의 마지막 줄 결과만 남는다. 조건은 OR 로 묶는다',
    draw: function () {
      var s = t(120, 24, '✕ 이중 코일', { a: 'm', b: 1, size: 16, c: C.red }) + t(360, 24, '○ 하나로 합친다', { a: 'm', b: 1, size: 16, c: C.green }) + divider(240, 14, 180);
      var y1 = 72, y2 = 132;
      s += bus(20, 44, 156) + bus(220, 44, 156);
      s += w(20, y1, 50) + la(56, y1, 'X0') + w(62, y1, 171) + lc(180, y1, 'Y0', { c: C.red }) + w(189, y1, 220);
      s += w(20, y2, 50) + la(56, y2, 'X1') + w(62, y2, 171) + lc(180, y2, 'Y0', { c: C.red }) + w(189, y2, 220);
      s += bus(260, 44, 156) + bus(460, 44, 156);
      s += w(260, y1, 290) + la(296, y1, 'X0') + w(302, y1, 411) + lc(420, y1, 'Y0', { c: C.green }) + w(429, y1, 460);
      s += w(276, y1, 276, y2) + w(276, y2, 290) + la(296, y2, 'X1', { below: 1 }) + w(302, y2, 332) + w(332, y2, 332, y1) + dot(276, y1, 3) + dot(332, y1, 3);
      s += t(120, 196, '아래 줄 결과로 덮어쓴다', { a: 'm', b: 1, size: 14, c: C.red }) + t(360, 196, 'OR 로 묶어 코일은 한 번', { a: 'm', b: 1, size: 14, c: C.green });
      s += t(240, 228, '스캔은 위 → 아래 — 뒤에 쓴 줄이 앞의 결과를 지운다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 246, s);
    } },

  /* ─────────── 8 · 응용 회로 ─────────── */
  'y-delta': { stage: [8], cards: ['실기 단골 회로 세 가지'],
    cap: 'Y-Δ 기동 — Y결선으로 약하게 기동(기동 전류 약 1/3)하고, 타이머로 Δ결선 운전으로 바꾼다',
    draw: function () {
      var s = t(110, 26, '① Y결선으로 기동', { a: 'm', b: 1, size: 16, c: C.blue }) + t(370, 26, '② Δ결선으로 운전', { a: 'm', b: 1, size: 16, c: C.green });
      /* Y */
      [0, 120, 240].forEach(function (r) {
        s += F.g(line(0, 0, 0, -62, { w: 2.2 }) + box(-7, -48, 14, 28, { fill: C.blueL, c: C.blue, w: 1.8, r: 2 }) + dot(0, -62, 3.4), { x: 110, y: 110, r: r });
      });
      s += dot(110, 110, 3.6);
      /* Δ */
      var P = [[370, 50], [428, 150], [312, 150]];
      for (var i = 0; i < 3; i++) {
        var a = P[i], b = P[(i + 1) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
        s += line(a[0], a[1], b[0], b[1], { w: 2.2 }) + F.g(box(-14, -7, 28, 14, { fill: C.greenL, c: C.green, w: 1.8, r: 2 }), { x: mx, y: my, r: Math.round(ang) });
      }
      P.forEach(function (p) { s += dot(p[0], p[1], 3.4); });
      s += arrow(186, 104, 290, 104, { w: 2.4, head: 11 }) + t(238, 86, 't초 뒤', { a: 'm', b: 1, size: 15 }) + t(238, 124, '타이머로 전환', { a: 'm', size: 13, c: C.sub });
      s += t(110, 196, 'MC-Y ON', { a: 'm', b: 1 }) + t(110, 220, '기동 전류 약 1/3', { a: 'm', b: 1, size: 14, c: C.blue });
      s += t(370, 196, 'MC-Δ ON', { a: 'm', b: 1 }) + t(370, 220, '정상 운전', { a: 'm', b: 1, size: 14, c: C.green });
      s += t(240, 254, 'MC-Y 와 MC-Δ 는 인터록 — 동시에 켜지면 단락', { a: 'm', b: 1, size: 14, c: C.red });
      return F.svg(480, 272, s);
    } },

  displacement: { stage: [8], cards: ['변위단계선도 — 동작 순서를 그림으로'],
    cap: '변위단계선도 — 가로는 단계, 세로는 실린더 위치. A+ B+ A- B- 순서 (각 단계는 리밋스위치 신호로 넘어간다)',
    draw: function () {
      var xs = [120, 200, 280, 360, 440], s = '';
      xs.forEach(function (x, i) { s += divider(x, 40, 196) + t(x, 212, String(i + 1), { a: 'm', b: 1, size: 15, c: C.sub }); });
      s += t(280, 236, '단계 (스텝)', { a: 'm', size: 13, c: C.sub });
      s += t(24, 76, 'A', { a: 'm', b: 1, size: 20, c: C.blue }) + t(56, 56, '전진', { size: 13, c: C.sub }) + t(56, 96, '후진', { size: 13, c: C.sub });
      s += t(24, 156, 'B', { a: 'm', b: 1, size: 20, c: C.green }) + t(56, 136, '전진', { size: 13, c: C.sub }) + t(56, 176, '후진', { size: 13, c: C.sub });
      s += line(40, 118, 464, 118, { c: C.edge, w: 1.4 });
      s += F.poly([[120, 96], [200, 56], [280, 56], [360, 96], [440, 96]], { c: C.blue, w: 3 });
      s += F.poly([[120, 176], [200, 176], [280, 136], [360, 136], [440, 176]], { c: C.green, w: 3 });
      s += t(152, 66, 'A+', { a: 'm', b: 1, size: 15, c: C.blue }) + t(332, 66, 'A-', { a: 'm', b: 1, size: 15, c: C.blue });
      s += t(232, 146, 'B+', { a: 'm', b: 1, size: 15, c: C.green }) + t(412, 146, 'B-', { a: 'm', b: 1, size: 15, c: C.green });
      return F.svg(480, 250, s);
    } },

  trouble: { stage: [8], cards: ['안 움직일 때 — 순서대로 짚는다'],
    cap: '안 움직일 때 — 신호가 흐르는 순서대로 ①~⑤ 를 짚으면 고장 범위가 좁혀진다',
    draw: function () {
      var s = '';
      function node(x, y, n, a, b, fill, c) {
        return box(x, y, 124, 50, { fill: fill, c: c }) + (n ? F.num(x + 4, y, n, { c: c }) : '') +
          t(x + 62, y + 18, a, { a: 'm', b: 1, size: 15, halo: false }) + t(x + 62, y + 37, b, { a: 'm', size: 13, c: C.sub, halo: false });
      }
      s += node(16, 44, 1, '전원', '차단기 · 비상정지', C.grayL, C.ink);
      s += node(178, 44, 0, '버튼 · 센서', '누른다', C.paper, C.sub);
      s += node(340, 44, 2, '입력 램프', 'PLC 에 신호 왔나', C.blueL, C.blue);
      s += node(16, 136, 3, '프로그램', '모니터링으로 확인', C.blueL, C.blue);
      s += node(178, 136, 4, '출력 램프', 'PLC 가 내보냈나', C.blueL, C.blue);
      s += node(340, 136, 5, '부하', 'MC · 솔레노이드', C.grayL, C.ink);
      s += arrow(141, 69, 176, 69, { w: 2, head: 9 }) + arrow(303, 69, 338, 69, { w: 2, head: 9 });
      s += F.route([[402, 95], [402, 116], [78, 116], [78, 134]], { w: 2, head: 9 });
      s += arrow(141, 161, 176, 161, { w: 2, head: 9 }) + arrow(303, 161, 338, 161, { w: 2, head: 9 });
      s += t(240, 216, '입력 램프가 안 켜지면 → 배선 · 스위치 문제', { a: 'm', b: 1, size: 14, c: C.red });
      s += t(240, 240, '출력 램프는 켜지는데 안 움직이면 → PLC 밖(부하) 문제', { a: 'm', b: 1, size: 14, c: C.red });
      return F.svg(480, 258, s);
    } },

  loto: { stage: [8], cards: ['전기·공압 안전 — 손대기 전에'],
    cap: '손대기 전에 — 전원을 끄고 잠그고 표지(LOTO) · 검전기로 확인 · 공압 잔압 빼기',
    draw: function () {
      var s = divider(160, 20, 220) + divider(320, 20, 220);
      /* ① 차단기 + 자물쇠 + 표지 */
      s += box(38, 46, 62, 96, { fill: C.grayL, c: C.ink, w: 1.8, r: 6 }) + box(58, 62, 22, 60, { fill: C.paper, c: C.ink, w: 1.4, r: 4 }) +
        box(61, 96, 16, 24, { fill: C.ink, c: C.ink, w: 1, r: 3 }) + t(69, 134, 'OFF', { a: 'm', size: 13, b: 1, halo: false });
      s += F.path('M102,96 v-10 a9,9 0 0 1 18,0 v10', { c: C.red, w: 2.6 }) + box(97, 96, 28, 22, { fill: C.red, c: C.red, w: 1, r: 3 });
      s += line(111, 118, 118, 132, { w: 1.2 }) + box(100, 132, 50, 44, { fill: C.redL, c: C.red, w: 1.6, r: 3 }) +
        t(125, 146, '조작', { a: 'm', size: 13, b: 1, c: C.red, halo: false }) + t(125, 164, '금지', { a: 'm', size: 13, b: 1, c: C.red, halo: false });
      s += t(80, 204, 'LOTO', { a: 'm', b: 1, size: 16, c: C.red }) + t(80, 228, '끄고·잠그고·표지', { a: 'm', size: 13 });
      /* ② 검전기 */
      s += box(186, 108, 108, 44, { fill: C.grayL, c: C.ink, w: 1.8, r: 4 });
      [206, 240, 274].forEach(function (x) { s += F.circle(x, 130, 9, { fill: C.paper, w: 1.6 }) + line(x - 5, 130, x + 5, 130, { w: 1.4 }); });
      s += line(282, 44, 244, 120, { c: C.blue, w: 7 }) + line(244, 120, 240, 128, { c: C.ink, w: 2.4 }) + F.circle(276, 56, 6, { fill: C.yellowL, c: C.blue, w: 1.6 });
      s += t(240, 204, '검전', { a: 'm', b: 1, size: 16, c: C.blue }) + t(240, 228, '정말 꺼졌나 확인', { a: 'm', size: 13 });
      /* ③ 잔압 */
      s += line(332, 130, 468, 130, { c: C.grayM, w: 10 }) + F.poly([[380, 118], [410, 142], [410, 118], [380, 142]], { close: 1, fill: C.paper, w: 1.8 });
      s += line(440, 124, 440, 106, { w: 2 }) + arrow(440, 100, 440, 62, { c: C.orange, w: 2, head: 9 }) + arrow(426, 100, 414, 66, { c: C.orange, w: 2, head: 9 }) +
        arrow(454, 100, 466, 66, { c: C.orange, w: 2, head: 9 });
      s += t(400, 204, '잔압 빼기', { a: 'm', b: 1, size: 16, c: C.orange }) + t(400, 228, '배관 풀기 전에', { a: 'm', size: 13 });
      return F.svg(480, 244, s);
    } },

  flicker: { stage: [8], cards: [],
    cap: '플리커 — 타이머 두 개가 서로 끊고 켜며 1초 꺼짐 · 1초 켜짐을 되풀이한다 (T 설정 10 = 1초)',
    draw: function () {
      var s = bus(20, 28, 178) + bus(460, 28, 178), y1 = 54, y2 = 108, y3 = 162;
      s += w(20, y1, 64) + la(70, y1, 'X0') + w(76, y1, 144) + la(150, y1, 'T0002', { b: 1 }) + w(156, y1, 300) + lbox(300, y1, 130, 'TON T0001 10') + w(430, y1, 460);
      s += w(20, y2, 64) + la(70, y2, 'T0001') + w(76, y2, 300) + lbox(300, y2, 130, 'TON T0002 10') + w(430, y2, 460);
      s += w(20, y3, 64) + la(70, y3, 'T0001') + w(76, y3, 391) + lc(400, y3, 'Y0') + w(409, y3, 460);
      s += t(20, 214, 'X0', { b: 1 }) + wave([130], 224, 204, 100, 462);
      s += t(20, 258, 'Y0', { b: 1, c: C.orange }) + wave([190, 250, 310, 370, 430], 268, 248, 100, 462, { c: C.orange });
      s += F.dim(130, 284, 190, 284, '1초', { side: -1, size: 13 }) + F.dim(190, 284, 250, 284, '1초', { side: -1, size: 13 });
      s += t(372, 292, '꺼짐 · 켜짐 반복', { a: 'm', b: 1, size: 14, c: C.orange });
      return F.svg(480, 310, s);
    } },

  conveyor: { stage: [8], cards: [],
    cap: '컨베이어 순차 운전 — 기동은 받는 쪽(C)부터, 정지는 넣는 쪽(A)부터 (타이머로 시간차)',
    draw: function () {
      var s = '', bx = [40, 185, 330], nm = ['A', 'B', 'C'];
      bx.forEach(function (x, i) {
        s += box(x, 34, 110, 22, { fill: C.grayL, c: C.ink, w: 1.8, r: 11 }) + F.circle(x + 11, 45, 6, { fill: C.paper, w: 1.4 }) + F.circle(x + 99, 45, 6, { fill: C.paper, w: 1.4 }) +
          t(x + 55, 45, nm[i], { a: 'm', b: 1, halo: false }) + box(x + 34, 20, 14, 14, { fill: C.orangeL, c: C.orange, w: 1.2, r: 2 });
        if (i < 2) s += arrow(x + 114, 45, x + 142, 45, { w: 2, head: 8 });
      });
      s += t(40, 74, '넣는 쪽', { size: 13, c: C.sub }) + t(440, 74, '받는 쪽', { a: 'e', size: 13, c: C.sub });
      var rows = [['A', 210, 340, 128], ['B', 170, 380, 160], ['C', 130, 420, 192]];
      rows.forEach(function (r) {
        s += t(96, r[3], r[0], { a: 'm', b: 1 }) + line(110, r[3], 460, r[3], { c: C.edge, w: 1.2 }) +
          box(r[1], r[3] - 9, r[2] - r[1], 18, { fill: C.blueL, c: C.blue, w: 1.6, r: 3 });
      });
      s += t(170, 104, '기동: C → B → A', { a: 'm', b: 1, size: 14, c: C.green }) + t(380, 104, '정지: A → B → C', { a: 'm', b: 1, size: 14, c: C.red });
      s += t(240, 228, '벨트 위에 제품이 남거나 쌓이지 않게', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 246, s);
    } },

  shuttle: { stage: [8], cards: [],
    cap: '자동 왕복 운전 — 끝의 리밋스위치에 닿으면 정회전·역회전이 바뀐다 (정역 회로 + 리밋스위치)',
    draw: function () {
      var s = line(30, 124, 450, 124, { w: 2.4 });
      for (var i = 36; i < 450; i += 16) s += line(i, 126, i - 8, 136, { c: C.sub, w: 1 });
      s += box(200, 88, 72, 30, { fill: C.blueL, c: C.blue, w: 2, r: 4, label: '대차', size: 15 }) + F.circle(216, 120, 6, { fill: C.paper, w: 1.6 }) + F.circle(256, 120, 6, { fill: C.paper, w: 1.6 });
      s += box(34, 92, 16, 28, { fill: C.grayL, c: C.ink, w: 1.6, r: 2 }) + line(50, 100, 62, 92, { w: 1.6 }) + F.circle(65, 90, 4, { fill: C.paper, w: 1.6 });
      s += box(430, 92, 16, 28, { fill: C.grayL, c: C.ink, w: 1.6, r: 2 }) + line(430, 100, 418, 92, { w: 1.6 }) + F.circle(415, 90, 4, { fill: C.paper, w: 1.6 });
      s += t(42, 152, 'LS1', { a: 'm', b: 1 }) + t(438, 152, 'LS2', { a: 'm', b: 1 });
      s += arrow(284, 72, 364, 72, { c: C.blue, w: 2.4, head: 10 }) + t(324, 54, '정회전', { a: 'm', b: 1, size: 14, c: C.blue });
      s += arrow(188, 72, 108, 72, { c: C.green, w: 2.4, head: 10 }) + t(148, 54, '역회전', { a: 'm', b: 1, size: 14, c: C.green });
      s += t(20, 180, '닿으면 → 다시 정회전', { size: 13, b: 1, c: C.blue }) + t(460, 180, '닿으면 → 역회전으로', { a: 'e', size: 13, b: 1, c: C.green });
      return F.svg(480, 200, s);
    } },

  'first-in': { stage: [8], cards: [],
    cap: '선입력 우선 — 먼저 켜진 쪽의 b접점이 상대 줄을 끊어, 나중에 눌러도 켜지지 않는다 (퀴즈 버저)',
    draw: function () {
      var G = C.green, R = C.red, y1 = 66, h1 = 110, y2 = 196, h2 = 240, s = bus(24, 34, 262) + bus(456, 34, 262);
      s += w(24, y1, 70, G) + la(76, y1, 'PB-A') + w(82, y1, 120) + w(46, y1, 46, h1, G) + w(46, h1, 70, G) + la(76, h1, 'L-A', { c: G, below: 1 }) +
        w(82, h1, 120, G) + w(120, h1, 120, y1, G) + dot(46, y1, 3, G) + dot(120, y1, 3, G) +
        w(120, y1, 190, G) + la(196, y1, 'L-B', { b: 1, c: G }) + w(202, y1, 371, G) + lc(380, y1, 'L-A', { c: G }) + w(389, y1, 456, G);
      s += w(24, y2, 70) + la(76, y2, 'PB-B') + w(82, y2, 120) + w(46, y2, 46, h2) + w(46, h2, 70) + la(76, h2, 'L-B', { below: 1 }) +
        w(82, h2, 120) + w(120, h2, 120, y2) + dot(46, y2, 3) + dot(120, y2, 3) +
        w(120, y2, 190) + la(196, y2, 'L-A', { b: 1, c: R }) + w(202, y2, 371) + lc(380, y2, 'L-B', { c: C.ink }) + w(389, y2, 456);
      s += t(420, y1 + 24, '먼저 켜짐', { a: 'm', size: 13, b: 1, c: G }) + t(420, y2 + 24, '못 켜짐', { a: 'm', size: 13, b: 1, c: R });
      s += t(300, 154, 'L-A 가 켜져 이 b접점이 열린다 ↓', { a: 'm', size: 13, b: 1, c: R });
      return F.svg(480, 282, s);
    } },

  toggle: { stage: [8], cards: [],
    cap: '교번(플립플롭) — 버튼을 누를 때마다 출력이 켜짐 ↔ 꺼짐으로 바뀐다 (PLC 는 양변환 접점 ┤P├ + M 으로 만든다)',
    draw: function () {
      var s = t(20, 60, '버튼', { b: 1 }) + wave([120, 140, 210, 230, 300, 320, 390, 410], 70, 48, 90, 462);
      s += t(20, 128, '출력', { b: 1, c: C.blue }) + wave([120, 210, 300, 390], 138, 114, 90, 462, { c: C.blue });
      [120, 210, 300, 390].forEach(function (x) { s += divider(x, 40, 146); });
      ['켜짐', '꺼짐', '켜짐', '꺼짐'].forEach(function (k, i) { s += t(165 + i * 90, 160, k, { a: 'm', size: 13, b: 1, c: i % 2 ? C.sub : C.blue }); });
      s += t(240, 192, '한 번 누르면 켜지고 · 또 누르면 꺼진다', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 210, s);
    } },

  /* ─────────── 9 · 응용 명령 · 데이터 (2026-12-04 상자 G) ───────────
     XGB 트레이너 교재(PLC_Trainer_IEC type) 목차에서 1~8단계에 없던 것만 다시 그렸다.
     교재 그림을 옮기지 않고 이 도구의 X·Y 표기로 새로 그렸다. */
  'tof-ladder': { stage: [9], cards: ['OFF 타이머 — 손을 떼도 잠시 더'],
    cap: 'TOFF — 켤 때는 바로 켜지고, 끈 뒤 설정 시간(20 × 0.1초 = 2초)이 지나서 꺼진다',
    draw: function () {
      var G = C.green, y1 = 58, y2 = 116, s = bus(24, 28, 140) + bus(456, 28, 140);
      s += w(24, y1, 90) + la(96, y1, 'X0') + w(102, y1, 250) + lbox(250, y1, 150, 'TOFF T0000 20', { c: G }) + w(400, y1, 456);
      s += w(24, y2, 90) + la(96, y2, 'T0000', { c: G }) + w(102, y2, 371) + lc(380, y2, 'Y0') + w(389, y2, 456);
      s += divider(150, 160, 262) + divider(300, 160, 262);
      s += t(150, 168, '켬', { a: 'm', size: 13, c: C.sub }) + t(300, 168, '끔', { a: 'm', size: 13, c: C.sub });
      s += t(20, 196, 'X0', { b: 1 }) + wave([150, 300], 206, 184, 70, 462);
      s += t(20, 244, 'Y0', { b: 1, c: C.blue }) + wave([150, 370], 254, 232, 70, 462, { c: C.blue });
      s += F.dim(300, 266, 370, 266, '2초', { c: G, side: -1 });
      s += t(240, 300, '켜질 때는 바로 · 꺼질 때는 2초 늦게', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 318, s);
    } },

  'ctu-reset': { stage: [9], cards: ['카운터 응용 — 세고, 지우고, 다시 센다'],
    cap: 'X0 를 5번 누르면 C0000 이 켜져 램프가 켜지고, X1 로 리셋하면 0 부터 다시 센다',
    draw: function () {
      var R = C.red, y1 = 56, y2 = 116, y3 = 176, s = bus(24, 26, 200) + bus(456, 26, 200);
      s += w(24, y1, 90) + la(96, y1, 'X0') + w(102, y1, 270) + lbox(270, y1, 130, 'CTU C0000 5', { c: C.blue }) + w(400, y1, 456);
      s += w(24, y2, 90) + la(96, y2, 'X1', { c: R }) + w(102, y2, 270) + lbox(270, y2, 130, 'RST C0000', { c: R }) + w(400, y2, 456);
      s += w(24, y3, 90) + la(96, y3, 'C0000', { c: C.blue }) + w(102, y3, 371) + lc(380, y3, 'Y0') + w(389, y3, 456);
      s += t(150, y1, '센다', { a: 'm', size: 13, c: C.sub }) + t(150, y2, '지운다', { a: 'm', size: 13, c: R }) + t(150, y3, '5 이상이면 켜짐', { a: 'm', size: 13, c: C.blue });
      s += t(240, 226, '리셋하지 않으면 C0000 은 계속 켜져 있다', { a: 'm', b: 1, size: 15 });
      s += t(240, 250, '시간은 T(타이머) · 횟수는 C(카운터)', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 268, s);
    } },

  'add-sub': { stage: [9], cards: ['숫자 계산 — ADD · SUB · INC · DEC'],
    cap: '숫자는 D 에 담는다 — 펄스 접점(┤P├)으로 걸면 누를 때마다 딱 한 번 계산한다',
    draw: function () {
      var B = C.blue, y1 = 54, s = bus(24, 26, 84) + bus(456, 26, 84);
      s += w(24, y1, 90) + la(96, y1, 'X0') + t(96, y1 + 0.5, 'P', { a: 'm', size: 13, b: 1, c: C.orange, halo: false }) +
        w(102, y1, 230) + lbox(230, y1, 170, 'ADD D0 1 D0', { c: B }) + w(400, y1, 456);
      s += t(150, y1 + 26, '양변환 펄스 — 누르는 순간 한 스캔만', { a: 'm', size: 12, c: C.orange });
      [0, 1, 2, 3].forEach(function (v, i) {
        var x = 46 + i * 108;
        s += box(x, 104, 72, 40, { fill: C.blueL, c: B, label: 'D0 = ' + v, size: 15 });
        if (i < 3) s += arrow(x + 74, 124, x + 106, 124, { c: B, w: 2, head: 8 }) + t(x + 90, 110, '누름', { a: 'm', size: 11, c: C.sub });
      });
      var cmd = [['ADD', 'IN1 + IN2'], ['SUB', 'IN1 − IN2'], ['INC', '+ 1'], ['DEC', '− 1']];
      cmd.forEach(function (k, i) {
        var x = 24 + i * 110;
        s += box(x, 170, 100, 58, { fill: i < 2 ? C.greenL : C.purpleL, c: i < 2 ? C.green : C.purple });
        s += t(x + 50, 188, k[0], { a: 'm', b: 1, size: 16, halo: false }) + t(x + 50, 212, k[1], { a: 'm', size: 14, halo: false });
      });
      s += t(240, 252, '결과는 OUT(맨 뒤 칸)에 들어간다 — INC·DEC 는 ADD·SUB 의 줄임', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 270, s);
    } },

  'mov-cmp': { stage: [9], cards: ['MOV 와 비교 — 숫자를 옮기고 견준다'],
    cap: 'ADD(1씩 더하기) + 비교(5 이상?) + MOV(0 넣기) 를 합치면 카운터와 같은 일을 한다',
    draw: function () {
      var R = C.red, P = C.purple, y1 = 52, y2 = 110, y3 = 168, s = bus(24, 24, 194) + bus(456, 24, 194);
      s += w(24, y1, 90) + la(96, y1, 'X0') + t(96, y1 + 0.5, 'P', { a: 'm', size: 13, b: 1, c: C.orange, halo: false }) +
        w(102, y1, 250) + lbox(250, y1, 150, 'ADD D0 1 D0', { c: C.blue }) + w(400, y1, 456);
      s += w(24, y2, 70) + lbox(70, y2, 120, '>= D0 5', { c: P, fill: C.purpleL }) + w(190, y2, 371) + lc(380, y2, 'Y0') + w(389, y2, 456);
      s += w(24, y3, 90) + la(96, y3, 'X1', { c: R }) + w(102, y3, 250) + lbox(250, y3, 150, 'MOV 0 D0', { c: R }) + w(400, y3, 456);
      s += F.num(440, y1 - 22, 1, { c: C.blue, r: 10, size: 12 }) + F.num(440, y2 - 22, 2, { c: P, r: 10, size: 12 }) + F.num(440, y3 - 22, 3, { c: R, r: 10, size: 12 });
      s += t(240, 216, '① 누를 때마다 1 더하기  ② D0 가 5 이상이면 램프  ③ 0 을 넣어 지우기', { a: 'm', size: 13 });
      s += t(240, 242, 'MOV IN OUT — IN 의 값을 OUT 에 복사 (OUT 의 옛 값은 사라진다)', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 262, s);
    } },

  'io-count': { stage: [9], cards: ['I/O 점수 세기 — PLC 고르기의 첫걸음'],
    cap: '신호를 주는 것은 입력, PLC 가 움직이게 하는 것은 출력 — 양솔 밸브는 코일이 둘이라 출력 2점',
    draw: function () {
      var B = C.blue, G = C.green, s = '';
      var ins = ['시작 버튼', '정지 버튼', '근접 센서', '리밋 스위치 LS1', '리밋 스위치 LS2'];
      var outs = ['운전 램프', '부저', 'SOL A+ (전진)', 'SOL A− (후진)', 'MC (모터)'];
      s += t(85, 30, '입력 (X)', { a: 'm', b: 1, c: B }) + t(395, 30, '출력 (Y)', { a: 'm', b: 1, c: G });
      s += box(196, 52, 88, 170, { fill: C.grayL, c: C.ink, label: 'PLC', size: 18 });
      ins.forEach(function (k, i) {
        var y = 62 + i * 34;
        s += box(16, y - 13, 138, 26, { fill: C.blueL, c: B, r: 5 }) + t(85, y, k, { a: 'm', size: 13, halo: false }) + arrow(156, y, 194, y, { c: B, w: 1.8, head: 7 });
      });
      outs.forEach(function (k, i) {
        var y = 62 + i * 34;
        s += arrow(286, y, 324, y, { c: G, w: 1.8, head: 7 }) + box(326, y - 13, 138, 26, { fill: C.greenL, c: G, r: 5 }) + t(395, y, k, { a: 'm', size: 13, halo: false });
      });
      s += F.path('M468,117 q6,0 6,8 v18 q0,8 -6,8', { c: G, w: 1.6 });
      s += t(85, 244, '입력 5점', { a: 'm', b: 1, size: 16, c: B }) + t(395, 244, '출력 5점', { a: 'm', b: 1, size: 16, c: G });
      s += t(240, 272, '센 수 + 여유 → 8 · 16 · 32점 모듈에서 고른다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 290, s);
    } },

  'scan-refresh': { stage: [9], cards: ['스캔 한 바퀴를 자세히 — 입력·출력 리프레시'],
    cap: '연산 중에는 입력 사진(입력 이미지)만 보고, 결과는 출력 이미지에 모았다가 끝에서 한꺼번에 내보낸다',
    draw: function () {
      var s = '', xs = [16, 134, 252, 370], lab = ['입력\n리프레시', '프로그램\n연산', '출력\n리프레시', '자기\n진단'];
      var fill = [C.blueL, C.yellowL, C.greenL, C.grayL], col = [C.blue, C.ink, C.green, C.sub];
      xs.forEach(function (x, i) {
        s += box(x, 64, 94, 60, { fill: fill[i], c: col[i] }) + t(x + 47, 94, lab[i], { a: 'm', b: 1, size: 14, halo: false }) + F.num(x + 8, 64, i + 1, { r: 10, size: 12, c: col[i] === C.sub ? C.ink : col[i] });
        if (i < 3) s += arrow(x + 96, 94, x + 132, 94, { w: 2, head: 9 });
      });
      s += F.route([[417, 126], [417, 150], [63, 150], [63, 127]], { w: 2, head: 9, c: C.sub });
      s += t(240, 164, '한 바퀴 = 1 스캔 — 쉬지 않고 되풀이', { a: 'm', size: 13, b: 1, c: C.sub });
      s += t(16, 40, '입력 단자 → 입력 이미지', { size: 12, c: C.blue }) + t(464, 40, '출력 이미지 → 출력 단자', { a: 'e', size: 12, c: C.green });
      s += box(16, 190, 448, 64, { fill: C.paper, c: C.grayM });
      s += t(30, 210, '같은 코일을 두 줄에 쓰면? 출력 이미지에 위 줄 값을 아래 줄이 덮어쓴다', { size: 13 });
      s += t(30, 236, '→ 마지막 줄 결과만 나간다 (이중 코일 금지)', { size: 13, b: 1, c: C.red });
      return F.svg(480, 272, s);
    } },

  iec5: { stage: [9], cards: ['IEC 다섯 언어 — LD · FBD · ST · SFC · IL'],
    cap: '같은 일 「X0 그리고 X1 이면 Y0」 를 IEC 다섯 언어로 — 그림 언어(LD·FBD) · 글 언어(IL·ST) · 순서 흐름(SFC)',
    draw: function () {
      var B = C.blue, G = C.green, P = C.purple, s = '';
      function panel(x, y, ww, hh, title, c) { return box(x, y, ww, hh, { fill: C.paper, c: c }) + t(x + 10, y + 16, title, { b: 1, size: 14, c: c }); }
      s += panel(16, 14, 220, 118, 'LD — 래더', B);
      s += bus(34, 44, 124) + bus(218, 44, 124);
      s += w(34, 96, 64) + la(70, 96, 'X0', { size: 12 }) + w(76, 96, 110) + la(116, 96, 'X1', { size: 12 }) + w(122, 96, 172) + lc(181, 96, 'Y0', { size: 12 }) + w(190, 96, 218);
      s += panel(244, 14, 220, 118, 'FBD — 기능 블록', B);
      s += box(322, 50, 62, 64, { fill: C.blueL, c: B, label: 'AND', size: 15 });
      s += w(278, 68, 322) + w(278, 98, 322) + w(384, 82, 428);
      s += t(272, 68, 'X0', { a: 'e', size: 13, b: 1 }) + t(272, 98, 'X1', { a: 'e', size: 13, b: 1 }) + t(434, 82, 'Y0', { size: 13, b: 1, c: B });
      s += panel(16, 142, 220, 100, 'IL — 명령어 나열', G);
      ['LD    X0', 'AND   X1', 'ST    Y0'].forEach(function (k, i) { s += t(36, 178 + i * 21, k, { size: 14, b: 1 }); });
      s += t(222, 220, 'ST = 저장', { a: 'e', size: 11, c: C.sub });
      s += panel(244, 142, 220, 100, 'ST — 구조화 텍스트', G);
      s += t(262, 186, 'Y0 := X0 AND X1;', { size: 15, b: 1 });
      s += t(262, 216, 'IF 문 · 계산식에 강하다', { size: 12, c: C.sub });
      s += panel(16, 252, 448, 82, 'SFC — 순서 흐름', P);
      s += box(100, 274, 104, 46, { fill: C.purpleL, c: P }) + t(152, 297, '스텝 0\n대기', { a: 'm', size: 13, b: 1, halo: false });
      s += arrow(206, 297, 312, 297, { c: P, w: 2, head: 9 }) + line(258, 283, 258, 311, { c: P, w: 3.4 });
      s += t(258, 270, 'X0 AND X1', { a: 'm', size: 12, b: 1, c: P });
      s += box(314, 274, 110, 46, { fill: C.greenL, c: G }) + t(369, 297, '스텝 1\nY0 켜기', { a: 'm', size: 13, b: 1, halo: false });
      return F.svg(480, 348, s);
    } }

  };
})();
