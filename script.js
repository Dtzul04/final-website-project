function changeBackground() {
    $("body").css("background-color", "#f0f8ff");
}

$(document).ready(function () {
    $("#fadeBtn").click(function () {
        $("#effectText").fadeToggle();
    });

    $("#colorBtn").click(function () {
        changeBackground();
    });

    $("#toggleBio").click(function () {
        $("#bioSection").slideToggle();
    });
});
