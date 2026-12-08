/* Email links are filled in here, in the browser, so the address is not in
   the page source where spam bots collect addresses. Without JavaScript the
   links go to the contact section, which shows the address as "[at]". */
(function () {
  var address = ['hadi.mohammadi', 'outlook.com'].join('@');
  document.querySelectorAll('a[data-mail]').forEach(function (link) {
    var subject = link.getAttribute('data-subject');
    link.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  });
  document.querySelectorAll('.mail-text').forEach(function (el) {
    el.textContent = address;
  });
})();
