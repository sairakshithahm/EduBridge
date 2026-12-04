

const form = document.getElementById("interestForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const subject = document.getElementById("subject").value;

    alert("Thank you, " + name + "! Your interest in " + subject + " has been added.");

    form.reset();
});
