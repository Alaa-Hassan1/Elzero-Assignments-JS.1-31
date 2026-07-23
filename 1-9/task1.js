/*
    Code One will not work because it runs before
    the HTML element with id "el" is created.
    document.getElementById("el") returns null,
    so trying to access .style causes an error.
*/