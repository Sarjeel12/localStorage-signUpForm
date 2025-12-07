// // localStorage Login



// var userObj = [];


// function setData() {
//     var users = localStorage.getItem("USERDATA");
//     console.log(users);
//     console.log(JSON.parse(users));
//     userObj = JSON.parse(users) || [];
// }
// setData();


// function logIn() {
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
//         var selectedIndex;
//         for (var i = 0; i < userObj.length; i++) {
//             console.log(userObj[i]["email"]);
//             if (userObj[i]["email"] == email) {
//                 userExist = true;
//                 selectedIndex = i;
//                 break;
//             }
//         }
//         if (userExist == true) {
//             if (userObj[selectedIndex]["password"] == password) {
//                 alert("login success")
//             }
//         }
//         else {
//             alert("invalid password")
//         }
//         // if (userExist == true) {
//         //     alert("User already Exists");
//         // } else {
//         //     userObj.push({
//         //         email: email,
//         //         password: password,
//         //     });
//         //     alert("Singup Success");
//         //     localStorage.setItem("UserData", JSON.stringify(userObj))
//         //     email.value = "";
//         //     password.value = "";
//         // }
//     }
// }


var userObj = [];

function setData() {
    var users = localStorage.getItem("USERDATA");
    userObj = JSON.parse(users) || [];
}
setData();



function logIn() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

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

    var user = userObj.find(user => user.email === email);

    if (!user) {
        alert("User does not exist! Please Sign Up first.");
        return;
    }

    if (user.password === password) {
        console.log("Logged in User Email : " + email);
        console.log("Logged in User Password : " + password);

        // Save logged in user in localStorage for dashboard
        localStorage.setItem("LOGGEDIN_USER", JSON.stringify(user));

        alert("Login Success ✅");

        // Redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Password ❌");
    }
}