document.addEventListener('DOMContentLoaded', () => {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    const links = document.querySelectorAll('nav a');
    const sections = Array.from(document.querySelectorAll('section[id]'));

    const setActive = () => {
        let current = 'home';
        sections.forEach((section) => {
            const top = window.scrollY + 140;
            if (top >= section.offsetTop) current = section.id;
        });
        links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    };

    window.addEventListener('scroll', setActive);
    setActive();
});
