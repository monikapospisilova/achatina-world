document.addEventListener("DOMContentLoaded", function () {

    const menuIcons = {
        "index.html": "bi-house-door",
        "species.html": "bi-book",
        "care.html": "bi-heart",
        "terrarium.html": "bi-flower1",
        "food.html": "bi-basket",
        "gallery.html": "bi-images",
        "form.html": "bi-clipboard-data"
    };

    const links = document.querySelectorAll(".site-navbar .nav-link");

    links.forEach(function (link) {

        const href = link.getAttribute("href");
        const iconName = menuIcons[href];

        if (iconName) {

            const icon = document.createElement("i");

            icon.className = "bi " + iconName + " me-1";
            icon.setAttribute("aria-hidden", "true");

            link.prepend(icon);

        }

    });

});
