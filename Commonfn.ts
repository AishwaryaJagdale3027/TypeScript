/// <reference types="jquery" />

namespace Common {
  export class CommonFunctions {
    private categoryUrl: string = "http://localhost:60659/api/Category";

    private cartUrl: string = "http://localhost:60659/api/Cart";

    // CONSTRUCTOR

    constructor() {
      this.initializePage();
    }

    // INITIALIZE PAGE

    private initializePage(): void {
      this.loadDropdown();
      this.checkLoginStatus();
      this.updateCartCounter();
      this.checkInstructorRedirect();
    }

    // CATEGORY DROPDOWN

    loadDropdown(): void {
      $.ajax({
        url: this.categoryUrl,

        type: "GET",

        success: (data: any[]) => {
          let options: string = "";

          data.forEach((category: any) => {
            let pagelink: string = "";

            if (category.CategoryId == 1) {
              pagelink = "./CRM.html";
            } else if (category.CategoryId == 2) {
              pagelink = "./Nptel.html";
            } else if (category.CategoryId == 3) {
              pagelink = "./Design.html";
            }

            options += `

              <li>

                <a href="${pagelink}?categoryId=${category.CategoryId}">

                  ${category.CategoryName}

                </a>

              </li>

            `;
          });

          $("#ddlCategory").html(options);
        },

        error: () => {
          alert("Error while loading categories");
        },
      });
    }

    // UPDATE CART COUNTER

    updateCartCounter(): void {
      let userId = sessionStorage.getItem("userid");

      if (!userId) {
        $(".cart-Counter").text("0");

        return;
      }

      $.ajax({
        url: `${this.cartUrl}/FetchCartData?userId=${userId}`,

        type: "GET",

        success: (cartItems: any[]) => {
          let total: number = 0;

          cartItems.forEach((item: any) => {
            total += item.CartQuantity;
          });

          $(".cart-Counter").text(total);
        },

        error: () => {
          console.log("Error loading cart count");
        },
      });
    }

    // CHECK LOGIN STATUS

    checkLoginStatus(): void {
      let username = sessionStorage.getItem("username");

      if (username) {
        $(".login").hide();

        $(".logout").show();
      } else {
        $(".login").show();

        $(".logout").hide();
      }
    }

    // INSTRUCTOR REDIRECT

    checkInstructorRedirect(): void {
      let username = sessionStorage.getItem("username");

      let userType = sessionStorage.getItem("usertype");

      // REDIRECT ONLY FROM HOME PAGE

      const currentPage = window.location.pathname.split("/").pop();

      if (currentPage === "Home.html" && username && userType === "3") {
        window.location.href = "./Instructor.html";
      }
    }

    // LOGOUT

    logout(): void {
      sessionStorage.clear();

      alert("Logout Successful");

      window.location.href = "./Home.html";
    }
  }

  // OBJECT

  export let commonObj = new Common.CommonFunctions();
}

// GLOBAL LOGOUT FUNCTION

function logout(): void {
  Common.commonObj.logout();
}
