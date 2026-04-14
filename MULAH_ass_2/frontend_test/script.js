function checkPhone() {
    let code = document.getElementById("countryCode").value;
    let phone = document.getElementById("phone").value;
    let error = document.getElementById("error");

    error.innerText = "";

    if (!/^\d+$/.test(phone)) {
        error.innerText = "Only numbers allowed";
        return;
    }

    let fullNumber = code + phone;

    if (fullNumber === "+60173527250") {
        localStorage.setItem("phone", fullNumber);
        window.location.href = "page2.html";
    } else {
        error.innerText = "Invalid number";
    }
}

function submitForm() {
    let name = document.getElementById("name").value;
    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;
    let email = document.getElementById("email").value;
    let noEmail = document.getElementById("no_email").checked;

    let valid = true;

    // Reset errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("bdayError").innerText = "";
    document.getElementById("emailError").innerText = "";

    // Name validation
    if (name === "") {
        document.getElementById("nameError").innerHTML = "<i>*Please insert a name.</i>";
        valid = false;
    }

    // Birthday validation
    if (day === "" || month === "" || year === "") {
        document.getElementById("bdayError").innerHTML = "<i>*Please insert your birthday.</i>";
        valid = false;
    }

    // Email validation ONLY if checkbox is NOT checked
    if (!noEmail && email === "") {
        document.getElementById("emailError").innerHTML = "<i>*Please insert a valid email.</i>";
        valid = false;
    }

    if (valid) {
        localStorage.setItem("name", name);
        localStorage.setItem("birthday", `${day}/${month}/${year}`);

        // Store email conditionally
        if (!noEmail) {
            localStorage.setItem("email", email);
        } else {
            localStorage.setItem("email", "N/A");
        }

        window.location.href = "page3.html";
    }
}

// Disable email input when checkbox is checked
document.addEventListener("DOMContentLoaded", function () {
    let checkbox = document.getElementById("no_email");
    let emailInput = document.getElementById("email");

    if (checkbox) {
        checkbox.addEventListener("change", function () {
            emailInput.disabled = this.checked;

            if (this.checked) {
                emailInput.value = "";
                document.getElementById("emailError").innerText = "";
            }
        });
    }
});