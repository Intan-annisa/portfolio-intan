/* ==========================================================================
   Main Interactions — Mobile Nav, Sticky Shadow, Copyright Year,
   Back to Top, Lightbox, Image Placeholder Fallback, Copy Contact Button
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu navigasi');
    toggle.textContent = '☰';
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      toggle.textContent = open ? '×' : '☰';
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside header
    document.addEventListener('click', (event) => {
      if (menu.classList.contains('open') && header && !header.contains(event.target)) {
        closeMenu();
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // 2. Sticky Header Shadow & Back to Top Visibility
  const backBtn = document.querySelector('.back-top');
  const updateScrollUI = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 16);
    if (backBtn) backBtn.classList.toggle('visible', y > 260);
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Automatic Copyright Year
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = currentYear;
  });

  // 4. Image Fallback Placeholder (keeps layout neat if an image file is missing)
  const applyPlaceholder = (img) => {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';

    const fileName = (img.getAttribute('src') || '').split('/').pop();
    const shell = document.createElement('div');
    shell.className = 'image-placeholder';

    const title = document.createElement('span');
    title.className = 'placeholder-note';
    title.textContent = 'Gambar belum tersedia';

    const caption = document.createElement('small');
    caption.textContent = fileName
      ? `Tambahkan file: assets/images/${fileName}`
      : img.getAttribute('alt') || 'Masukkan gambar pada folder assets/images';

    shell.append(title, caption);

    const parent = img.parentNode;
    if (parent) {
      if (parent.hasAttribute && parent.hasAttribute('data-lightbox')) {
        parent.classList.add('is-placeholder');
        parent.disabled = true;
        parent.removeAttribute('data-lightbox');
      }
      parent.replaceChild(shell, img);
    }
  };

  document.querySelectorAll('img').forEach((img) => {
    if (img.closest('.lightbox')) return;
    img.addEventListener('error', () => applyPlaceholder(img), { once: true });
    if (img.complete && img.naturalWidth === 0) {
      applyPlaceholder(img);
    }
  });

  // 5. Project Screenshot Lightbox
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      if (!img || !lightbox || !lightboxImg) return;

      lastTrigger = trigger;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || 'Screenshot proyek';

      const captionText = trigger.dataset.caption || img.alt || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = captionText;
        lightboxCaption.hidden = !captionText;
      }

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lightbox-close')?.focus();
    });
  });

  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  // 6. Copy-to-Clipboard for Contact Details
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const originalText = btn.textContent;
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      if (resetTimer) {
        window.clearTimeout(resetTimer);
        resetTimer = null;
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement('textarea');
          temp.value = value;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        btn.classList.add('copied');
        btn.textContent = 'Tersalin';
      } catch {
        btn.classList.remove('copied');
        btn.textContent = 'Gagal salin';
      }

      resetTimer = window.setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = originalText;
        resetTimer = null;
      }, 1800);
    });
  });

  // 7. Subtle Scroll Reveal (respects reduced motion)
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('in-view'));
    }
  }
});
