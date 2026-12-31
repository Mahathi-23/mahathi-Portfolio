/* ==========================================================================
   MAHATHI JAYAKUMAR — PERSONAL DEVELOPER PORTFOLIO
   Vanilla JavaScript Interactions
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Email delivery configuration for the contact form.
   *
   * To enable direct email delivery without opening the visitor's mail client:
   *   1. Formspree (recommended): create a form at https://formspree.io and paste
   *      your endpoint URL into `endpoint` (e.g. "https://formspree.io/f/xxxxxxx").
   *   2. FormSubmit: set `endpoint` to
   *      "https://formsubmit.co/ajax/mahathisj28@gmail.com"
   *      (note: FormSubmit requires one-time email activation on the first send).
   *
   * While `endpoint` is empty (or when opened directly via file://), the form
   * validates all inputs and offers a ready-to-send prefilled email link.
   */
 const CONTACT_FORM_CONFIG = {
    endpoint: 'https://formsubmit.co/ajax/mahathisj28@gmail.com',
    recipientEmail: 'mahathisj28@gmail.com',
};

  /* ---------- Utilities ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('portfolioToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3600);
  }

  /* ---------- Navbar Scroll State & Progress Bar ---------- */
  const siteNav = document.getElementById('siteNav');
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (siteNav) {
      siteNav.classList.toggle('scrolled', scrollTop > 24);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- Close Mobile Menu on Link Click ---------- */
  const navCollapseEl = document.getElementById('navbarContent');
  if (navCollapseEl && typeof bootstrap !== 'undefined') {
    const navLinks = navCollapseEl.querySelectorAll('a.nav-link, a.btn-nav-resume, a.btn-resume-nav');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 1200 && navCollapseEl.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }

  /* ---------- Active Navigation Link Highlighting ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = 'home';

    sections.forEach((section) => {
      const top = section.offsetTop;
      if (scrollPos >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      const target = link.getAttribute('href').slice(1);
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Project Category Filter ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCols = document.querySelectorAll('.project-col');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });

      projectCols.forEach((col) => {
        const categories = (col.getAttribute('data-category') || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        col.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Placeholder Project Links Notice ---------- */
  document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
        const label = link.getAttribute('data-placeholder-link') || 'Link';
        showToast(`${label} placeholder — replace the href in index.html once published.`);
      }
    });
  });

  /* ---------- Certificate Lightbox Modal (Supports Images & PDFs) ---------- */
  const certModalEl = document.getElementById('certModal');
  const certModalTitle = document.getElementById('certModalLabel');
  const certModalImg = document.getElementById('certModalImg');
  const certModalPdf = document.getElementById('certModalPdf');
  const certModalOpenLink = document.getElementById('certModalOpenLink');

  document.querySelectorAll('[data-cert-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-cert-src');
      const title = btn.getAttribute('data-cert-title') || 'Certificate Preview';
      const isPdf = /\.pdf(?:$|\?)/i.test(src || '');

      if (certModalTitle) certModalTitle.textContent = title;
      if (certModalOpenLink) certModalOpenLink.href = src;

      if (isPdf) {
        if (certModalImg) certModalImg.classList.add('d-none');
        if (certModalPdf) {
          certModalPdf.src = src;
          certModalPdf.title = `${title} PDF preview`;
          certModalPdf.classList.remove('d-none');
        }
      } else {
        if (certModalPdf) {
          certModalPdf.classList.add('d-none');
          certModalPdf.src = 'about:blank';
        }
        if (certModalImg) {
          certModalImg.src = src;
          certModalImg.alt = `${title} certificate preview`;
          certModalImg.classList.remove('d-none');
        }
      }

      if (certModalEl && typeof bootstrap !== 'undefined') {
        const modal = bootstrap.Modal.getOrCreateInstance(certModalEl);
        modal.show();
      }
    });
  });

  if (certModalEl) {
    certModalEl.addEventListener('hidden.bs.modal', () => {
      if (certModalPdf) certModalPdf.src = 'about:blank';
    });
  }

  /* ---------- Copy Email to Clipboard ---------- */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || CONTACT_FORM_CONFIG.recipientEmail;
      const labelSpan = copyEmailBtn.querySelector('.copy-label');
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        if (labelSpan) labelSpan.textContent = 'Copied!';
        showToast(`Email copied: ${email}`);
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = 'Copy';
        }, 2200);
      } catch (err) {
        showToast(`Please copy manually: ${email}`);
      }
    });
  }

  /* ---------- Contact Form Validation & Submission ---------- */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('contactSubmitBtn');

  function setFieldError(field, errorEl, message) {
    if (!field || !errorEl) return;
    const hasError = Boolean(message);
    field.classList.toggle('is-invalid', hasError);
    field.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    errorEl.textContent = message || '';
    errorEl.classList.toggle('visible', hasError);
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function showFormFeedback(type, text, mailtoHref) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback visible is-${type}`;
    formFeedback.textContent = '';

    const p = document.createElement('div');
    p.textContent = text;
    formFeedback.appendChild(p);

    if (mailtoHref) {
      const a = document.createElement('a');
      a.href = mailtoHref;
      a.className = 'form-feedback-action';
      a.textContent = 'Open in your email app →';
      formFeedback.appendChild(a);
    }
  }

  if (contactForm) {
    const fields = {
      name: document.getElementById('contactName'),
      email: document.getElementById('contactEmail'),
      subject: document.getElementById('contactSubject'),
      message: document.getElementById('contactMessage'),
    };
    const errors = {
      name: document.getElementById('errorName'),
      email: document.getElementById('errorEmail'),
      subject: document.getElementById('errorSubject'),
      message: document.getElementById('errorMessage'),
    };

    Object.keys(fields).forEach((key) => {
      if (fields[key]) {
        fields[key].addEventListener('input', () => setFieldError(fields[key], errors[key], ''));
      }
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (formFeedback) formFeedback.className = 'form-feedback';

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      let valid = true;
      if (name.length < 2) {
        setFieldError(fields.name, errors.name, 'Please enter your name (at least 2 characters).');
        valid = false;
      }
      if (!validateEmail(email)) {
        setFieldError(fields.email, errors.email, 'Please enter a valid email address.');
        valid = false;
      }
      if (subject.length < 3) {
        setFieldError(fields.subject, errors.subject, 'Please add a short subject line.');
        valid = false;
      }
      if (message.length < 10) {
        setFieldError(fields.message, errors.message, 'Please write a message (at least 10 characters).');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const mailtoBody = `Hi Mahathi,\n\n${message}\n\n— ${name}\n(${email})`;
      const mailtoHref = `mailto:${CONTACT_FORM_CONFIG.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      // If endpoint is not configured or running directly from disk, provide clean mailto handoff
      if (!CONTACT_FORM_CONFIG.endpoint || window.location.protocol === 'file:') {
        showFormFeedback(
          'success',
          'Your message passed validation! Direct email service endpoint is ready to be configured in js/script.js — meanwhile, you can send this message right away via your email app.',
          mailtoHref
        );
        return;
      }

      const originalText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const response = await fetch(CONTACT_FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        contactForm.reset();
        showFormFeedback(
          'success',
          'Thank you for reaching out! Your message has been sent successfully. Mahathi will get back to you soon.',
          null
        );
      } catch (err) {
        showFormFeedback(
          'error',
          'Could not deliver through the configured form endpoint right now. You can send your message directly using your email app below.',
          mailtoHref
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  /* ---------- Back to Top ---------- */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
})();
