/* GA4 with opt-in consent: nothing loads from Google until the visitor accepts. */
(function () {
  var ID = 'G-EJ36XFX3VC', KEY = 'ga-consent', loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function track(name, params) {
    if (read() === 'yes' && window.gtag) window.gtag('event', name, params || {});
  }

  function button(label, primary, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:.55rem 1.1rem;border-radius:999px;border:1px solid #1B2A41;cursor:pointer;font:600 .9rem system-ui,sans-serif;' +
      (primary ? 'background:#1B2A41;color:#fff' : 'background:transparent;color:#1B2A41');
    b.addEventListener('click', onClick);
    return b;
  }

  function banner() {
    if (document.getElementById('consent')) return;
    var box = document.createElement('div');
    box.id = 'consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie choice');
    box.style.cssText = 'position:fixed;left:1rem;bottom:1rem;z-index:100;max-width:340px;padding:1rem 1.1rem;background:#FAF8F4;color:#1B2A41;border:1px solid #D8C7A3;border-radius:16px;box-shadow:0 16px 40px -16px rgba(0,0,0,.35);font:400 .92rem/1.5 system-ui,sans-serif';
    var p = document.createElement('p');
    p.style.margin = '0 0 .8rem';
    p.textContent = 'May I use Google Analytics cookies to count visits and see which parts of this site are useful? Nothing is tracked unless you accept.';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:.6rem';
    row.appendChild(button('Accept', true, function () { save('yes'); box.remove(); load(); }));
    row.appendChild(button('Decline', false, function () { save('no'); window['ga-disable-' + ID] = true; box.remove(); }));
    box.appendChild(p);
    box.appendChild(row);
    document.body.appendChild(box);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href === '#contact') track('cta_click', { link_text: a.textContent.trim() });
    else if (href.indexOf('mailto:') === 0) track('email_click');
  });
  document.addEventListener('submit', function (e) {
    if (e.target.classList && e.target.classList.contains('contact-form')) track('contact_form_submit');
  });

  var foot = document.querySelector('footer .foot');
  if (foot) {
    var change = button('Cookie settings', false, banner);
    change.style.border = '0';
    change.style.padding = '0';
    change.style.color = 'inherit';
    foot.appendChild(change);
  }

  if (read() === 'yes') load();
  else if (read() !== 'no') banner();
})();
