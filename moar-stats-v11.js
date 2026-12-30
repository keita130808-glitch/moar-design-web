/* MOAR DESIGN | Optional Naver Analytics for the public portfolio */
(() => {
  'use strict';
  const wa = '2027f97e5901d80';
  const origin = location.origin;
  if (!['https://moar-design.kr', 'https://www.moar-design.kr'].includes(origin)) return;
  const site = document.currentScript?.dataset.case;
  const footer = document.querySelector('footer');
  if (!site || !footer || document.getElementById('moar-prefs')) return;
  const choiceKey = 'moar.visit.v1';
  function read() {
    try {
      const v = localStorage.getItem(choiceKey);
      return ['yes','no'].includes(v) ? v : '';
    } catch { return ''; }
  }
  let choice = read();
  // A pre-existing v1 yes covers views and TalkTalk only.
  const networkKey = 'moar.channels.v1';
  function networkChoice() {
    try { return localStorage.getItem(networkKey) === 'yes'; } catch { return false; }
  }
  let channels = choice === 'yes' && networkChoice();
  const profileKey = 'moar.profile.v1';
  const pdf = document.querySelector('a[download][href="moar-design-profile.pdf"]');
  const profilePage = !!pdf && ['Main','Company','ProjectIndex','Philosophy'].includes(site);
  function profileChoice() {
    try { return localStorage.getItem(profileKey) === 'yes'; } catch { return false; }
  }
  let profile = choice === 'yes' && profileChoice();
  let generation = 0;
  let requested = false, registered = false, ready = false, queued = [];
  const css = document.createElement('style');
  css.textContent = `
#moar-prefs, #moar-settings{font:400 13px/1.55 Manrope,Pretendard,system-ui,sans-serif;color:#3d382f;letter-spacing:-.015em}
#moar-settings{display:inline-flex;align-items:center;justify-content:center;min-height:38px;background:none;border:0;padding:0;cursor:pointer;opacity:.86}
#moar-settings:hover{text-decoration:underline;text-underline-offset:4px}
#contact #moar-settings{margin:0 0 10px}
#moar-prefs{position:fixed;z-index:30;bottom:calc(24px + env(safe-area-inset-bottom,0px));left:24px;max-height:calc(100dvh - 110px);overflow:auto;width:min(386px,calc(100% - 48px));border:1px solid #453b2d33;background:#faf9f5;box-shadow:0 8px 28px #211d161c;padding:18px 20px 12px;text-align:left;word-break:keep-all;overflow-wrap:anywhere}
#moar-prefs[hidden],body:has(dialog[open],#head.navOpen) #moar-prefs{display:none}
#moar-prefs p{margin:0 0 7px;font-size:14px;line-height:1.55;letter-spacing:-.025em}
#moar-prefs details{color:#5e554a;margin:0}
#moar-prefs summary{list-style:revert;display:list-item;padding:3px 0;cursor:pointer;font-size:13px;color:inherit;line-height:1.5;letter-spacing:0}
#moar-prefs details p{font-size:13px;margin:6px 0}
#moar-prefs a{display:inline;color:inherit;text-decoration:underline;text-underline-offset:3px}
#moar-prefs .moar-options{display:flex;gap:8px;margin:9px 0 0}
#moar-prefs button{flex:1;min-height:40px;display:flex;align-items:center;justify-content:center;background:none;border:1px solid #aea79e;border-radius:0;color:#39332e;cursor:pointer;font:500 14px/1.4 Manrope,Pretendard,sans-serif;letter-spacing:0;padding:5px 6px}
#moar-prefs button:hover,#moar-prefs button[aria-pressed=true]{background:#ebe7df;border-color:#68594c}
#moar-prefs :focus-visible,#moar-settings:focus-visible{outline:2px solid #75402d;outline-offset:3px}
@media(max-width:820px){#moar-prefs{left:4.4vw;width:min(360px,91.2vw);bottom:calc(74px + env(safe-area-inset-bottom,0px));padding:14px 15px 12px}#moar-settings{font-size:12px}footer:has(#moar-settings){flex-wrap:wrap;row-gap:6px}footer:not(#contact) #moar-settings{order:3;flex:0 0 100%;justify-content:flex-start}}
@media(max-height:470px){#moar-prefs{bottom:12px;max-height:calc(100dvh - 24px);left:12px;width:min(350px,calc(100% - 24px))}}
#moar-prefs[data-first]{position:absolute;top:calc(var(--bar,78px) + 18px);bottom:auto;right:var(--pad,5vw);left:auto;z-index:7}
@media(max-width:820px){#moar-prefs[data-first]{width:min(360px,calc(100% - 2 * var(--pad,6vw)))}}
@media(max-height:470px){#moar-prefs[data-first]{top:85px;max-height:calc(100dvh - 98px)}}
#moar-prefs[data-inline]:not([hidden]){position:static;width:min(940px,90%);max-height:none;margin:16px auto;padding:12px 16px;display:grid;grid-template-columns:minmax(0,1fr) 175px;align-items:center;column-gap:22px;box-shadow:none}
#moar-prefs[data-inline] p{margin:0}
#moar-prefs[data-inline] details{grid-column:1}
#moar-prefs[data-inline] .moar-options{grid-area:1/2/3/3;margin:0}
@media(max-width:740px){#moar-prefs[data-inline]:not([hidden]){display:block;margin:12px auto;padding:11px 13px}#moar-prefs[data-inline] .moar-options{margin-top:6px}}
a[download][aria-busy=true]{cursor:progress;opacity:.75}
@media print{#moar-prefs,#moar-settings{display:none!important}}
`;
  document.head.append(css);
  const open = document.createElement('button');
  open.type = 'button';
  open.id = 'moar-settings';
  open.textContent = '방문 통계 설정';
  open.setAttribute('aria-controls','moar-prefs');
  footer.insertBefore(open,footer.lastElementChild);
  const panel = document.createElement('div');
  panel.setAttribute('role','region');
  panel.setAttribute('aria-label','방문 통계 설정');
  panel.id = 'moar-prefs';
  if (site === 'Main' && !choice) panel.setAttribute('data-first','');
  panel.setAttribute('data-nosnippet','');
  panel.innerHTML = `
    <p>네이버 애널리틱스 쿠키를 사용해 페이지 조회와 톡톡·외부 채널 링크 클릭을 집계해도 될까요?</p>
    <details><summary>수집 항목과 설정 방법</summary>
      <p>동의하면 네이버에 방문 주소, 유입 경로, 방문 시각, 쿠키, 브라우저 정보와 링크를 누른 페이지·채널·버튼 구분이 전달됩니다. 유튜브, 네이버 블로그, 오늘의집, 인스타그램, 네이버 플레이스와 톡톡 클릭을 집계하며 상담 내용은 수집하지 않습니다.</p>
      <p>분석 자료는 1년간 보관됩니다. 거절해도 모든 기능을 이용할 수 있고, 페이지 하단 ‘방문 통계 설정’에서 언제든 선택을 바꿀 수 있습니다.</p>
      <a href="https://help.naver.com/service/9864/contents/15398?lang=ko&amp;osType=PC" target="_blank" rel="noopener noreferrer">네이버 수집 항목 보기 ↗</a>
    </details>
    <div class="moar-options"><button type="button" value="no">거절</button><button type="button" value="yes">동의</button></div>`;
  if (profilePage) {
    panel.querySelector('details p').append(' 지명원은 PDF 다운로드 요청과 브라우저 수신 완료를, 상업공간은 전화 버튼 클릭도 집계합니다. 전화번호와 기기 저장 여부는 수집하지 않습니다.');
  }
  const inline = site === 'Company' || site === 'ProjectIndex';
  const firstVisit = !choice || (choice === 'yes' && profilePage && !profile);
  if (inline && firstVisit) {
    panel.setAttribute('data-inline','');
    document.querySelector('main').before(panel);
  } else document.body.append(panel);
  const buttons = [...panel.querySelectorAll('button')];
  function show(on) {
    panel.hidden = !on;
    open.setAttribute('aria-expanded', String(on));
    const limited = choice === 'yes' && (!channels || (profilePage && !profile));
    panel.querySelector('p').textContent = limited
      ? '지금은 조회와 톡톡 클릭만 집계합니다. 외부 채널 클릭까지 동의하시겠어요? 닫으면 기존 설정을 유지하고, 거절하면 모든 집계를 중단합니다.'
      : '네이버 애널리틱스 쿠키를 사용해 페이지 조회와 톡톡·외부 채널 링크 클릭을 집계해도 될까요?';
    if (profilePage) panel.querySelector('p').textContent = limited
      ? '방문 통계에 지명원 다운로드 요청·수신과 외부 채널·전화 클릭도 포함할까요? 닫으면 기존 설정이 유지되고, 거절하면 집계가 중단됩니다.'
      : '네이버 애널리틱스 쿠키로 페이지 조회, 지명원 PDF 요청·수신, 톡톡·전화·외부 채널 클릭을 집계해도 될까요?';
    if (limited && profilePage && !panel.querySelector('.keep')) {
      const keep = document.createElement('button');
      keep.className = 'keep';
      keep.type = 'button';
      keep.textContent = '닫기';
      keep.onclick = () => { panel.removeAttribute('data-inline'); panel.removeAttribute('data-first'); show(false); };
      panel.querySelector('.moar-options').append(keep);
    }
    if (panel.querySelector('.keep')) panel.querySelector('.keep').style.display = limited ? '' : 'none';
    for (const b of buttons) b.setAttribute('aria-pressed',String(b.value === choice && !limited));
    if (!on) panel.querySelector('details').open = false;
  }
  function allowed(category) {
    if (choice !== 'yes') return false;
    if (['ProfileRequest','ProfileDownload','Commercial'].includes(category)) return profilePage && profile;
    return category === 'TalkTalk' || channels;
  }
  function track(category, action) {
    if (!allowed(category)) return;
    if (registered) send(category, action);
    else if (requested && !ready && queued.length < 10) queued.push([category, action]);
  }
  function send(category, action) {
    if (!allowed(category) || !registered) return;
    try { window.wcs.event(category, action); } catch { /* Never interrupt the link. */ }
  }
  function start() {
    if (choice !== 'yes' || registered) return;
    if (ready) {
      if (!window.wcs || typeof window.wcs_do !== 'function') return;
      try {
        window.wcs_add = window.wcs_add || {};
        window.wcs_add.wa = wa;
        window.wcs_do();
        registered = true;
        while (queued.length) send(...queued.shift());
      } catch { /* Analytics is optional. */ }
    } else if (!requested) {
      requested = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://wcs.pstatic.net/wcslog.js';
      script.onload = () => { ready = true; start(); };
      script.onerror = () => { queued.length = 0; };
      document.head.append(script);
    }
  }
  function sync(v, extended = networkChoice(), opted = profileChoice()) {
    profile = v === 'yes' && opted;
    if (!profile) generation++;
    channels = v === 'yes' && extended;

    const prev = choice;
    choice = v;
    queued = queued.filter(([category]) => allowed(category));
    show(!choice);
    if (choice !== prev) start();
  }
  open.onclick = () => {
    const first = panel.hasAttribute('data-first') || panel.hasAttribute('data-inline');
    panel.removeAttribute('data-first');
    panel.removeAttribute('data-inline');
    show(first || panel.hidden);
    if (!panel.hidden) panel.querySelector('summary').focus({preventScroll:true});
  };
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') {e.stopPropagation(); show(false); open.focus({preventScroll:true});}
  });
  for (const b of buttons) b.onclick = () => {
    panel.removeAttribute('data-first');
    panel.removeAttribute('data-inline');
    try {
      if (profilePage || b.value === 'no') localStorage.setItem(profileKey, b.value);
      localStorage.setItem(networkKey, b.value);
      localStorage.setItem(choiceKey, b.value);
    } catch { /* This view only. */ }
    sync(b.value, b.value === 'yes', profilePage && b.value === 'yes');
  };
  window.addEventListener('storage', e => {
    if (e.key === choiceKey || e.key === networkKey || e.key === profileKey || e.key === null) sync(read());
  });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(read()); });
  const networkHosts = {"www.youtube.com":"YouTube","youtu.be":"YouTube","blog.naver.com":"NaverBlog","o2o.ohou.se":"Ohouse","contents.ohou.se":"Ohouse","www.instagram.com":"Instagram","map.naver.com":"NaverPlace"};
  // Download without JavaScript or without consent uses the original public PDF link.
  let pending = false;
  async function deliver(a) {
    const token = generation;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    const label = a.getAttribute('aria-label');
    const caption = a.querySelector('span') || a;
    const title = caption.textContent;
    const busy = state => {
      if (state) {
        a.setAttribute('aria-busy','true');
        a.setAttribute('aria-label','PDF 받는 중');
        caption.textContent = 'PDF 받는 중…';
      } else {
        a.removeAttribute('aria-busy');
        if (label === null) a.removeAttribute('aria-label'); else a.setAttribute('aria-label',label);
        caption.textContent = title;
      }
    };
    pending = true;
    busy(true);
    track('ProfileRequest',site);
    try {
      const res = await fetch(a.href,{credentials:'omit',mode:'same-origin',signal:controller.signal});
      if (res.status !== 200 || !/^application\/pdf\b/i.test(res.headers.get('Content-Type') || '')) throw Error();
      const bytes = await res.arrayBuffer();
      if (bytes.byteLength !== 6220420) throw Error();
      const digest = await crypto.subtle.digest('SHA-256',bytes);
      const id = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
      if (id !== '3a9838a4aa1bfcbc13479b8690b474ad73b9bb6e752860cd6234c948538cdde8') throw Error();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      link.download = a.download;
      link.hidden = true;
      document.body.append(link);
      try { link.click(); } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href),60000);
      }
      if (generation === token) track('ProfileDownload',site);
    } catch {
      // Native retry for e.g. unsupported browsers or stale versions. No delivery event.
      a.click();
    } finally {
      clearTimeout(timer);
      busy(false);
      pending = false;
    }
  }
  document.addEventListener('click', e => {
    if (choice !== 'yes' || !e.isTrusted || e.defaultPrevented) return;
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    if (profilePage && profile && a === pdf && a.href === origin + '/moar-design-profile.pdf') {
      if (e.button || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || !window.fetch || !window.AbortController ||
          !window.crypto?.subtle || !URL.createObjectURL || !('download' in a)) return;
      e.preventDefault();
      if (!pending) deliver(a);
      return;
    }
    if (site === 'Company' && a.dataset.commercialContact === 'phone' && a.href === 'tel:050713832168') {
      track('Commercial','CompanyPhone');
      return;
    }
    let category = 'TalkTalk', action = site;
    if (site === 'Company' && a.dataset.commercialContact === 'talk') action = 'CompanyCommercial';
    if (a.href !== 'https://talk.naver.com/wfw1qyp') {
      category = a.dataset.network;
      action = a.dataset.action;
      if (!channels || !category || a.protocol !== 'https:' || networkHosts[a.hostname] !== category ||
          !action || !/^[A-Za-z][A-Za-z0-9]{0,54}$/.test(action) || !action.startsWith(site)) return;
    }
    track(category, action);
  });
  show(firstVisit);
  start();
})();
