/* SKY Studio 服务变更通知 · 顶部置顶公告
 * 在页面 </body> 前引入本文件即可：
 *   1. 在顶栏（tab 栏）正下方固定一条「置顶公告」胶囊条，页面载入后默认自动弹出通知全文，关闭后点击置顶条（或回车）可再次打开；
 *   2. 顺带提供停服后被禁用导航项（.nav-item.is-disabled / .mobile-menu span.is-disabled）的统一灰置样式；
 *   3. 不依赖任何第三方库，样式自带，适用于 SKY Studio / SKYEditor 两个官网的所有页面。
 */
(function () {
  'use strict';
  if (window.__skyNoticeBooted) return;
  window.__skyNoticeBooted = true;

  var FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",Arial,sans-serif';

  var CSS = [
    /* ---------- 顶部置顶公告条 ---------- */
    '#skyNoticeBar{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:49;display:inline-flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);height:40px;margin:0;padding:0 6px 0 12px;border-radius:999px;border:1px solid rgba(15,23,42,.08);background:#FFFFFF;box-shadow:0 10px 28px rgba(15,23,42,.10),0 1px 2px rgba(15,23,42,.05);color:#1F2937;font-family:' + FONT + ';font-size:13px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;transition:box-shadow .2s ease,border-color .2s ease;box-sizing:border-box;text-align:left}',
    '#skyNoticeBar *{box-sizing:border-box}',
    '#skyNoticeBar:hover{box-shadow:0 14px 34px rgba(15,23,42,.16),0 1px 2px rgba(15,23,42,.05);border-color:rgba(30,91,255,.22)}',
    '#skyNoticeBar:focus-visible{outline:3px solid rgba(30,91,255,.35);outline-offset:2px}',
    '#skyNoticeBar .skb-ico{flex:0 0 auto;width:20px;height:20px;border-radius:50%;background:#EEF4FF;color:#1E5BFF;display:inline-flex;align-items:center;justify-content:center}',
    '#skyNoticeBar .skb-ico svg{width:12px;height:12px;display:block}',
    '#skyNoticeBar .skb-tag{flex:0 0 auto;color:#1E5BFF;font-size:12px;font-weight:700;letter-spacing:.06em}',
    '#skyNoticeBar .skb-sep{flex:0 0 auto;width:1px;height:12px;background:#E5E7EB}',
    '#skyNoticeBar .skb-title{flex:0 0 auto;color:#0F172A;font-size:13px;font-weight:700;letter-spacing:.01em}',
    '#skyNoticeBar .skb-msg{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;color:#6B7280;font-size:12.5px;font-weight:500;letter-spacing:.01em;padding-left:14px;position:relative}',
    '#skyNoticeBar .skb-msg::before{content:"";position:absolute;left:0;top:50%;width:1px;height:12px;margin-top:-6px;background:#E5E7EB}',
    '#skyNoticeBar .skb-more{flex:0 0 auto;display:inline-flex;align-items:center;gap:2px;height:28px;padding:0 10px 0 12px;border-radius:999px;background:#1E5BFF;color:#FFFFFF;font-size:12px;font-weight:700;letter-spacing:.02em;transition:background .2s ease}',
    '#skyNoticeBar:hover .skb-more{background:#1A50E0}',
    '#skyNoticeBar .skb-more svg{width:12px;height:12px;display:block}',
    '@media (max-width:820px){#skyNoticeBar .skb-msg{display:none}#skyNoticeBar{padding-left:10px}}',
    '@media (max-width:420px){#skyNoticeBar{height:38px;gap:6px}#skyNoticeBar .skb-tag{display:none}#skyNoticeBar .skb-sep{display:none}}',
    /* ---------- 停服后禁用的导航项的统一样式 ---------- */
    '.site-header .nav-item.is-disabled{color:#9CA3AF!important;background:transparent!important;cursor:not-allowed!important;opacity:.75}',
    '.site-header .nav-item.is-disabled:hover{color:#9CA3AF!important;background:transparent!important;box-shadow:none!important}',
    '.mobile-menu span.is-disabled{display:flex;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-radius:.5rem;color:#9CA3AF!important;font-size:.9375rem;text-decoration:none;background:none;width:100%;text-align:left;cursor:not-allowed!important;user-select:none;opacity:.75}',
    /* ---------- 通知全文弹窗 ---------- */
    '#skyNotice{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.56);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:' + FONT + ';box-sizing:border-box;opacity:0;transition:opacity .22s ease}',
    '#skyNotice[hidden]{display:none!important}',
    '#skyNotice.is-in{opacity:1}',
    '#skyNotice *{box-sizing:border-box}',
    '#skyNotice .skn-card{position:relative;width:min(100%,540px);max-height:88vh;overflow:auto;-webkit-overflow-scrolling:touch;background:#FFFFFF;border-radius:24px;padding:34px 34px 28px;box-shadow:0 32px 80px rgba(15,23,42,.30),0 2px 8px rgba(15,23,42,.08);color:#111827;text-align:center;transform:translateY(10px) scale(.985);transition:transform .22s ease;outline:none}',
    '#skyNotice.is-in .skn-card{transform:none}',
    '#skyNotice .skn-card:focus{outline:none}',
    '#skyNotice .skn-icon{width:52px;height:52px;margin:0 auto 14px;border-radius:16px;background:#EEF4FF;color:#1E5BFF;display:flex;align-items:center;justify-content:center}',
    '#skyNotice .skn-icon svg{width:26px;height:26px;display:block}',
    '#skyNotice .skn-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:#EEF4FF;color:#1E5BFF;font-size:12px;font-weight:700;letter-spacing:.08em;margin-bottom:14px;line-height:1.6}',
    '#skyNotice .skn-title{margin:0 0 18px;font-size:26px;line-height:1.3;font-weight:800;letter-spacing:-.01em;color:#0F172A}',
    '#skyNotice .skn-rule{width:44px;height:3px;border-radius:3px;background:#1E5BFF;margin:0 auto 22px;opacity:.85}',
    '#skyNotice .skn-body{margin:0;font-size:14.5px;line-height:1.95;color:#4B5563;text-align:center;text-wrap:pretty}',
    '#skyNotice .skn-body p{margin:0 0 12px}',
    '#skyNotice .skn-body p:last-child{margin-bottom:0}',
    '#skyNotice .skn-br{display:inline}',
    '@media (max-width:430px){#skyNotice .skn-br{display:none}}',
    '#skyNotice .skn-thanks{margin:20px 0 0;padding-top:18px;border-top:1px dashed #E5E7EB;font-size:14.5px;line-height:1.95;color:#4B5563;text-align:center}',
    '#skyNotice .skn-thanks p{margin:0}',
    '#skyNotice .skn-thanks .skn-motto{margin:16px 0 6px;font-size:20px;font-weight:800;letter-spacing:.06em;color:#1E5BFF;text-align:center}',
    '#skyNotice .skn-thanks .skn-sign{margin:4px 0 0;font-size:14px;color:#6B7280;text-align:center}',
    '#skyNotice .skn-thanks .skn-date{margin:2px 0 0;font-size:13px;color:#9CA3AF;text-align:center;letter-spacing:.02em;font-variant-numeric:tabular-nums}',
    '#skyNotice .skn-ok{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:24px;padding:14px 24px;border:0;border-radius:14px;background:#1E5BFF;color:#FFFFFF;font-size:15px;font-weight:700;font-family:inherit;letter-spacing:.02em;cursor:pointer;transition:background .2s ease,box-shadow .2s ease}',
    '#skyNotice .skn-ok:hover{background:#1A50E0;box-shadow:0 10px 28px rgba(30,91,255,.30)}',
    '#skyNotice .skn-ok:focus-visible{outline:3px solid rgba(30,91,255,.35);outline-offset:2px}',
    '#skyNotice .skn-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border:0;border-radius:10px;background:transparent;color:#9CA3AF;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '#skyNotice .skn-close:hover{background:#F3F4F6;color:#4B5563}',
    '#skyNotice .skn-close svg{width:16px;height:16px;display:block}',
    'html.sky-notice-open,body.sky-notice-open{overflow:hidden!important}',
    '@media (max-width:560px){#skyNotice{padding:14px}#skyNotice .skn-card{padding:28px 22px 22px;border-radius:20px}#skyNotice .skn-title{font-size:22px}#skyNotice .skn-thanks .skn-motto{font-size:18px}}',
    '@media (prefers-reduced-motion:reduce){#skyNotice,#skyNotice .skn-card{transition:none}#skyNotice .skn-card{transform:none}}'
  ].join('\n');

  var PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';
  var CHEV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var BAR_HTML = [
    '<span class="skb-ico" aria-hidden="true">' + PIN_SVG + '</span>',
    '<span class="skb-tag">置顶公告</span>',
    '<span class="skb-sep" aria-hidden="true"></span>',
    '<span class="skb-title">服务变更通知</span>',
    '<span class="skb-msg">SKY Studio 及旗下所有项目即日起停止对外服务</span>',
    '<span class="skb-more">查看详情' + CHEV_SVG + '</span>'
  ].join('');

  var MODAL_HTML = [
    '<div class="skn-card" role="dialog" aria-modal="true" aria-labelledby="skyNoticeTitle" tabindex="-1">',
    '  <button type="button" class="skn-close" data-skn-close aria-label="关闭公告">' + CLOSE_SVG + '</button>',
    '  <div class="skn-icon" aria-hidden="true">' + PIN_SVG + '</div>',
    '  <div class="skn-badge">置顶公告 &middot; PINNED NOTICE</div>',
    '  <h2 class="skn-title" id="skyNoticeTitle">服务变更通知</h2>',
    '  <div class="skn-rule" aria-hidden="true"></div>',
    '  <div class="skn-body">',
    '    <p>受项目自身原因与外部因素的多重影响，即日起，<br class="skn-br">SKY Studio 及其旗下所有项目停止对外服务，<br class="skn-br">并终止开发与后续维护。</p>',
    '    <p>SKYEditor Distant SKY（远空）内测同步取消，<br class="skn-br">相关群聊与沟通渠道暂停服务。</p>',
    '    <p>服务恢复日期请等待下一次通知。</p>',
    '    <p>SKY Studio 所有已开源内容仍然支持访问和下载，<br class="skn-br">不受影响。</p>',
    '  </div>',
    '  <div class="skn-thanks">',
    '    <p>感谢你一路的陪伴与支持。星海茫茫，后会有期。</p>',
    '    <p class="skn-motto">愿此行，终抵群星</p>',
    '    <p class="skn-sign">—— SKY Studio 团队</p>',
    '    <p class="skn-date">2027年1月1日 13:55</p>',
    '  </div>',
    '  <button type="button" class="skn-ok" data-skn-close>我已知晓</button>',
    '</div>'
  ].join('\n');

  function mount() {
    if (document.getElementById('skyNoticeBar')) return;

    var style = document.createElement('style');
    style.id = 'skyNoticeStyle';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(style);

    /* 顶部置顶公告条（固定在顶栏胶囊正下方） */
    var bar = document.createElement('button');
    bar.type = 'button';
    bar.id = 'skyNoticeBar';
    bar.setAttribute('aria-haspopup', 'dialog');
    bar.setAttribute('aria-controls', 'skyNotice');
    bar.setAttribute('aria-label', '置顶公告：服务变更通知，点击查看详情');
    bar.innerHTML = BAR_HTML;
    document.body.appendChild(bar);

    function placeBar() {
      var top = 76;
      var header = document.getElementById('siteHeader');
      if (header) {
        var inner = header.querySelector('.header-inner') || header;
        var rect = inner.getBoundingClientRect();
        if (rect && rect.bottom > 0) top = Math.round(rect.bottom + 8);
      }
      bar.style.top = top + 'px';
    }
    placeBar();
    window.addEventListener('resize', placeBar, { passive: true });
    window.addEventListener('scroll', placeBar, { passive: true });
    window.addEventListener('load', placeBar);

    /* 通知全文弹窗（默认隐藏，点击置顶条打开） */
    var wrap = document.createElement('div');
    wrap.id = 'skyNotice';
    wrap.hidden = true;
    wrap.innerHTML = MODAL_HTML;
    document.body.appendChild(wrap);

    var root = document.documentElement;
    var card = wrap.querySelector('.skn-card');
    var closeTimer = null;
    var autoTimer = null;

    function open() {
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      wrap.hidden = false;
      root.classList.add('sky-notice-open');
      document.body.classList.add('sky-notice-open');
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(function () { wrap.classList.add('is-in'); });
      } else {
        wrap.classList.add('is-in');
      }
      if (card && card.focus) {
        try { card.focus({ preventScroll: true }); } catch (err) { card.focus(); }
      }
      document.addEventListener('keydown', onKey);
    }

    function close() {
      if (wrap.hidden) return;
      wrap.classList.remove('is-in');
      root.classList.remove('sky-notice-open');
      document.body.classList.remove('sky-notice-open');
      document.removeEventListener('keydown', onKey);
      closeTimer = setTimeout(function () {
        wrap.hidden = true;
        closeTimer = null;
      }, 240);
      if (bar && bar.focus) {
        try { bar.focus({ preventScroll: true }); } catch (err) {}
      }
    }

    function onKey(e) {
      if (e.key === 'Escape' || e.keyCode === 27) close();
    }

    bar.addEventListener('click', open);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) { close(); return; }
      var hit = e.target && e.target.closest ? e.target.closest('[data-skn-close]') : null;
      if (hit) close();
    });

    /* 进入页面后默认自动弹出通知全文（关闭后仍可点顶部置顶条再次打开） */
    autoTimer = window.setTimeout(open, 380);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
