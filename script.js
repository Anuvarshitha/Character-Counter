const textArea = document.getElementById("message");
const counter = document.getElementById("counter");
const warning = document.getElementById("warning");

const maxChars = 200;

textArea.addEventListener("input", function () {
    let currentLength = textArea.value.length;

    // Update counter
    counter.textContent = `${currentLength} / ${maxChars} characters`;

    // If user exceeds limit (should not happen with maxlength)
    if (currentLength > maxChars) {
        textArea.value = textArea.value.substring(0, maxChars);
        warning.textContent = "Character limit reached!";
    } else {
        warning.textContent = "";
    }
});
