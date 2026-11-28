
const form = document.getElementById("appointmentForm");
const message = document.getElementById("message");
const date = document.getElementById("date");

// Prevent past dates
date.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (form.checkValidity()) {
        message.textContent = "Appointment booked successfully!";
        form.reset();
        date.min = new Date().toISOString().split("T")[0];
    } else {
        form.reportValidity();
    }

});
