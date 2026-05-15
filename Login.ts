/// <reference types="jquery" />

const loginUrl: string = "http://localhost:60659/api/User";

namespace Login {
  export class LoginPage {
    // LOGIN METHOD

    loginUser(): void {
      let username: string = ($("#username").val() as string).trim();

      let password: string = ($("#password").val() as string).trim();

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

        success: function (res: any[]) {
          console.log(res);

          if (!res || res.length === 0) {
            alert("User not found!");

            clearForm();

            return;
          }

          // FIND USER

          let user = res.find(
            (userd: any) =>
              userd.UserName == username && userd.UserPassword == password,
          );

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
          } else if (user.TypeId == 2) {
            alert("Admin Login Successful");

            window.location.href = "./Admin.html";
          } else {
            alert("User Login Successful");

            window.location.href = "./Home.html";
          }
        },

        error: function (): void {
          alert("Error while logging in!");
        },
      });
    }
  }
}

// CLEAR FORM

function clearForm(): void {
  $("#username").val("");

  $("#password").val("");
}

// OBJECT

let obj = new Login.LoginPage();
