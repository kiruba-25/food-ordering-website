document.getElementById("loginBtn")
.addEventListener("click", () => {

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "" || password === ""){

        alert("Please fill all fields");
        return;
    }

    localStorage.setItem(
        "username",
        username
    );

    localStorage.setItem(
        "password",
        password
    );

    alert("Login Successful");

    window.location.href =
    "profile.html";

});