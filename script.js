// Get the elements from the page
var form = document.getElementById("colorForm");
var input = document.getElementById("colorInput");
var heading = document.getElementById("heading");
var message = document.getElementById("message");

// Run this function when the form is submitted
form.addEventListener("submit", function (event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Read the color the user typed (remove extra spaces)
    var color = input.value.trim();

    // Check that the user typed something
    if (color === "") {
        message.textContent = "Please enter a color.";
        return;
    }

    // Check that the browser recognizes it as a valid color
    if (!CSS.supports("color", color)) {
        message.textContent = "\"" + color + "\" is not a valid color. Try again.";
        return;
    }

    // Change the text color of the heading
    heading.style.color = color;
    message.textContent = "The heading color is now " + color + ".";
});
