document.getElementById("registrationForm").addEventListener("submit", function(event) {
    if (!this.checkValidity()) {
        event.preventDefault(); // Prevent form submission if validation fails
        alert("Por favor completa el formulario correctamente.");
    }
});