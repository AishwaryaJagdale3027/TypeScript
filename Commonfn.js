"use strict";
/// <reference types="jquery" />
var Common;
(function (Common) {
    class CommonFunctions {
        // CONSTRUCTOR
        constructor() {
            this.categoryUrl = "http://localhost:60659/api/Category";
            this.cartUrl = "http://localhost:60659/api/Cart";
            this.initializePage();
        }
        // INITIALIZE PAGE
        initializePage() {
            this.loadDropdown();
            this.checkLoginStatus();
            this.updateCartCounter();
            this.checkInstructorRedirect();
        }
        // CATEGORY DROPDOWN
        loadDropdown() {
            $.ajax({
                url: this.categoryUrl,
                type: "GET",
                success: (data) => {
                    let options = "";
                    data.forEach((category) => {
                        let pagelink = "";
                        if (category.CategoryId == 1) {
                            pagelink = "./CRM.html";
                        }
                        else if (category.CategoryId == 2) {
                            pagelink = "./Nptel.html";
                        }
                        else if (category.CategoryId == 3) {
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
        updateCartCounter() {
            let userId = sessionStorage.getItem("userid");
            if (!userId) {
                $(".cart-Counter").text("0");
                return;
            }
            $.ajax({
                url: `${this.cartUrl}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (cartItems) => {
                    let total = 0;
                    cartItems.forEach((item) => {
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
        checkLoginStatus() {
            let username = sessionStorage.getItem("username");
            if (username) {
                $(".login").hide();
                $(".logout").show();
            }
            else {
                $(".login").show();
                $(".logout").hide();
            }
        }
        // INSTRUCTOR REDIRECT
        checkInstructorRedirect() {
            let username = sessionStorage.getItem("username");
            let userType = sessionStorage.getItem("usertype");
            // REDIRECT ONLY FROM HOME PAGE
            const currentPage = window.location.pathname.split("/").pop();
            if (currentPage === "Home.html" && username && userType === "3") {
                window.location.href = "./Instructor.html";
            }
        }
        // LOGOUT
        logout() {
            sessionStorage.clear();
            alert("Logout Successful");
            window.location.href = "./Home.html";
        }
    }
    Common.CommonFunctions = CommonFunctions;
    // OBJECT
    Common.commonObj = new Common.CommonFunctions();
})(Common || (Common = {}));
// GLOBAL LOGOUT FUNCTION
function logout() {
    Common.commonObj.logout();
}
