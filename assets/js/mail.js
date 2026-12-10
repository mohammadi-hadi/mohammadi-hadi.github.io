/* Email links are filled in here, in the browser, so the address is not in
   the page source where spam bots collect addresses. Without JavaScript the
   links go to the contact section, which shows the address as "[at]".

   A mailto link does nothing when the visitor has no mail app set up (common
   on work laptops and in apps that open links in their own browser), so a
   click also shows the address with a button that copies it. */
(function () {
  var address = ['hadi.mohammadi', 'outlook.com'].join('@');
  var box, addr, copyBtn, lastLink, timer;

  document.querySelectorAll('a[data-mail]').forEach(function (link) {
    var subject = link.getAttribute('data-subject');
    link.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    link.title = address;
    link.addEventListener('click', function () { show(link); });
  });
  document.querySelectorAll('.mail-text').forEach(function (el) {
    el.textContent = address;
  });

  function build() {
    box = document.createElement('div');
    box.className = 'mail-reveal';
    box.setAttribute('role', 'status');
    box.hidden = true;

    var label = document.createElement('span');
    label.textContent = 'Email:';
    addr = document.createElement('span');
    addr.className = 'mail-reveal-address';
    addr.textContent = address;

    copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'mail-reveal-copy';
    copyBtn.textContent = 'Copy address';
    copyBtn.addEventListener('click', copy);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'mail-reveal-close';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '×';
    close.addEventListener('click', hide);

    box.append(label, addr, copyBtn, close);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hide();
    });
    document.body.appendChild(box);
  }

  function show(link) {
    if (!box) build();
    lastLink = link;
    copyBtn.textContent = 'Copy address';
    box.hidden = false;
    copyBtn.focus({ preventScroll: true });
    arm();
  }

  function hide() {
    if (!box || box.hidden) return;
    clearTimeout(timer);
    var hadFocus = box.contains(document.activeElement);
    box.hidden = true;
    if (hadFocus && lastLink) lastLink.focus({ preventScroll: true });
  }

  // Close by itself after a while, but not while the pointer is on it.
  function arm() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (box.matches(':hover')) arm();
      else hide();
    }, 15000);
  }

  // The address is selected first, so it can still be copied by hand if the
  // browser refuses both ways of copying.
  function copy() {
    var range = document.createRange();
    range.selectNodeContents(addr);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    var done = function () { copyBtn.textContent = 'Copied'; arm(); };
    var fallback = function () {
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      if (ok) done();
      else copyBtn.textContent = 'Selected, copy it now';
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(address).then(done, fallback);
    } else {
      fallback();
    }
  }
})();
