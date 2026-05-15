"use strict";
/// <reference types="jquery" />
const loginUrl = "http://localhost:60659/api/User";
var Login;
(function (Login) {
    class LoginPage {
        // LOGIN METHOD
        loginUser() {
            let username = $("#username").val().trim();
            let password = $("#password").val().trim();
            // VALIDATION
            if (username === "") {
                alert("Please enter username");
                return;
            }
            if (password === "") {
                alert("Please enter password");
                return;
            }
            $.ajax({
                url: loginUrl,
                type: "GET",
                success: function (res) {
                    console.log(res);
                    if (!res || res.length === 0) {
                        alert("User not found!");
                        clearForm();
                        return;
                    }
                    // FIND USER
                    let user = res.find((userd) => userd.UserName == username && userd.UserPassword == password);
                    console.log(user);
                    // INVALID USER
                    if (!user) {
                        alert("Invalid Credentials!");
                        clearForm();
                        return;
                    }
                    // STORE SESSION
                    sessionStorage.setItem("username", user.UserName);
                    sessionStorage.setItem("userid", user.UserID.toString());
                    // STORE USER TYPE
                    sessionStorage.setItem("usertype", user.TypeId.toString());
                    // REDIRECT BASED ON USER TYPE
                    if (user.TypeId == 3) {
                        alert("Instructor Login Successful");
                        window.location.href = "./Instructor.html";
                    }
                    else if (user.TypeId == 2) {
                        alert("Admin Login Successful");
                        window.location.href = "./Admin.html";
                    }
                    else {
                        alert("User Login Successful");
                        window.location.href = "./Home.html";
                    }
                },
                error: function () {
                    alert("Error while logging in!");
                },
            });
        }
    }
    Login.LoginPage = LoginPage;
})(Login || (Login = {}));
// CLEAR FORM
function clearForm() {
    $("#username").val("");
    $("#password").val("");
}
// OBJECT
let obj = new Login.LoginPage();
