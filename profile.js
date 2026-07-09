let username =
localStorage.getItem("username");

let password =
localStorage.getItem("password");

if(!username){

    window.location.href =
    "login.html";
}

document.getElementById("profileData")
.innerHTML = `

<div class="card p-4">

    <h4>User Name : ${username}</h4>

    <h4>Password : ********</h4>

</div>

`;

document.getElementById("logoutBtn")
.addEventListener("click", () => {

    localStorage.removeItem("username");
    localStorage.removeItem("password");

    alert("Logged Out");

    window.location.href =
    "login.html";

});