(function () {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav__toggle');
  const navLinks = document.querySelector('.nav__links');
  const toast = document.getElementById('toast');

  const setHeaderState = () => {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState);

  navToggle?.addEventListener('click', () => {
    document.querySelector('.site-header')?.classList.toggle('open');
  });

  navLinks?.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.tagName === 'A') {
      document.querySelector('.site-header')?.classList.remove('open');
    }
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
  });

  function hookForm(id, successMsg) {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const valid = Array.from(form.querySelectorAll('input, textarea')).every((el) => el.checkValidity());
      if (!valid) {
        showToast('Please complete all required fields.');
        return;
      }
      form.reset();
      showToast(successMsg);
    });
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }

  hookForm('enquiry-form', 'Thanks for your enquiry — we will be in touch.');
  hookForm('contact-form', 'Message sent successfully.');

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
