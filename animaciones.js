document.addEventListener('DOMContentLoaded', function () {
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    document.querySelectorAll('.btn-more, .blog-link').forEach(btn => {
        const icon = btn.querySelector('i');
        if (!icon) return;
        btn.addEventListener('mouseenter', () => icon.style.transform = 'translateX(5px)');
        btn.addEventListener('mouseleave', () => icon.style.transform = 'translateX(0)');
    });
});