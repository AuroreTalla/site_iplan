const navigationBar = document.getElementById("main-navigation");

const navbarThemeSections = document.querySelectorAll(
    ".navbar-theme-section"
);

const navbarThemeObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            const activeNavbarTheme =
                entry.target.dataset.navbarTheme;

            navigationBar.classList.remove(
                "main-navigation--dark",
                "main-navigation--light",
                "main-navigation--blue"
            );

            navigationBar.classList.add(
                `main-navigation--${activeNavbarTheme}`
            );

        });

    },
    {
        rootMargin: "-10% 0px -70% 0px",
        threshold: 0
    }
);


navbarThemeSections.forEach((section) => {
    navbarThemeObserver.observe(section);
});