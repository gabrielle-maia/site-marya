// Ampliação das fotos
const viewer = document.querySelector('#viewer');
const big = document.querySelector('#big');

document.querySelectorAll('[data-zoom]').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');

    const open = () => {
        big.src = img.src;
        big.alt = img.alt;
        viewer.showModal();
    };

    img.addEventListener('click', open);
    img.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
        }
    });
});

document.querySelector('#close').onclick = () => viewer.close();
viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
});

// Mensagem surpresa e animação dos 22 corações
document.querySelector('#love').onclick = () => {
    document.querySelector('#surprise').classList.remove('hidden');
    document.querySelector('#love').setAttribute('aria-expanded', 'true');

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    for (let i = 0; i < 22; i++) {
        const h = document.createElement('span');
        h.className = 'heart';
        h.textContent = '♡';
        h.style.left = Math.random() * 95 + 'vw';
        h.style.bottom = '0';
        h.style.fontSize = 16 + Math.random() * 28 + 'px';
        h.style.animationDelay = Math.random() * .7 + 's';
        document.body.append(h);
        setTimeout(() => h.remove(), 3300);
    }
};
