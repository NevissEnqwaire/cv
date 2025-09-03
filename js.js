document.addEventListener("DOMContentLoaded", () => {
    const details = document.querySelectorAll("details");

    details.forEach((el) => {
        el.addEventListener("toggle", () => {
            if (el.open) {
                details.forEach((other) => {
                    if (other !== el) {
                        other.removeAttribute("open");
                    }
                });
            }
        });
    });
});