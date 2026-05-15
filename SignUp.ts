/// <reference types="jquery" />

const apiUrl: string = "http://localhost:60659/api/User";

namespace SignUp {
  export class SignUpPage {
    registerUser(): void {
      // Get values from form
      let username: string = ($("#fullname").val() as string).trim();
      let useremail: string = ($("#email").val() as string).trim();
      let userpass: string = ($("#password").val() as string).trim();
      let userconfirmpass: string = (
        $("#confirm-password").val() as string
      ).trim();

      // Get selected radio button value (UserType)
      let typeId: number = Number($("input[name='usertype']:checked").val());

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

        success: function (users: any[]) {
          let userExists = users.some(
            (user: any) =>
              user.UserName === username || user.UserEmail === useremail,
          );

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
      const saveUser = (): void => {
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

          success: function (): void {
            alert("Registration Successful");

            // clear form
            SignUpclearForm();

            // redirect
            window.location.href = "Login.html";
          },

          error: function (): void {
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
}

// CLEAR FORM FUNCTION
function SignUpclearForm(): void {
  $("#fullname").val("");
  $("#email").val("");
  $("#password").val("");
  $("#confirm-password").val("");
  $("input[name='usertype']").prop("checked", false);
}

// OBJECT CREATION
let signUpobj = new SignUp.SignUpPage();
