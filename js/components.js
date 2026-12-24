/* ==========================================================================
   Shared Layout Components — Navbar, Footer, Back to Top, Lightbox
   Compatible with root pages and nested /project-detail/ pages (GitHub Pages)
   ========================================================================== */

(() => {
  const path = window.location.pathname.replace(/\\/g, '/');
  const inDetail = path.includes('/project-detail/');
  const base = inDetail ? '../' : '';

  const navLinks = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'skills.html', label: 'Skills' },
    { href: 'projects.html', label: 'Projects' },
    { href: 'experience.html', label: 'Experience' },
    { href: 'learning.html', label: 'Learning Journey' },
    { href: 'contact.html', label: 'Contact' }
  ];

  // Resolve current page filename safely (handles root `/` and `/repo-name/`)
  const rawPage = path.split('/').filter(Boolean).pop() || 'index.html';
  const currentPage = rawPage.endsWith('.html') ? rawPage : 'index.html';

  const isActive = (href) => {
    if (inDetail) return href === 'projects.html';
    return href === currentPage;
  };

  // Inject Skip Link for keyboard accessibility
  if (!document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#main-content';
    skip.textContent = 'Lewati ke konten utama';
    document.body.prepend(skip);
  }

  // Inject Sticky Navbar
  const header = document.querySelector('[data-site-header]');
  if (header) {
    header.innerHTML = `
      <div class="container navbar">
        <button
          class="nav-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="main-navigation"
          aria-label="Buka menu navigasi"
        >☰</button>
        <nav class="nav-menu" id="main-navigation" aria-label="Navigasi utama">
          ${navLinks
            .map(({ href, label }) => {
              const active = isActive(href);
              return `<a class="nav-link${active ? ' active' : ''}" href="${base}${href}"${
                active ? ' aria-current="page"' : ''
              }>${label}</a>`;
            })
            .join('')}
        </nav>
      </div>
    `;
  }

  // Inject Footer
  const footer = document.querySelector('[data-site-footer]');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-inner">
        <p class="footer-copy">© <span data-year></span> Intan Nur Annisa · Personal Portfolio</p>
        <nav class="footer-nav" aria-label="Navigasi footer">
          <a href="${base}about.html">About</a>
          <a href="${base}skills.html">Skills</a>
          <a href="${base}projects.html">Projects</a>
          <a href="${base}experience.html">Experience</a>
          <a href="${base}learning.html">Learning Journey</a>
          <a href="${base}contact.html">Contact</a>
        </nav>
      </div>
    `;
  }

  // Inject Back to Top Button
  if (!document.querySelector('.back-top')) {
    const backBtn = document.createElement('button');
    backBtn.className = 'back-top';
    backBtn.type = 'button';
    backBtn.setAttribute('aria-label', 'Kembali ke atas');
    backBtn.innerHTML = '↑';
    document.body.appendChild(backBtn);
  }

  // Inject Lightbox Modal
  if (!document.querySelector('.lightbox')) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Pratinjau gambar proyek');
    lb.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Tutup pratinjau gambar">×</button>
      <img src="" alt="">
      <p class="lightbox-caption" hidden></p>
    `;
    document.body.appendChild(lb);
  }
})();
