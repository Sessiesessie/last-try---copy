/* script.js */
/* GSAP + ScrollTrigger initialization + modal + menu + image handling */

/*document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger);
    
    initColorChanger();
    initAnimations();
    initNavigation();
    initBackToTop();
    initBookPreviewModal();
    });
    
    function initColorChanger() {
    const colorSections = document.querySelectorAll('[data-bgcolor]');
    
    colorSections.forEach((section, index) => {
    const prevBg = index === 0 ? '' : colorSections[index - 1].dataset.bgcolor;
    const prevText = index === 0 ? '' : colorSections[index - 1].dataset.textcolor;
    
    ```
    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => {
        gsap.to('body', { backgroundColor: section.dataset.bgcolor, color: section.dataset.textcolor, duration: 0.8, ease: "power2.inOut" });
        updateNavbarColor(section.dataset.bgcolor);
      },
      onLeaveBack: () => {
        gsap.to('body', { backgroundColor: prevBg || '#0f172a', color: prevText || '#e2e8f0', duration: 0.8, ease: "power2.inOut" });
        updateNavbarColor(prevBg || '#0f172a');
      }
    });
    ```
    
    });
    }
    
    function updateNavbarColor(bgColor) {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (bgColor) {
    try {
    const rgba = hexToRgba(bgColor, 0.9);
    navbar.style.backgroundColor = rgba;
    } catch (e) {
    navbar.style.backgroundColor = 'rgba(15,23,42,0.9)';
    }
    }
    }
    
    function hexToRgba(hex, alpha) {
    if (!hex || hex[0] !== '#') throw Error('hex required');
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    function initAnimations() {
    // elements with data-scroll animate in
    gsap.utils.toArray('[data-scroll]').forEach(el => {
    gsap.from(el, {
    scrollTrigger: {
    trigger: el,
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: "power2.out"
    });
    });
    
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
    scrollTrigger: { trigger: item, start: "top 85%", toggleActions: "play none none reverse" },
    x: -120,
    opacity: 0,
    duration: 0.9,
    delay: i * 0.12,
    ease: "power2.out",
    onComplete: () => item.classList.add('visible')
    });
    });
    
    gsap.utils.toArray('.book-card').forEach((card, i) => {
    gsap.from(card, {
    scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
    y: 120,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.08,
    ease: "power2.out",
    onComplete: () => card.classList.add('visible')
    });
    });
    
    gsap.utils.toArray('.ministry-card').forEach((card, i) => {
    gsap.from(card, {
    scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
    y: 120,
    opacity: 0,
    duration: 0.9,
    delay: i*0.09,
    ease: "power2.out",
    onComplete: () => card.classList.add('visible')
    });
    });
    
    gsap.from('.greek-highlight', { scrollTrigger: { trigger: '.greek-highlight', start: "top 85%" }, y: 100, opacity: 0, duration: 1, ease: "power2.out", onComplete: () => document.querySelector('.greek-highlight')?.classList.add('visible') });
    gsap.from('.contact-info', { scrollTrigger: { trigger: '.contact-info', start: "top 85%" }, x: -100, opacity: 0, duration: 1, ease: "power2.out", onComplete: () => document.querySelector('.contact-info')?.classList.add('visible') });
    gsap.from('.contact-visual', { scrollTrigger: { trigger: '.contact-visual', start: "top 85%" }, x: 100, opacity: 0, duration: 1, ease: "power2.out", onComplete: () => document.querySelector('.contact-visual')?.classList.add('visible') });
    }
    

    function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    }
}
    ```
      const bars = document.querySelectorAll('.bar');
      if (navMenu.classList.contains('active')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(7px,-6px)';
      } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      }
    });
    
    // close when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        const bars = document.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      });
    });
    ```
    
    
    function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop') || document.querySelector('.back-to-top');
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) backToTopButton.classList.add('show');
    else backToTopButton.classList.remove('show');
    });
    
    backToTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
    
    function initBookPreviewModal() {
    const modal = document.getElementById('bookModal');
    const modalClose = document.getElementById('modalClose') || document.getElementById('modalClose') /* fallback */;
    /*const modalCover = document.getElementById('modalCover');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    
    document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
    const cover = btn.dataset.cover || '';
    const title = btn.dataset.title || '';
    const desc = btn.dataset.desc || '';
    if (modal && modalCover && modalTitle && modalDesc) {
    modalCover.src = cover;
    modalCover.alt = title;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    }
    });
    });
    
    // close modal - close button
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    document.getElementById('modalClose')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') closeModal(); });
    
    // also close via the modal "×" built in index.html
    document.getElementById('modalClose') || document.getElementById('modalClose'); // noop if not present
    document.getElementById('modalClose');
    // close when clicking outside content
    document.getElementById('bookModal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('bookModal')) closeModal();
    });
    
    // close helper
    function closeModal() {
    const modalEl = document.getElementById('bookModal');
    if (!modalEl) return;
    modalEl.style.display = 'none';
    document.body.style.overflow = '';
    }
    
    // close via ESC
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
    }
    
    /* Refresh ScrollTrigger on resize */
    /*window.addEventListener('resize', () => ScrollTrigger.refresh());
    } */

    /*document.addEventListener('DOMContentLoaded', function() {
        gsap.registerPlugin(ScrollTrigger);
    
        initColorChanger();
        initAnimations();
        initNavigation();
        initBackToTop();
        initBookPreviewModal();
    });
    
    /* -------------------- COLOR CHANGER -------------------- */
   /* function initColorChanger() {
        const colorSections = document.querySelectorAll('[data-bgcolor]');
    
        colorSections.forEach((section, index) => {
            const prevBg = index === 0 ? '' : colorSections[index - 1].dataset.bgcolor;
            const prevText = index === 0 ? '' : colorSections[index - 1].dataset.textcolor;
    
            ScrollTrigger.create({
                trigger: section,
                start: "top 50%",
                end: "bottom 50%",
                onEnter: () => {
                    gsap.to('body', {
                        backgroundColor: section.dataset.bgcolor,
                        color: section.dataset.textcolor,
                        duration: 0.8,
                        ease: "power2.inOut"
                    });
                    updateNavbarColor(section.dataset.bgcolor);
                },
                onLeaveBack: () => {
                    gsap.to('body', {
                        backgroundColor: prevBg || '#0f172a',
                        color: prevText || '#e2e8f0',
                        duration: 0.8,
                        ease: "power2.inOut"
                    });
                    updateNavbarColor(prevBg || '#0f172a');
                }
            });
        });
    }
    
    function updateNavbarColor(bgColor) {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
    
        try {
            navbar.style.backgroundColor = hexToRgba(bgColor, 0.9);
        } catch(e) {
            navbar.style.backgroundColor = 'rgba(15,23,42,0.9)';
        }
    }
    
    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    /* -------------------- ANIMATIONS -------------------- */
   /* function initAnimations() {
        gsap.utils.toArray('[data-scroll]').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.9,
                ease: "power2.out"
            });
        });
    
        gsap.utils.toArray('.book-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%"
                },
                y: 120,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.08,
                ease: "power2.out"
            });
        });
    }
    
    /* -------------------- NAVIGATION -------------------- */
    /*function initNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
    
        if (!hamburger || !navMenu) return;
    
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
    
            const bars = document.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px,-6px)';
            } else {
                bars[0].style.transform = '';
                bars[1].style.opacity = '1';
                bars[2].style.transform = '';
            }
        });
    
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
    
                const bars = document.querySelectorAll('.bar');
                bars[0].style.transform = '';
                bars[1].style.opacity = '1';
                bars[2].style.transform = '';
            });
        });
    }
    
    /* -------------------- BACK TO TOP -------------------- */
   /* function initBackToTop() {
        const btn = document.querySelector('.back-to-top');
        if (!btn) return;
    
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) btn.classList.add('show');
            else btn.classList.remove('show');
        });
    
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    /* -------------------- MODAL -------------------- */
    /*function initBookPreviewModal() {
        const modal = document.getElementById('bookModal');
        const modalCover = document.getElementById('modalCover');
        const modalTitle = document.getElementById('modalTitle');
        const modalDesc = document.getElementById('modalDesc');
    
        document.querySelectorAll('.preview-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                modalCover.src = btn.dataset.cover;
                modalTitle.textContent = btn.dataset.title;
                modalDesc.textContent = btn.dataset.desc;
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });
    
        document.getElementById('modalClose')?.addEventListener('click', closeModal);
    
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    
        function closeModal() {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }
    */








    document.addEventListener('DOMContentLoaded', function () {
        gsap.registerPlugin(ScrollTrigger);
    
        initColorChanger();
        initAnimations();
        initParallaxBooks();
        initNavigation();
        initBackToTop();
        initBookPreviewModal();
    });
    
    /* -------------------------------------------------------------
       COLOR CHANGER (Background + Text + Navbar Smooth Transition)
    -------------------------------------------------------------- */
    function initColorChanger() {
        const sections = document.querySelectorAll('[data-bgcolor]');
    
        sections.forEach((section, i) => {
            const previousSection = sections[i - 1];
    
            ScrollTrigger.create({
                trigger: section,
                start: "top 60%",
                end: "bottom 40%",
                onEnter: () => {
                    applyColors(section);
                },
                onLeaveBack: () => {
                    applyColors(previousSection || sections[0]);
                }
            });
        });
    }
    
    function applyColors(section) {
        const bg = section.dataset.bgcolor;
        const text = section.dataset.textcolor;
    
        gsap.to("body", {
            backgroundColor: bg,
            color: text,
            duration: 0.8,
            ease: "power2.inOut"
        });
    
        const navbar = document.querySelector(".navbar");
        if (navbar) {
            gsap.to(navbar, {
                backgroundColor: hexToRgba(bg, 0.95),
                duration: 0.6,
                ease: "power2.inOut"
            });
        }
    }
    
    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    /* -------------------------------------------------------------
       PAGE ANIMATIONS
    -------------------------------------------------------------- */
    function initAnimations() {
        gsap.utils.toArray("[data-scroll]").forEach((el) => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });
        });
    }
    
    /* -------------------------------------------------------------
       PARALLAX EFFECT ON BOOK CARDS
    -------------------------------------------------------------- */
    function initParallaxBooks() {
        const cards = document.querySelectorAll(".book-card");
    
        cards.forEach((card) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                    scrub: true
                },
                y: 80,
                opacity: 0,
                ease: "power1.out"
            });
    
            // Floating parallax hover effect
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
    
                gsap.to(card, {
                    rotateY: x * 0.03,
                    rotateX: -y * 0.03,
                    duration: 0.3
                });
            });
    
            card.addEventListener("mouseleave", () => {
                gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.4 });
            });
        });
    }
    
    /* -------------------------------------------------------------
       NAVIGATION + SCROLL SPY
    -------------------------------------------------------------- */
    function initNavigation() {
        const hamburger = document.getElementById("hamburger");
        const menu = document.getElementById("nav-menu");
        const links = document.querySelectorAll(".nav-link");
    
        if (!hamburger || !menu) return;
    
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            menu.classList.toggle("active");
        });
    
        links.forEach((link) => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                menu.classList.remove("active");
            });
        });
    
        // Scroll spy — highlight active section
        links.forEach((link) => {
            const target = document.querySelector(link.getAttribute("href"));
    
            ScrollTrigger.create({
                trigger: target,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveLink(link),
                onEnterBack: () => setActiveLink(link)
            });
        });
    
        function setActiveLink(activeLink) {
            links.forEach((l) => l.classList.remove("active"));
            activeLink.classList.add("active");
        }
    
        // Auto close menu when scrolling
        window.addEventListener("scroll", () => {
            hamburger.classList.remove("active");
            menu.classList.remove("active");
        });
    }
    
    /* -------------------------------------------------------------
       BACK TO TOP BUTTON
    -------------------------------------------------------------- */
    function initBackToTop() {
        const btn = document.querySelector(".back-to-top");
        if (!btn) return;
    
        window.addEventListener("scroll", () => {
            btn.classList.toggle("show", window.scrollY > 600);
        });
    
        btn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
    
    /* -------------------------------------------------------------
       BOOK MODAL
    -------------------------------------------------------------- */
    function initBookPreviewModal() {
        const modal = document.getElementById("bookModal");
        const cover = document.getElementById("modalCover");
        const title = document.getElementById("modalTitle");
        const desc = document.getElementById("modalDesc");
    
        document.querySelectorAll(".preview-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                cover.src = btn.dataset.cover;
                title.textContent = btn.dataset.title;
                desc.textContent = btn.dataset.desc;
                modal.style.display = "flex";
                document.body.style.overflow = "hidden";
            });
        });
    
        document.getElementById("modalClose")?.addEventListener("click", closeModal);
    
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    
        function closeModal() {
            modal.style.display = "none";
            document.body.style.overflow = "";
        }
    }
    