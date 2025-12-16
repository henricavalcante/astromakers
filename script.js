// Menu Toggle para dispositivos móveis
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Toggle menu mobile
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animação do botão hamburguer
    menuToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Animação de scroll suave já está configurada no CSS (scroll-behavior: smooth)

// Adicionar classe aos elementos quando entram na viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observar cards e elementos para animação
const animateElements = document.querySelectorAll('.card, .activity-card, .contact-item, .purpose-item, .purpose-highlight');
animateElements.forEach(element => {
    observer.observe(element);
});

// Adicionar estilos de animação dinamicamente
const style = document.createElement('style');
style.textContent = `
    .card, .activity-card, .contact-item, .purpose-item, .purpose-highlight {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .card.animate, .activity-card.animate, .contact-item.animate, .purpose-item.animate, .purpose-highlight.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Elementos para parallax
const header = document.querySelector('.header');
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const stars = document.querySelector('.stars');
const profilePlaceholder = document.querySelector('.profile-placeholder');
const aboutText = document.querySelector('.about-text');
const purposeItems = document.querySelectorAll('.purpose-item');
const missionCards = document.querySelectorAll('.card');
const activityCards = document.querySelectorAll('.activity-card');

let lastScroll = 0;
let ticking = false;

// Função de parallax otimizada com requestAnimationFrame
function parallaxScroll() {
    const scrollPosition = window.pageYOffset;

    // Header shadow
    if (scrollPosition > 100) {
        header.style.boxShadow = '0 2px 20px rgba(102, 126, 234, 0.3)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(102, 126, 234, 0.1)';
    }

    // Hero parallax (movimento mais lento)
    if (hero && scrollPosition < hero.offsetHeight) {
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }

    // Estrelas parallax (movimento mais rápido que o hero)
    if (stars && scrollPosition < hero.offsetHeight) {
        stars.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }

    // Hero content parallax (movimento reverso para criar profundidade)
    if (heroContent && scrollPosition < hero.offsetHeight) {
        heroContent.style.transform = `translateY(${scrollPosition * -0.2}px)`;
        heroContent.style.opacity = 1 - scrollPosition / 600;
    }

    // Profile image parallax
    if (profilePlaceholder) {
        const profileSection = profilePlaceholder.closest('.about');
        if (profileSection) {
            const rect = profileSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * 0.1;
                profilePlaceholder.style.transform = `translateY(${offset}px) scale(1)`;
            }
        }
    }

    // About text parallax (movimento oposto ao profile)
    if (aboutText) {
        const aboutSection = aboutText.closest('.about');
        if (aboutSection) {
            const rect = aboutSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * -0.05;
                aboutText.style.transform = `translateY(${offset}px)`;
            }
        }
    }

    // Purpose items parallax (cada um com velocidade diferente)
    purposeItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.05 + (index * 0.02);
            const offset = (window.innerHeight - rect.top) * speed;
            if (!item.classList.contains('animate')) return;
            item.style.transform = `translateY(${-offset}px)`;
        }
    });

    // Mission cards parallax alternado
    missionCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const direction = index % 2 === 0 ? 1 : -1;
            const offset = (window.innerHeight - rect.top) * 0.03 * direction;
            if (!card.classList.contains('animate')) return;
            card.style.transform = `translateY(${-offset}px)`;
        }
    });

    // Activity cards parallax em ondas
    activityCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.02 + (index % 3) * 0.015;
            const offset = (window.innerHeight - rect.top) * speed;
            if (!card.classList.contains('animate')) return;
            card.style.transform = `translateY(${-offset}px)`;
        }
    });

    // Planetas parallax - movimento mais lento em diferentes camadas
    const planets = document.querySelectorAll('.space-planet');
    planets.forEach((planet, index) => {
        const rect = planet.getBoundingClientRect();
        if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
            const speed = 0.15 + (index % 3) * 0.1;
            const offset = scrollPosition * speed;
            const currentTransform = planet.style.animation || '';
            planet.style.transform = `translateY(${offset}px)`;
        }
    });

    // Nebulosas parallax - movimento muito lento
    const nebulas = document.querySelectorAll('.space-nebula');
    nebulas.forEach((nebula, index) => {
        const rect = nebula.getBoundingClientRect();
        if (rect.top < window.innerHeight + 300 && rect.bottom > -300) {
            const speed = 0.05 + (index % 2) * 0.03;
            const offset = scrollPosition * speed;
            nebula.style.transform = `translateY(${offset}px) scale(1)`;
        }
    });

    lastScroll = scrollPosition;
    ticking = false;
}

// Event listener otimizado com requestAnimationFrame
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(parallaxScroll);
        ticking = true;
    }
});

// Criar planetas com diferentes características
function createPlanets() {
    const body = document.body;
    const sections = document.querySelectorAll('section');

    const planetColors = [
        { primary: '#ff6b6b', secondary: '#ee5a6f', name: 'mars' },
        { primary: '#4ecdc4', secondary: '#44a5a0', name: 'neptune' },
        { primary: '#f093fb', secondary: '#f5576c', name: 'pink' },
        { primary: '#667eea', secondary: '#764ba2', name: 'blue' },
        { primary: '#feca57', secondary: '#ff9ff3', name: 'yellow' },
        { primary: '#48dbfb', secondary: '#0abde3', name: 'cyan' }
    ];

    sections.forEach((section, sectionIndex) => {
        if (sectionIndex === 0) return; // Pular hero section

        const numberOfPlanets = Math.floor(Math.random() * 2) + 1;

        for (let i = 0; i < numberOfPlanets; i++) {
            const planet = document.createElement('div');
            const size = Math.random() * 100 + 50;
            const colorSet = planetColors[Math.floor(Math.random() * planetColors.length)];
            const leftPosition = Math.random() * 100;
            const animationDelay = Math.random() * 5;

            planet.className = `space-planet planet-${colorSet.name}`;
            planet.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: radial-gradient(circle at 30% 30%, ${colorSet.primary}, ${colorSet.secondary});
                left: ${leftPosition}%;
                top: ${Math.random() * 80 + 10}%;
                opacity: ${Math.random() * 0.3 + 0.2};
                box-shadow:
                    inset -10px -10px 40px rgba(0,0,0,0.3),
                    0 0 ${size}px rgba(${parseInt(colorSet.primary.slice(1,3), 16)}, ${parseInt(colorSet.primary.slice(3,5), 16)}, ${parseInt(colorSet.primary.slice(5,7), 16)}, 0.4);
                animation: floatPlanet ${15 + Math.random() * 10}s ease-in-out infinite ${animationDelay}s;
                z-index: 0;
                pointer-events: none;
            `;

            // Adicionar anéis para alguns planetas
            if (Math.random() > 0.6) {
                const ring = document.createElement('div');
                ring.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%) rotateX(75deg);
                    width: ${size * 1.8}px;
                    height: ${size * 1.8}px;
                    border: ${size * 0.1}px solid ${colorSet.primary};
                    border-radius: 50%;
                    opacity: 0.4;
                `;
                planet.appendChild(ring);
            }

            section.style.position = 'relative';
            section.style.overflow = 'hidden';
            section.appendChild(planet);
        }
    });
}

// Criar estrelas cadentes
function createShootingStars() {
    const body = document.body;

    setInterval(() => {
        // Probabilidade menor (15% a cada 8 segundos)
        if (Math.random() > 0.85) {
            const shootingStar = document.createElement('div');
            const startX = Math.random() * 100;
            const startY = Math.random() * 40;

            // Variar a direção da estrela cadente
            const angle = -35 - Math.random() * 20; // Entre -35° e -55°
            const distance = 350 + Math.random() * 150; // Entre 350px e 500px
            const duration = 1.5 + Math.random() * 1; // Entre 1.5s e 2.5s

            // Calcular o deslocamento baseado no ângulo
            const radians = (angle * Math.PI) / 180;
            const deltaX = Math.cos(radians) * distance;
            const deltaY = Math.sin(radians) * distance;

            shootingStar.className = 'shooting-star';
            shootingStar.style.cssText = `
                position: fixed;
                width: 3px;
                height: 3px;
                background: white;
                border-radius: 50%;
                left: ${startX}%;
                top: ${startY}%;
                box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.8),
                           0 0 20px 4px rgba(102, 126, 234, 0.5);
                z-index: 9999;
                pointer-events: none;
                --angle: ${angle}deg;
                --deltaX: ${deltaX}px;
                --deltaY: ${deltaY}px;
                animation: shootingStar ${duration}s ease-out forwards;
            `;

            body.appendChild(shootingStar);

            setTimeout(() => {
                shootingStar.remove();
            }, duration * 1000);
        }
    }, 8000); // A cada 8 segundos ao invés de 3
}

// Criar nebulosas/nuvens espaciais
function createNebulas() {
    const sections = document.querySelectorAll('section');

    sections.forEach((section, index) => {
        if (index === 0 || index === 1) return;

        const nebula = document.createElement('div');
        const colors = [
            'rgba(102, 126, 234, 0.15)',
            'rgba(240, 147, 251, 0.15)',
            'rgba(255, 107, 107, 0.1)',
            'rgba(78, 205, 196, 0.1)'
        ];

        nebula.className = 'space-nebula';
        nebula.style.cssText = `
            position: absolute;
            width: ${300 + Math.random() * 400}px;
            height: ${200 + Math.random() * 300}px;
            background: radial-gradient(ellipse at center, ${colors[Math.floor(Math.random() * colors.length)]}, transparent);
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            border-radius: 50%;
            filter: blur(60px);
            opacity: 0.6;
            animation: nebulaDrift ${20 + Math.random() * 15}s ease-in-out infinite;
            z-index: 0;
            pointer-events: none;
        `;

        section.style.position = 'relative';
        section.appendChild(nebula);
    });
}

// Definir constelações reais com suas estrelas
const constellations = {
    cruzeiro: {
        name: 'Cruzeiro do Sul',
        stars: [
            { x: 15, y: 20, size: 4, name: 'Acrux' },      // Estrela da base
            { x: 20, y: 35, size: 3.5, name: 'Mimosa' },   // Estrela esquerda
            { x: 25, y: 50, size: 3, name: 'Gacrux' },     // Estrela do topo
            { x: 30, y: 35, size: 3, name: 'Delta' },      // Estrela direita
            { x: 22, y: 42, size: 2.5, name: 'Epsilon' }   // Estrela central
        ],
        connections: [[0,1], [1,2], [2,3], [3,0], [1,4], [3,4]]
    },
    orion: {
        name: 'Órion',
        stars: [
            { x: 75, y: 25, size: 3.5, name: 'Betelgeuse' },
            { x: 85, y: 25, size: 3.5, name: 'Bellatrix' },
            { x: 78, y: 35, size: 3, name: 'Alnitak' },
            { x: 80, y: 35, size: 3, name: 'Alnilam' },
            { x: 82, y: 35, size: 3, name: 'Mintaka' },
            { x: 75, y: 45, size: 3, name: 'Saiph' },
            { x: 85, y: 45, size: 4, name: 'Rigel' }
        ],
        connections: [[0,1], [0,3], [0,5], [1,4], [1,6], [2,3], [3,4], [5,6]]
    },
    ursaMaior: {
        name: 'Ursa Maior',
        stars: [
            { x: 45, y: 15, size: 3.5, name: 'Dubhe' },
            { x: 50, y: 18, size: 3.5, name: 'Merak' },
            { x: 52, y: 22, size: 3, name: 'Phecda' },
            { x: 55, y: 24, size: 3, name: 'Megrez' },
            { x: 60, y: 23, size: 3, name: 'Alioth' },
            { x: 65, y: 20, size: 3, name: 'Mizar' },
            { x: 68, y: 18, size: 3, name: 'Alkaid' }
        ],
        connections: [[0,1], [1,2], [2,3], [3,4], [4,5], [5,6]]
    },
    escorpiao: {
        name: 'Escorpião',
        stars: [
            { x: 10, y: 60, size: 4, name: 'Antares' },
            { x: 15, y: 58, size: 3, name: 'Tau' },
            { x: 18, y: 62, size: 3, name: 'Delta' },
            { x: 20, y: 68, size: 2.5, name: 'Theta' },
            { x: 22, y: 75, size: 2.5, name: 'Kappa' },
            { x: 26, y: 80, size: 2.5, name: 'Lambda' },
            { x: 32, y: 82, size: 2, name: 'Upsilon' }
        ],
        connections: [[0,1], [1,2], [2,3], [3,4], [4,5], [5,6]]
    },
    cassiopeia: {
        name: 'Cassiopeia',
        stars: [
            { x: 50, y: 70, size: 3.5, name: 'Schedar' },
            { x: 55, y: 65, size: 3, name: 'Caph' },
            { x: 60, y: 70, size: 3.5, name: 'Gamma' },
            { x: 65, y: 65, size: 3, name: 'Ruchbah' },
            { x: 70, y: 70, size: 3, name: 'Segin' }
        ],
        connections: [[0,1], [1,2], [2,3], [3,4]]
    },
    triangulo: {
        name: 'Triângulo Austral',
        stars: [
            { x: 38, y: 80, size: 3, name: 'Atria' },
            { x: 42, y: 88, size: 2.5, name: 'Beta' },
            { x: 48, y: 85, size: 2.5, name: 'Gamma' }
        ],
        connections: [[0,1], [1,2], [2,0]]
    }
};

// Criar constelações com estrelas conectadas
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const heroHeight = document.querySelector('.hero').offsetHeight;
    const heroWidth = document.querySelector('.hero').offsetWidth;

    // Criar constelações
    Object.values(constellations).forEach(constellation => {
        const constellationGroup = document.createElement('div');
        constellationGroup.className = 'constellation';
        constellationGroup.setAttribute('data-constellation', constellation.name);
        constellationGroup.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            pointer-events: none;
        `;

        // Adicionar label da constelação
        const label = document.createElement('div');
        label.className = 'constellation-label';
        const avgX = constellation.stars.reduce((sum, s) => sum + s.x, 0) / constellation.stars.length;
        const avgY = constellation.stars.reduce((sum, s) => sum + s.y, 0) / constellation.stars.length;
        label.textContent = constellation.name;
        label.style.cssText = `
            position: absolute;
            left: ${avgX}%;
            top: ${avgY - 8}%;
            transform: translate(-50%, -50%);
            color: rgba(255, 255, 255, 0.6);
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            text-shadow: 0 0 10px rgba(0, 0, 0, 0.8);
            z-index: 10;
        `;
        constellationGroup.appendChild(label);

        // Criar SVG para as linhas de conexão
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            pointer-events: none;
            z-index: 0;
        `;

        // Desenhar linhas de conexão
        constellation.connections.forEach(([start, end]) => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', `${constellation.stars[start].x}%`);
            line.setAttribute('y1', `${constellation.stars[start].y}%`);
            line.setAttribute('x2', `${constellation.stars[end].x}%`);
            line.setAttribute('y2', `${constellation.stars[end].y}%`);
            line.setAttribute('stroke', 'rgba(255, 255, 255, 0.3)');
            line.setAttribute('stroke-width', '1');
            line.classList.add('constellation-line');
            svg.appendChild(line);
        });

        constellationGroup.appendChild(svg);

        // Mostrar label ao passar mouse sobre a constelação
        constellationGroup.addEventListener('mouseenter', () => {
            label.style.opacity = '1';
        });
        constellationGroup.addEventListener('mouseleave', () => {
            label.style.opacity = '0';
        });

        // Criar estrelas da constelação
        constellation.stars.forEach((starData, index) => {
            const star = document.createElement('div');
            // Estrelas maiores recebem classe especial
            const isMainStar = starData.size >= 3.5;
            star.className = isMainStar ? 'constellation-star main-star' : 'constellation-star';
            star.setAttribute('data-name', starData.name);
            star.style.cssText = `
                position: absolute;
                width: ${starData.size}px;
                height: ${starData.size}px;
                background: white;
                border-radius: 50%;
                left: ${starData.x}%;
                top: ${starData.y}%;
                transform: translate(-50%, -50%);
                box-shadow:
                    0 0 ${starData.size * 2}px rgba(255, 255, 255, 0.8),
                    0 0 ${starData.size * 4}px rgba(102, 126, 234, 0.6),
                    0 0 ${starData.size * 6}px rgba(240, 147, 251, 0.4);
                animation: twinkle ${3 + Math.random() * 2}s infinite ${isMainStar ? ', pulseStar 4s ease-in-out infinite' : ''};
                z-index: 1;
            `;

            // Adicionar tooltip com nome da estrela
            const tooltip = document.createElement('div');
            tooltip.className = 'star-tooltip';
            tooltip.textContent = starData.name;
            tooltip.style.cssText = `
                position: absolute;
                bottom: 120%;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 10px;
                white-space: nowrap;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s;
                z-index: 2;
            `;
            star.appendChild(tooltip);

            // Mostrar nome ao passar o mouse
            star.addEventListener('mouseenter', () => {
                tooltip.style.opacity = '1';
            });
            star.addEventListener('mouseleave', () => {
                tooltip.style.opacity = '0';
            });

            constellationGroup.appendChild(star);
        });

        starsContainer.appendChild(constellationGroup);
    });

    // Adicionar estrelas de fundo aleatórias
    const numberOfStars = 150;
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 2 + 0.5;

        star.className = 'background-star';
        star.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.6 + 0.2};
            animation: twinkle ${Math.random() * 4 + 2}s infinite;
            box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, 0.3);
        `;
        starsContainer.appendChild(star);
    }
}

// Adicionar animação de piscar das estrelas e flutuação
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }

    .constellation {
        transition: all 0.3s ease;
    }

    .constellation:hover .constellation-line {
        stroke: rgba(102, 126, 234, 0.7) !important;
        stroke-width: 2 !important;
        filter: drop-shadow(0 0 4px rgba(102, 126, 234, 0.8));
    }

    .constellation:hover .constellation-star {
        transform: translate(-50%, -50%) scale(1.3) !important;
    }

    .constellation-star {
        cursor: pointer;
        transition: transform 0.3s ease;
        pointer-events: auto !important;
    }

    .constellation-line {
        transition: all 0.3s ease;
    }

    @keyframes pulseStar {
        0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            box-shadow:
                0 0 8px rgba(255, 255, 255, 0.8),
                0 0 16px rgba(102, 126, 234, 0.6),
                0 0 24px rgba(240, 147, 251, 0.4);
        }
        50% {
            transform: translate(-50%, -50%) scale(1.15);
            box-shadow:
                0 0 12px rgba(255, 255, 255, 1),
                0 0 24px rgba(102, 126, 234, 0.8),
                0 0 36px rgba(240, 147, 251, 0.6);
        }
    }

    .main-star {
        filter: brightness(1.2);
    }

    @keyframes float {
        0%, 100% {
            transform: translateY(0px) translateX(0px);
        }
        25% {
            transform: translateY(-10px) translateX(5px);
        }
        50% {
            transform: translateY(-5px) translateX(10px);
        }
        75% {
            transform: translateY(-15px) translateX(-5px);
        }
    }

    @keyframes floatPlanet {
        0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
        }
        25% {
            transform: translateY(-30px) translateX(20px) rotate(5deg);
        }
        50% {
            transform: translateY(-15px) translateX(40px) rotate(10deg);
        }
        75% {
            transform: translateY(-40px) translateX(-10px) rotate(-5deg);
        }
    }

    @keyframes shootingStar {
        0% {
            transform: translate(0, 0) rotate(var(--angle, -45deg));
            opacity: 1;
        }
        70% {
            opacity: 1;
        }
        100% {
            transform: translate(var(--deltaX, 400px), var(--deltaY, 400px)) rotate(var(--angle, -45deg));
            opacity: 0;
        }
    }

    .shooting-star::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 120px;
        height: 2px;
        background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.3) 50%, rgba(255, 255, 255, 0.9) 100%);
        transform-origin: right center;
        transform: translate(-100%, -50%);
        box-shadow: 0 0 6px rgba(102, 126, 234, 0.6), 0 0 10px rgba(240, 147, 251, 0.3);
        filter: blur(0.5px);
    }

    .shooting-star::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, white, transparent);
        transform: translate(-50%, -50%);
        border-radius: 50%;
        opacity: 0.6;
    }

    @keyframes nebulaDrift {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.4;
        }
        25% {
            transform: translate(30px, -20px) scale(1.1);
            opacity: 0.6;
        }
        50% {
            transform: translate(-20px, 40px) scale(0.9);
            opacity: 0.5;
        }
        75% {
            transform: translate(-40px, -30px) scale(1.05);
            opacity: 0.7;
        }
    }
`;
document.head.appendChild(twinkleStyle);

// Criar estrelas e elementos espaciais quando a página carregar
window.addEventListener('load', () => {
    createStars();
    createPlanets();
    createNebulas();
    createShootingStars();
});

// Mouse parallax - movimento sutil seguindo o mouse
let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function mouseParallax() {
    // Suavizar o movimento
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    // Aplicar parallax do mouse ao hero content
    if (heroContent && window.pageYOffset < hero.offsetHeight) {
        const translateX = currentX * 20;
        const translateY = currentY * 20;
        heroContent.style.transform = `
            translateY(${window.pageYOffset * -0.2 + translateY}px)
            translateX(${translateX}px)
        `;
    }

    // Aplicar parallax do mouse às estrelas
    if (stars && window.pageYOffset < hero.offsetHeight) {
        const translateX = currentX * -10;
        const translateY = currentY * -10;
        stars.style.transform = `
            translateY(${window.pageYOffset * 0.3 + translateY}px)
            translateX(${translateX}px)
        `;
    }

    // Aplicar parallax do mouse ao profile
    if (profilePlaceholder) {
        const profileSection = profilePlaceholder.closest('.about');
        if (profileSection) {
            const rect = profileSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * 0.1;
                const mouseOffsetX = currentX * 15;
                const mouseOffsetY = currentY * 15;
                profilePlaceholder.style.transform = `
                    translateY(${offset + mouseOffsetY}px)
                    translateX(${mouseOffsetX}px)
                    scale(1)
                `;
            }
        }
    }

    requestAnimationFrame(mouseParallax);
}

// Iniciar mouse parallax
mouseParallax();

console.log('🔭 Astromakers - Site carregado com sucesso!');
console.log('🌟 Explorando o universo desde Natal/RN');
console.log('✨ Efeitos de parallax ativados!');
console.log('🪐 Planetas, estrelas e nebulosas criados!');
console.log('⭐ Constelações reais mapeadas:');
console.log('   - Cruzeiro do Sul (símbolo brasileiro!)');
console.log('   - Órion (o caçador)');
console.log('   - Ursa Maior (a grande ursa)');
console.log('   - Escorpião');
console.log('   - Cassiopeia (a rainha)');
console.log('   - Triângulo Austral');
console.log('💫 Passe o mouse sobre as estrelas para ver seus nomes!');
console.log('🌠 Estrelas cadentes com física realista aparecem ocasionalmente!');
