// ===================================
// MENU HAMBURGUER
// ===================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Abrir/Fechar menu
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fechar menu ao clicar fora dele
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===================================
// NAVEGAÇÃO ATIVA - OTIMIZADO
// ===================================
const sections = document.querySelectorAll('section[id]');
let tickingNav = false;

function destacarLinkAtivo() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    if (!tickingNav) {
        window.requestAnimationFrame(() => {
            destacarLinkAtivo();
            tickingNav = false;
        });
        tickingNav = true;
    }
}, { passive: true });

// ===================================
// HEADER COM SOMBRA AO ROLAR
// ===================================
const header = document.querySelector('.header');
const btnTopo = document.getElementById('btnTopo');
let tickingScroll = false;

function atualizarElementosScroll() {
    const scrollY = window.scrollY;
    
    // Header shadow
    if (scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Botão topo
    if (scrollY > 500) {
        btnTopo.classList.add('visible');
    } else {
        btnTopo.classList.remove('visible');
    }
}

window.addEventListener('scroll', () => {
    if (!tickingScroll) {
        window.requestAnimationFrame(() => {
            atualizarElementosScroll();
            tickingScroll = false;
        });
        tickingScroll = true;
    }
}, { passive: true });

btnTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// ANIMAÇÕES AO ROLAR (SCROLL REVEAL) - OTIMIZADO
// ===================================
const elementosAnimados = document.querySelectorAll('.sobre-card, .cardapio-item, .info-item, .contato-btn');

// Usar requestIdleCallback para não bloquear thread principal
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        const observador = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observador.unobserve(entry.target); // Para de observar após animar
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px' // Carrega antes de entrar na viewport
        });

        elementosAnimados.forEach(elemento => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = 'all 0.6s ease';
            observador.observe(elemento);
        });
    });
} else {
    // Fallback para navegadores antigos
    elementosAnimados.forEach(elemento => {
        elemento.style.opacity = '1';
        elemento.style.transform = 'translateY(0)';
    });
}

// ===================================
// SMOOTH SCROLL PARA ÂNCORAS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMAÇÃO DO HERO SCROLL
// ===================================
const heroScroll = document.querySelector('.hero-scroll');

if (heroScroll) {
    heroScroll.addEventListener('click', () => {
        const sobreSection = document.getElementById('sobre');
        if (sobreSection) {
            const headerHeight = header.offsetHeight;
            window.scrollTo({
                top: sobreSection.offsetTop - headerHeight,
                behavior: 'smooth'
            });
        }
    });
}

// ===================================
// LOADING INICIAL (removido para carregamento mais rápido)
// ===================================
// Performance: Removida animação de fade-in inicial para renderização imediata

// ===================================
// PARALLAX SUAVE NO HERO - OTIMIZADO
// ===================================
const hero = document.querySelector('.hero');
let ticking = false;

if (hero) {
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const parallax = scrolled * 0.5;
                hero.style.backgroundPositionY = `${parallax}px`;
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ===================================
// CONSOLE LOG - INFORMAÇÕES DO SITE
// ===================================
console.log('%c🍕 Pizzaria da Cici', 'color: #e74c3c; font-size: 24px; font-weight: bold;');
console.log('%cSite desenvolvido com ❤️', 'color: #f39c12; font-size: 14px;');
console.log('%cTecnologias: HTML5, CSS3, JavaScript (Vanilla)', 'color: #2c3e50; font-size: 12px;');