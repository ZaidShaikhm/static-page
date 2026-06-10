document.addEventListener('DOMContentLoaded', () => {
    const skillBars = document.querySelectorAll('.skill-bar span');
    skillBars.forEach((bar, index) => {
        const width = bar.style.width || '0%';
        const delay = index * 120;
        setTimeout(() => {
            bar.style.transition = 'width 0.8s ease';
            bar.style.width = width;
        }, delay);
    });
});
