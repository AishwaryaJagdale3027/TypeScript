"use strict";
/// <reference types="jquery" />
const apiUrl = "http://localhost:60659/api/User";
var SignUp;
(function (SignUp) {
    class SignUpPage {
        registerUser() {
            // Get values from form
            let username = $("#fullname").val().trim();
            let useremail = $("#email").val().trim();
            let userpass = $("#password").val().trim();
            let userconfirmpass = $("#confirm-password").val().trim();
            // Get selected radio button value (UserType)
            let typeId = Number($("input[name='usertype']:checked").val());
            // Validation: empty fields
            if (!username || !useremail || !userpass || !userconfirmpass) {
                alert("Please fill all fields!");
                return;
            }
            // Validation: password match
            if (userpass !== userconfirmpass) {
                alert("Passwords do not match!");
                return;
            }
            // Validation: user type selected
            if (!typeId) {
                alert("Please select user type!");
                return;
            }
            // Check if user already exists (USING AJAX)
            $.ajax({
                url: apiUrl,
                type: "GET",
                success: function (users) {
                    let userExists = users.some((user) => user.UserName === username || user.UserEmail === useremail);
                    if (userExists) {
                        alert("Username or Email already exists!");
                        return;
                    }
                    // If not exists → register user
                    saveUser();
                },
                error: function () {
                    alert("Error checking existing users!");
                },
            });
            // Save user function (POST API)
            const saveUser = () => {
                let UserDetails = {
                    UserName: username,
                    UserEmail: useremail,
                    UserPassword: userpass,
                    UserConfirmPassword: userconfirmpass,
                    TypeId: typeId,
                };
                $.ajax({
                    url: apiUrl,
                    type: "POST",
                    contentType: "application/json",
                    data: JSON.stringify(UserDetails),
                    success: function () {
                        alert("Registration Successful");
                        // clear form
                        SignUpclearForm();
                        // redirect
                        window.location.href = "Login.html";
                    },
                    error: function () {
                        alert("Registration failed!");
                        // clear form even on error
                        SignUpclearForm();
                        setTimeout(() => {
                            window.location.href = "Login.html";
                        }, 500);
                    },
                });
            };
        }
    }
    SignUp.SignUpPage = SignUpPage;
})(SignUp || (SignUp = {}));
// CLEAR FORM FUNCTION
function SignUpclearForm() {
    $("#fullname").val("");
    $("#email").val("");
    $("#password").val("");
    $("#confirm-password").val("");
    $("input[name='usertype']").prop("checked", false);
}
// OBJECT CREATION
let signUpobj = new SignUp.SignUpPage();
