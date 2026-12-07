$(document).ready(() => {

    // Load navbar
    $("#header-placeholder").load("/templates/header.tmpl.html", () => {

        // Highlight current page
        const path = window.location.pathname.split("/")[1] || "home";

        $("[data-nav]").removeClass("active");
        $(`[data-nav="${path}"]`).addClass("active");

    });

    // Load footer
    $("#footer-placeholder").load("/templates/footer.tmpl.html");

});
