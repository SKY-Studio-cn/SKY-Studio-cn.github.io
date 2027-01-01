/* SKY Studio 服务变更通知 · 置顶公告
 * 在页面 </body> 前引入本文件即可：进入页面时默认弹出公告，关闭后不再拦截浏览。
 * 不依赖任何第三方库，样式自带，适用于 SKY Studio / SKYEditor 两个官网的所有页面。
 */
(function () {
  'use strict';
  if (window.__skyNoticeBooted) return;
  window.__skyNoticeBooted = true;

  var CSS = [
    '#skyNotice{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.56);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",Arial,sans-serif;box-sizing:border-box;opacity:0;transition:opacity .22s ease}',
    '#skyNotice.is-in{opacity:1}',
    '#skyNotice *{box-sizing:border-box}',
    '#skyNotice .skn-card{position:relative;width:min(100%,520px);max-height:88vh;overflow:auto;-webkit-overflow-scrolling:touch;background:#FFFFFF;border-radius:24px;padding:34px 34px 28px;box-shadow:0 32px 80px rgba(15,23,42,.30),0 2px 8px rgba(15,23,42,.08);color:#111827;text-align:center;transform:translateY(10px) scale(.985);transition:transform .22s ease;outline:none}',
    '#skyNotice.is-in .skn-card{transform:none}',
    '#skyNotice .skn-card:focus{outline:none}',
    '#skyNotice .skn-icon{width:52px;height:52px;margin:0 auto 14px;border-radius:16px;background:#EEF4FF;color:#1E5BFF;display:flex;align-items:center;justify-content:center}',
    '#skyNotice .skn-icon svg{width:26px;height:26px;display:block}',
    '#skyNotice .skn-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:#EEF4FF;color:#1E5BFF;font-size:12px;font-weight:700;letter-spacing:.08em;margin-bottom:14px;line-height:1.6}',
    '#skyNotice .skn-title{margin:0 0 18px;font-size:26px;line-height:1.3;font-weight:800;letter-spacing:-.01em;color:#0F172A}',
    '#skyNotice .skn-rule{width:44px;height:3px;border-radius:3px;background:#1E5BFF;margin:0 auto 22px;opacity:.85}',
    '#skyNotice .skn-body{margin:0;font-size:14.5px;line-height:1.95;color:#4B5563;text-align:left}',
    '#skyNotice .skn-body p{margin:0 0 12px}',
    '#skyNotice .skn-body p:last-child{margin-bottom:0}',
    '#skyNotice .skn-thanks{margin:20px 0 0;padding-top:18px;border-top:1px dashed #E5E7EB;font-size:14.5px;line-height:1.95;color:#4B5563;text-align:left}',
    '#skyNotice .skn-thanks p{margin:0}',
    '#skyNotice .skn-thanks .skn-motto{margin:16px 0 6px;font-size:20px;font-weight:800;letter-spacing:.06em;color:#1E5BFF;text-align:center}',
    '#skyNotice .skn-thanks .skn-sign{margin:0;font-size:14px;color:#6B7280;text-align:right}',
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

  var HTML = [
    '<div class="skn-card" role="dialog" aria-modal="true" aria-labelledby="skyNoticeTitle" tabindex="-1">',
    '  <button type="button" class="skn-close" data-skn-close aria-label="关闭公告"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',
    '  <div class="skn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></div>',
    '  <div class="skn-badge">置顶公告 &middot; PINNED NOTICE</div>',
    '  <h2 class="skn-title" id="skyNoticeTitle">服务变更通知</h2>',
    '  <div class="skn-rule" aria-hidden="true"></div>',
    '  <div class="skn-body">',
    '    <p>受项目自身原因与外部因素的多重影响，即日起，SKY Studio 及其旗下所有项目停止对外服务，并终止开发与后续维护；SKYEditor Distant SKY（远空）内测同步取消，相关群聊与沟通渠道暂停服务。</p>',
    '    <p>服务恢复日期请等待下一次通知。</p>',
    '  </div>',
    '  <div class="skn-thanks">',
    '    <p>感谢你一路的陪伴与支持。星海茫茫，后会有期。</p>',
    '    <p class="skn-motto">愿此行，终抵群星</p>',
    '    <p class="skn-sign">—— SKY Studio 团队</p>',
    '  </div>',
    '  <button type="button" class="skn-ok" data-skn-close>我已知晓</button>',
    '</div>'
  ].join('\n');

  function mount() {
    if (document.getElementById('skyNotice')) return;

    var style = document.createElement('style');
    style.id = 'skyNoticeStyle';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'skyNotice';
    wrap.innerHTML = HTML;
    document.body.appendChild(wrap);

    var root = document.documentElement;
    var card = wrap.querySelector('.skn-card');
    var closed = false;

    function onKey(e) {
      if (e.key === 'Escape' || e.keyCode === 27) close();
    }

    function close() {
      if (closed) return;
      closed = true;
      wrap.classList.remove('is-in');
      document.removeEventListener('keydown', onKey);
      root.classList.remove('sky-notice-open');
      document.body.classList.remove('sky-notice-open');
      setTimeout(function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        if (style.parentNode) style.parentNode.removeChild(style);
      }, 260);
    }

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) { close(); return; }
      var hit = e.target && e.target.closest ? e.target.closest('[data-skn-close]') : null;
      if (hit) close();
    });
    document.addEventListener('keydown', onKey);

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
