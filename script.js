document.getElementById('year').textContent = new Date().getFullYear();

    // Header com fundo sólido ao rolar
    const hdr = document.querySelector('header');
    function syncHeader() {
      hdr.classList.toggle('scrolled', window.scrollY > 30);
    }
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();

    // Menu Mobile deslizante + fechamento garantido ao clicar fora
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const backdrop = document.getElementById('menu-backdrop');
    const closeButton = document.getElementById('menu-close');

    function setMenu(open, restore = false) {
      mobileNav.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      mobileNav.inert = !open;
      mobileNav.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      if (open) {
        closeButton.focus();
      } else if (restore) {
        menuToggle.focus();
      }
    }

    function closeMenu() {
      setMenu(false, true);
    }

    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenu(!mobileNav.classList.contains('open'), true);
    });

    closeButton.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    // Garantia dupla: fecha ao clicar/tocar em qualquer lugar fora da gaveta do menu
    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (!mobileNav.classList.contains('open')) return;
      if (e.key === 'Escape') closeMenu();
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });

    // Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach((el) => revealObserver.observe(el));

    // FAQ Acordeão
    document.querySelectorAll('.faq-trigger').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const isOpen = item.getAttribute('data-open') === 'true';
        document.querySelectorAll('.faq-item').forEach((otherItem) => {
          otherItem.setAttribute('data-open', 'false');
        });
        item.setAttribute('data-open', isOpen ? 'false' : 'true');
      });
    });

    // Lightbox da Galeria da Estrutura
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    document.querySelectorAll('#estrutura figure').forEach((fig) => {
      fig.addEventListener('click', () => {
        const img = fig.querySelector('img');
        const caption = fig.querySelector('figcaption');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption ? caption.textContent : img.alt;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
