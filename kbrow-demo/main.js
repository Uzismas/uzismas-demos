(function(){
  var $ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function(){
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
    });
    $('.drawer a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('menu-open'); }); });
  }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15});
  $('.reveal').forEach(function(el){ io.observe(el); });

  // demo expiry countdown (fixed deadline, 5 days after this version was made)
  var DEADLINE = new Date('2026-12-20T02:30:00Z').getTime();
  var bar = document.querySelector('.demo-bar'), cd = document.querySelector('[data-countdown]'), ex = document.querySelector('[data-expiry]');
  var pad = function(n){ return (n < 10 ? '0' : '') + n; };
  function tickExpiry(){
    var left = DEADLINE - Date.now();
    if (left <= 0) {
      bar.classList.add('expired');
      ex.innerHTML = 'เว็บไซต์นี้หมดอายุแล้ว · <a class="demo-contact" href="https://uzismas-portfolio.vercel.app/#contact">โปรดติดต่อผู้ดูแล</a>';
      var pt = document.querySelector('[data-pop-time]');
      if (pt) pt.textContent = 'เว็บไซต์นี้หมดอายุแล้ว';
      lockSite();
      return;
    }
    var s = Math.floor(left / 1000);
    var popTime = document.querySelector('[data-pop-time]');
    if (popTime) popTime.textContent = 'เหลือเวลาอีก ' + Math.floor(s / 86400) + ' วัน ' + Math.floor(s % 86400 / 3600) + ' ชั่วโมง ' + Math.floor(s % 3600 / 60) + ' นาที ' + (s % 60) + ' วินาที ก่อนเว็บไซต์จะปิด';
    cd.textContent = Math.floor(s / 86400) + ' วัน ' + pad(Math.floor(s % 86400 / 3600)) + ' ชม. ' + pad(Math.floor(s % 3600 / 60)) + ' น. ' + pad(s % 60) + ' วิ';
    setTimeout(tickExpiry, 1000);
  }
  if (bar && cd) {
    tickExpiry();
    var setBarH = function(){ document.documentElement.style.setProperty('--bar-h', bar.offsetHeight + 'px'); };
    setBarH(); addEventListener('resize', setBarH);
  }

  // credit watermark: thin white "uzismas" lines drifting diagonally across the screen
  var mark = document.createElement('div');
  mark.className = 'mark'; mark.setAttribute('aria-hidden', 'true');
  var inner = document.createElement('div'); inner.className = 'mark-inner';
  var word = '<span>uzismas</span>', half = new Array(41).join(word);
  for (var r = 0; r < 26; r++) {
    var row = document.createElement('div');
    row.className = 'mark-row';
    row.style.marginLeft = (r % 3) * -70 + 'px';
    row.innerHTML = half + half;               // two identical halves so the -50% loop is seamless
    inner.appendChild(row);
  }
  mark.appendChild(inner); document.body.appendChild(mark);
  // demo reminder popup: reappears every 30 seconds until closed (timer survives page changes in the same tab)
  var pop = document.createElement('div');
  pop.className = 'demo-pop'; pop.hidden = true;
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'demo-pop-title');
  pop.innerHTML = '<div class="demo-pop-box"><h2 id="demo-pop-title">เว็บไซต์ตัวอย่าง (Demo)</h2>' +
    '<p>นี่เป็นเพียงเว็บไซต์ตัวอย่างเท่านั้น หากสนใจใช้งานจริง โปรดติดต่อผู้ดูแลหรือผู้จัดทำระบบ</p>' +
    '<p class="demo-pop-time" data-pop-time></p>' +
    '<div class="demo-pop-btns"><a class="btn btn-dark" href="https://uzismas-portfolio.vercel.app/#contact">ติดต่อผู้จัดทำเว็บไซต์</a>' +
    '<button class="btn btn-outline" type="button">ปิด</button></div></div>';
  document.body.appendChild(pop);
  var popBtn = pop.querySelector('button'), POP_MS = 30000, popTimer;
  function popSchedule(){
    var due = parseInt(sessionStorage.getItem('kbrowPopDue'), 10);
    if (!due) { due = Date.now() + POP_MS; sessionStorage.setItem('kbrowPopDue', due); }
    clearTimeout(popTimer);
    popTimer = setTimeout(popShow, Math.max(due - Date.now(), 0));
  }
  function popShow(){ if (document.querySelector(".demo-lock")) return; pop.hidden = false; popBtn.focus(); }
  function popClose(){
    pop.hidden = true;
    sessionStorage.setItem('kbrowPopDue', Date.now() + POP_MS);
    popSchedule();
  }
  popBtn.addEventListener('click', popClose);
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && !pop.hidden) popClose(); });
  popSchedule();

  // expired: lock the whole site behind a screen that cannot be closed, pointing to the maker's portfolio
  function lockSite(){
    if (document.querySelector(".demo-lock")) return;
    if (pop) pop.hidden = true;
    clearTimeout(popTimer);
    var lk = document.createElement('div');
    lk.className = 'demo-pop demo-lock';
    lk.setAttribute('role', 'alertdialog'); lk.setAttribute('aria-modal', 'true'); lk.setAttribute('aria-labelledby', 'demo-lock-title');
    lk.innerHTML = '<div class="demo-pop-box"><h2 id="demo-lock-title">เว็บไซต์นี้หมดอายุแล้ว</h2>' +
      '<p>โปรดติดต่อผู้ดูแลระบบหรือผู้จัดทำระบบ</p>' +
      '<a class="btn btn-dark" href="https://uzismas-portfolio.vercel.app/#contact">ติดต่อผู้ดูแลระบบ</a></div>';
    Array.prototype.forEach.call(document.body.children, function(el){ el.inert = true; });
    document.body.appendChild(lk);
    document.documentElement.style.overflow = 'hidden';
    lk.querySelector('a').focus();
  }
  if (/[?&]expired/.test(location.search)) lockSite();   // preview the locked screen
})();
