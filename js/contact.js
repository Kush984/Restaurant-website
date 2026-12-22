
// 1. Selecting contact form fields
let name_ = document.getElementById("name");
let email = document.getElementById("email");
let message = document.getElementById("message");
let sendbutton = document.getElementById("sendMsg");
let response = document.getElementById("formResponse");

// 2. Handling the send message button
sendbutton.addEventListener("click", () => {

    // 2.1 Check if fields are empty
    if (name_.value.trim() === "" || email.value.trim() === "" || message.value.trim() === ""){
        response.textContent = "Please fill all the fields";
        return;
    }

    // 2.2 Validate email
    if (!email.checkValidity()){
        response.textContent = "Please enter a valid email";
        return;
    }

    // 2.3 Display success message
    response.textContent = "Thank you " + name_.value + "! Your message has been received.";

    // 2.4 Clear fields
    name_.value = "";
    email.value = "";
    message.value = "";
});
