const textElements = document.querySelectorAll(".typewriter");

function typeText(element, text, speed) {
    let i = 0;
    element.textContent = "";

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

textElements.forEach((element) => {
    const originalText = element.textContent;
    typeText(element, originalText, 40);
});