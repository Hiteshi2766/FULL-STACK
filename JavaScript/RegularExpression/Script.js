const Form1 = document.getElementById("form1");

Form1.addEventListener("submit", () => {
const formData = new FormData(Form1);

// Use of If-Else statement to validate the full name input
        console.log(/^[a-zA-Z]+$/.test(nm) ? "Valid" : "Invalid");

    });


