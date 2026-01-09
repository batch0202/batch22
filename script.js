function login() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var msg = document.getElementById("msg");

    if(email === "" || password === "") {
        msg.innerHTML = "Please fill all fields";
        msg.style.color = "red";
    } else {
        msg.innerHTML = "Login Successful";
        msg.style.color = "green";
    }
}
