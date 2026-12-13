(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');

  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    setMenu(!links.classList.contains('open'));
  });
  links.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !links.classList.contains('open')) return;
    setMenu(false);
    toggle.focus();
  });
  document.addEventListener('pointerdown', function (event) {
    if (!links.classList.contains('open')) return;
    if (links.contains(event.target) || toggle.contains(event.target)) return;
    setMenu(false);
  });

  function onScroll() {
    header.toggleAttribute('data-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var indicator = document.querySelector('.role-indicator');
  function selectTab(index, focus) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
    indicator.style.setProperty('--i', String(index));
    if (focus) tabs[index].focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      selectTab(i, false);
    });
    tab.addEventListener('keydown', function (event) {
      var last = tabs.length - 1;
      var next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(next, true);
    });
  });

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-in');
    });
  }

  var form = document.getElementById('contact-form');
  var status = document.getElementById('contact-status');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var school = document.getElementById('school-name').value.trim();
    var email = document.getElementById('school-email').value.trim();
    var note = document.getElementById('school-note').value.trim();
    var subject = 'Aetheris enquiry from ' + school;
    var body = 'School: ' + school + '\nEmail: ' + email + '\n\n' + note;
    var href = 'mailto:marketing@hakili.co.zw?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var popup = window.open(href);
    status.hidden = false;
    status.textContent = popup
      ? 'A draft is open in your mail app. It has not been sent until you send that message.'
      : 'The draft did not open. Nothing has been sent. Email marketing@hakili.co.zw using the address above.';
  });
})();
