// GA4 聯絡按鈕事件：contact_click，參數 contact_type（line/phone/form/email）、page_path
(function () {
  function send(type) {
    if (typeof gtag !== 'function') return;
    gtag('event', 'contact_click', { contact_type: type, page_path: location.pathname });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('lin.ee') !== -1 || h.indexOf('line.me') !== -1) send('line');
    else if (h.indexOf('tel:') === 0) send('phone');
    else if (h.indexOf('mailto:') === 0) send('email');
    else if (/(^|\/)contact\.html(#|\?|$)/.test(h)) send('form');
  });
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('contact-form')) send('form_submit');
  });
})();
