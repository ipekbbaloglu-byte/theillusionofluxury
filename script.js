
// =========================================
// THE ILLUSION OF LUXURY
// GLOBAL JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // SHARED REFLECTION INTERACTION

    const choices =
        document.querySelectorAll(".choice");

    const response =
        document.getElementById("response");


    const messages = {

        yes:
            "Perhaps your desire comes from craftsmanship, " +
            "personal taste or the object itself. " +
            "What makes it meaningful to you?",

        no:
            "Perhaps the label carries part of the value " +
            "you desire. Consider how recognition and " +
            "social status influence your choices.",

        unsure:
            "Desire is rarely simple. Personal taste, " +
            "advertising, identity and social expectations " +
            "can all shape what we want."

    };


    if (choices.length > 0 && response) {

        choices.forEach(function (button) {

            button.setAttribute(
                "aria-pressed",
                "false"
            );


            button.addEventListener("click", function () {

                choices.forEach(function (item) {

                    item.classList.remove("active");

                    item.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });


                button.classList.add("active");

                button.setAttribute(
                    "aria-pressed",
                    "true"
                );


                const selectedChoice =
                    button.dataset.choice;


                response.textContent =
                    messages[selectedChoice] || "";

            });

        });

    }


    // KEYBOARD ACCESSIBILITY FOR DETAILS

    const detailsElements =
        document.querySelectorAll("details");


    detailsElements.forEach(function (details) {

        details.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && details.open) {

                details.open = false;

                const summary =
                    details.querySelector("summary");

                if (summary) {

                    summary.focus();

                }

            }

        });

    });

});

