(function () {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
    const capas = [['.color1', 0.05], ['.color2', 0.1], ['.color3', 0.15], ['.color4', 0.2]];

    window.addEventListener('scroll', () => {
        if (reducir.matches) return;
        const scrollPosition = window.scrollY;
        // requestAnimationFrame para suavizar el scroll
        requestAnimationFrame(() => {
            capas.forEach(([selector, factor]) => {
                const el = document.querySelector(selector);
                if (el) el.style.transform = `translateY(${scrollPosition * factor}px)`;
            });
        });
    });
})();
