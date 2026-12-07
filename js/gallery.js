document.addEventListener("DOMContentLoaded", function () {

    const galleryModal = document.getElementById("galleryModal");
    const modalImage = document.getElementById("galleryModalImage");
    const modalTitle = document.getElementById("galleryModalTitle");

    galleryModal.addEventListener("show.bs.modal", function (event) {

        const button = event.relatedTarget;

        const image = button.getAttribute("data-image");
        const title = button.getAttribute("data-title");

        modalImage.src = image;
        modalImage.alt = title;
        modalTitle.textContent = title;

    });

});
