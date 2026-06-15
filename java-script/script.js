// ===== ATTENDRE QUE LE DOM SOIT CHARGÉ =====
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('🎨 Site Glassmorphism chargé !');
    console.log('✨ Toutes les fonctionnalités activées');
    
    // Initialisation
    initNavigation();
    initMobileMenu();
    initScrollEffects();
    animateSkillBars();
    initSectionButtons();
    initCardHoverEffects();
    
});


// ===== FONCTION 1 : NAVIGATION ENTRE SECTIONS =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            changeSection(targetSection);
            updateActiveNav(this);
            
            // Fermer le menu mobile si ouvert
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.classList.contains('mobile-active')) {
                navMenu.classList.remove('mobile-active');
                document.querySelector('.mobile-menu-btn').classList.remove('active');
            }
        });
    });
}


// ===== FONCTION 2 : CHANGER DE SECTION (EFFET FONDU) =====
function changeSection(targetId) {
    const sections = document.querySelectorAll('.content-section');
    const targetSection = document.getElementById(targetId);
    
    // Masquer toutes les sections
    sections.forEach(section => {
        if (section.classList.contains('active')) {
            section.style.animation = 'fadeOut 0.3s ease';
            
            setTimeout(() => {
                section.classList.remove('active');
                section.style.animation = '';
            }, 300);
        }
    });
    
    // Afficher la section cible
    setTimeout(() => {
        targetSection.classList.add('active');
        targetSection.style.animation = 'fadeIn 0.6s ease forwards';
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, 350);
}


// ===== FONCTION 3 : METTRE À JOUR LE MENU ACTIF =====
function updateActiveNav(clickedLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    clickedLink.classList.add('active');
}


// ===== FONCTION 4 : MENU MOBILE (HAMBURGER) =====
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Toggle du menu mobile
            navMenu.classList.toggle('mobile-active');
            this.classList.toggle('active');
            
            // Animation du bouton hamburger
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fermer le menu en cliquant en dehors
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                if (navMenu.classList.contains('mobile-active')) {
                    navMenu.classList.remove('mobile-active');
                    menuBtn.classList.remove('active');
                    
                    const spans = menuBtn.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
        
        // Fermer le menu après un clic sur un lien
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 968) {
                    navMenu.classList.remove('mobile-active');
                    menuBtn.classList.remove('active');
                    
                    const spans = menuBtn.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    }
}


// ===== FONCTION 5 : EFFETS AU SCROLL =====
function initScrollEffects() {
    const nav = document.querySelector('.glass-nav');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(255, 255, 255, 0.15)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.1)';
        }
    });
}


// ===== FONCTION 6 : ANIMATION DES BARRES DE COMPÉTENCES =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}


// ===== FONCTION 7 : GESTION DES BOUTONS "DÉCOUVRIR MON PROFIL" =====
function initSectionButtons() {
    const sectionButtons = document.querySelectorAll('[data-section]');

    sectionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.tagName === 'A' && this.hasAttribute('data-section')) {
                e.preventDefault();
                const targetSection = this.getAttribute('data-section');
                changeSection(targetSection);
                
                const correspondingNavLink = document.querySelector(`.nav-link[data-section="${targetSection}"]`);
                if (correspondingNavLink) {
                    updateActiveNav(correspondingNavLink);
                }
            }
        });
    });
}


// ===== FONCTION 8 : ANIMATION AU HOVER DES CARTES =====
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}


// ===== FONCTION 9 : GESTION DE L'HISTORIQUE DU NAVIGATEUR =====
window.addEventListener('popstate', function(e) {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
        changeSection(hash);
        const correspondingNavLink = document.querySelector(`.nav-link[data-section="${hash}"]`);
        if (correspondingNavLink) {
            updateActiveNav(correspondingNavLink);
        }
    }
});


// ===== FONCTION 10 : ANIMATION CSS POUR LE FADE OUT =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);


// ===== FONCTION 11 : DÉTECTION SECTION ACTIVE AU CHARGEMENT =====
window.addEventListener('load', function() {
    const hash = window.location.hash.replace('#', '');
    if (hash && hash !== 'accueil') {
        changeSection(hash);
        const correspondingNavLink = document.querySelector(`.nav-link[data-section="${hash}"]`);
        if (correspondingNavLink) {
            updateActiveNav(correspondingNavLink);
        }
    }
});


// ===== BOUTON RETOUR EN HAUT =====
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.setAttribute('id', 'back-to-top');
    button.setAttribute('title', 'Retour en haut');
    
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
        button.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
        button.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
    });
}

createBackToTopButton();


// ===== LOG FINAL =====
console.log('✅ Toutes les fonctionnalités sont chargées !');
console.log('🎯 Navigation fluide activée');
console.log('💫 Animations glassmorphism opérationnelles');
console.log('📱 Menu mobile fonctionnel');