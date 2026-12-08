/* Fixed script template: in-preview section links and mobile menu toggle. Identical for every generated site. */
(function () {
  /* The editor preview is an iframe filled through srcdoc. There a "#section" link resolves against the
     editor's address and would load the builder inside the frame, so scroll to the section instead. */
  if (window.location.href.indexOf('about:srcdoc') !== 0) { return; }
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link) { return; }
    event.preventDefault();
    var section = document.getElementById(link.getAttribute('href').slice(1));
    /* scrollTo moves only the frame; scrollIntoView would also move the editor page around it. */
    var offset = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    window.scrollTo(0, section ? section.getBoundingClientRect().top + window.pageYOffset - offset : 0);
  });
}());

(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (!toggle || !links) { return; }
  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setOpen(!links.classList.contains('open')); });
  links.addEventListener('click', function (event) {
    if (event.target && event.target.tagName === 'A') { setOpen(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { setOpen(false); }
  });
}());
