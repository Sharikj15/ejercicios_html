document.getElementById("choice").addEventListener("change", function() {
    const value = this.value;
    const additionalFields = document.getElementById("camposAdicionales");

    additionalFields.innerHTML = ""; 

    if (value === "books") {
        additionalFields.innerHTML = '<label for="author">Author:</label><input type="text" id="author" name="author">';
    } else if (value === "movies") {
        additionalFields.innerHTML = '<label for="director">Director:</label><input type="text" id="director" name="director">';
    }
});