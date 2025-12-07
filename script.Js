// // localStorage signUp

// var userObj = [];


// function setData() {
//     var users = localStorage.getItem("USERDATA");
//     console.log(users);
//     console.log(JSON.parse(users));
//     userObj = JSON.parse(users) || [];
// }
// setData();


// function signUp() {
//     var email = document.getElementById("email").value;
//     var password = document.getElementById("password").value;


//     if (email === "" || password === "") {
//         // alert("Email & password connot be empty");
//         Toastify({
//             text: "Plz enter email & Pass",
//             duration: 3000,

//             close: true,
//             gravity: "top", // `top` or `bottom`
//             position: "left", // `left`, `center` or `right`
//             stopOnFocus: true, // Prevents dismissing of toast on hover
//             style: {
//                 background: "linear-gradient(to right, #00b09b, red)",
//             },
//             onClick: function () { } // Callback after click
//         }).showToast();
//     }
//     else {
//         var userExist = false;
//         for (var i = 0; i < userObj.length; i++) {
//             console.log(userObj[i]["email"]);
//             if (userObj[i]["email"] == email) {
//                 userExist = true;
//                 break;
//             }
//         }
//         if (userExist == true) {
//             alert("User already Exists");
//         } else {
//             userObj.push({
//                 email: email,
//                 password: password,
//             });
//             alert("Singup Success");
//             localStorage.setItem("UserData", JSON.stringify(userObj))
//             email.value = "";
//             password.value = "";
//         }
//     }
// }

// localStorage signUp

var userObj = [];

function setData() {
    var users = localStorage.getItem("USERDATA");
    userObj = JSON.parse(users) || [];
}
setData();

function signUp() {
    var emailEl = document.getElementById("email");
    var passEl = document.getElementById("password");

    var email = emailEl.value;
    var password = passEl.value;

    if (email === "" || password === "") {
        Toastify({
            text: "Plz enter email & Pass",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "left",
            stopOnFocus: true,
            style: { background: "linear-gradient(to right, #00b09b, red)" }
        }).showToast();
        return;
    }

    var userExist = userObj.some(user => user.email === email);

    if (userExist) {
        alert("User already exists!");
    } else {
        userObj.push({ email, password });
        localStorage.setItem("USERDATA", JSON.stringify(userObj));

        alert("Signup Success ✅");
        console.log("Email : " + email);
        console.log("Password : " + password);

        emailEl.value = "";
        passEl.value = "";
    }
}