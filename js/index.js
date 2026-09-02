/* =========================================================
   CHARGEMENT DES COMPOSANTS
   ========================================================= */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("🚀 Initialisation du site IPLANS...");

    try {

        /* =================================================
           CHARGEMENT NAVBAR
        ================================================= */

        await loadComponent(
            "navbar",
            "../composants/navbar.html"
        );

        console.log("✅ Navbar chargée");


        /* =================================================
           CHARGEMENT FOOTER
        ================================================= */

        await loadComponent(
            "footer",
            "../composants/footer.html"
        );

        console.log("✅ Footer chargé");


        /* =================================================
           CHARGEMENT FLOAT BUTTON
        ================================================= */

        await loadComponent(
            "float-button",
            "../composants/float_button.html"
        );

        console.log("✅ Float button chargé");


        /* =================================================
           INITIALISATION DE LA TRADUCTION
           IMPORTANT :
           Les composants doivent être chargés AVANT.
        ================================================= */

        if (typeof initTranslation === "function") {

            initTranslation();

            console.log("🌍 Traduction initialisée");

        } else {

            console.error(
                "❌ initTranslation() est introuvable."
            );

        }


        /* =================================================
           NAVIGATION ACTIVE
        ================================================= */

        initActiveNavigation();


        /* =================================================
           INITIALISATION DU MENU NAVBAR
        ================================================= */

        initNavbar();


        /* =================================================
           INITIALISATION DU FLOAT BUTTON
        ================================================= */

        initFloatButton();


        console.log("✅ Site IPLANS entièrement initialisé");

    } catch (error) {

        console.error(
            "❌ Erreur lors de l'initialisation du site :",
            error
        );

    }

});


/* =========================================================
   CHARGER UN COMPOSANT HTML
   ========================================================= */

async function loadComponent(elementId, filePath) {

    const container = document.getElementById(elementId);

    if (!container) {

        console.warn(
            `⚠️ Élément #${elementId} introuvable`
        );

        return;

    }

    try {

        const response = await fetch(filePath);

        if (!response.ok) {

            throw new Error(
                `Impossible de charger ${filePath} (${response.status})`
            );

        }

        const html = await response.text();

        container.innerHTML = html;

    } catch (error) {

        console.error(
            `❌ Erreur chargement ${filePath} :`,
            error
        );

    }
}


/* =========================================================
   NAVIGATION ACTIVE
   ========================================================= */

function initActiveNavigation() {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";


    const navigationLinks =
        document.querySelectorAll(
            ".main-navigation__link"
        );


    navigationLinks.forEach(link => {

        const href =
            link.getAttribute("href");

        if (!href) return;


        /*
         * On récupère uniquement le nom du fichier.
         *
         * Exemple :
         * ../pages/about.html
         * devient :
         * about.html
         */

        const linkPage =
            href.split("/").pop().split("#")[0];


        /*
         * Cas particulier de l'accueil
         */

        const isHome =
            (currentPage === "" || currentPage === "index.html")
            &&
            (linkPage === "" || linkPage === "index.html");


        if (isHome || linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.classList.remove("active");

            link.removeAttribute(
                "aria-current"
            );

        }

    });

}


/* =========================================================
   NAVBAR
   ========================================================= */

function initNavbar() {

    const navbar =
        document.querySelector(".main-navigation");

    if (!navbar) {

        console.warn(
            "⚠️ .main-navigation introuvable"
        );

        return;

    }


    /* =====================================================
       SCROLL NAVBAR
       ===================================================== */

    updateNavbarOnScroll();


    window.addEventListener(
        "scroll",
        updateNavbarOnScroll,
        { passive: true }
    );


    /* =====================================================
       MENU MOBILE
       ===================================================== */

    const menuButton =
        document.querySelector(
            ".main-navigation__toggle"
        );

    const menu =
        document.querySelector(
            ".main-navigation__menu"
        );


    if (menuButton && menu) {

        menuButton.addEventListener(
            "click",
            () => {

                const isOpen =
                    navbar.classList.toggle("is-open");

                menuButton.setAttribute(
                    "aria-expanded",
                    isOpen
                );

            }
        );


        /*
         * Fermer le menu mobile après
         * avoir cliqué sur un lien.
         */

        menu
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        navbar.classList.remove(
                            "is-open"
                        );

                        menuButton.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                );

            });

    }

}


/* =========================================================
   APPARENCE NAVBAR AU SCROLL
   ========================================================= */

function updateNavbarOnScroll() {

    const navbar =
        document.querySelector(".main-navigation");

    if (!navbar) return;


    if (window.scrollY > 50) {

        navbar.classList.add("is-scrolled");

    } else {

        navbar.classList.remove("is-scrolled");

    }

}


/* =========================================================
   FLOAT BUTTON
   ========================================================= */

function initFloatButton() {

    const floatButton =
        document.querySelector(
            ".float-button"
        );

    if (!floatButton) {

        console.warn(
            "⚠️ .float-button introuvable"
        );

        return;

    }


    /*
     * Afficher / masquer le bouton
     * selon la position dans la page.
     */

    updateFloatButton();


    window.addEventListener(
        "scroll",
        updateFloatButton,
        { passive: true }
    );


    /*
     * Retour en haut
     */

    const button =
        floatButton.querySelector(
            "a, button"
        );


    if (button) {

        button.addEventListener(
            "click",
            event => {

                const href =
                    button.getAttribute("href");


                /*
                 * Si c'est un bouton ou un lien
                 * vers #top, on remonte en haut.
                 */

                if (
                    button.tagName === "BUTTON"
                    ||
                    href === "#top"
                    ||
                    href === "#"
                ) {

                    event.preventDefault();

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                }

            }
        );

    }

}


/* =========================================================
   AFFICHAGE DU FLOAT BUTTON
   ========================================================= */

function updateFloatButton() {

    const floatButton =
        document.querySelector(
            ".float-button"
        );

    if (!floatButton) return;


    if (window.scrollY > 300) {

        floatButton.classList.add("is-visible");

    } else {

        floatButton.classList.remove("is-visible");

    }

}