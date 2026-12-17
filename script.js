
const billingToggle = document.getElementById("billingToggle");

const priceElements = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

let yearly = false;

// Monthly / Yearly Toggle
billingToggle.addEventListener("click", function() {

    yearly = !yearly;

    billingToggle.classList.toggle("active", yearly);

    billingToggle.setAttribute(
        "aria-pressed",
        yearly.toString()
    );

    priceElements.forEach(function(price, index) {

        const monthlyPrice = price.dataset.monthly;
        const yearlyPrice = price.dataset.yearly;

        if (yearly) {
            price.innerHTML = "$" + yearlyPrice + "<span>/month</span>";
            billingNotes[index].textContent =
                "Billed yearly ($" + (Number(yearlyPrice) * 12) + "/year)";
        } else {
            price.innerHTML = "$" + monthlyPrice + "<span>/month</span>";
            billingNotes[index].textContent = "Billed monthly";
        }

    });

});

// Choose Plan Buttons
const chooseButtons = document.querySelectorAll(".choose-button");

chooseButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = button.parentElement.querySelector("h2").textContent;

        alert("You selected the " + planName + " plan!");

    });

});
