"use strict";
/// <reference types="jquery" />
var BillModule;
(function (BillModule) {
    class BillPage {
        // CONSTRUCTOR
        constructor() {
            // API URLS
            this.billApi = "http://localhost:60659/api/Bill";
            this.cartApi = "http://localhost:60659/api/Cart";
            this.enrollmentApi = "http://localhost:60659/api/Enrollement";
            // BILL DATA
            this.billData = [];
            this.initializePage();
        }
        // INITIALIZE PAGE
        initializePage() {
            this.loadBillFromSession();
        }
        // LOAD BILL DATA
        loadBillFromSession() {
            const data = sessionStorage.getItem("billData");
            // NO bill data found
            if (!data) {
                window.location.href = "UserProfile.html";
                return;
            }
            // STORE DATA
            this.billData = JSON.parse(data);
            // DISPLAY BILL
            this.renderBill();
        }
        // DISPLAY BILL
        renderBill() {
            let html = "";
            let total = 0;
            // EMPTY BILL
            if (this.billData.length === 0) {
                $("#billBody").html(`

          <tr>

            <td colspan="4">

              No items found

            </td>

          </tr>

        `);
                $("#totalAmount").text("0");
                return;
            }
            // LOOP ITEMS
            this.billData.forEach((item) => {
                let amount = item.Price * item.CartQuantity;
                total += amount;
                html += `

          <tr>

            <td>
              ${item.CourseName}
            </td>

            <td>
              ₹${item.Price}
            </td>

            <td>
              ${item.CartQuantity}
            </td>

            <td>
              ₹${amount}
            </td>

          </tr>

        `;
            });
            // APPEND DATA
            $("#billBody").html(html);
            $("#totalAmount").text(`₹${total}`);
        }
        // CONFIRM ORDER
        confirmOrder() {
            const userId = sessionStorage.getItem("userid");
            // LOGIN CHECK
            if (!userId) {
                alert("Please login first");
                window.location.href = "Login.html";
                return;
            }
            // EMPTY CHECK
            if (!this.billData || this.billData.length === 0) {
                alert("Cart is empty!");
                return;
            }
            // VALIDATION
            for (let item of this.billData) {
                if (item.CartQuantity <= 0) {
                    alert("Invalid quantity");
                    return;
                }
                if (item.Price <= 0) {
                    alert("Invalid price");
                    return;
                }
            }
            // PLACE ORDER
            this.placeOrder(Number(userId));
        }
        // PLACE ORDER
        placeOrder(userId) {
            let billDetails = this.billData.map((item) => {
                return {
                    CourseId: item.CourseId,
                    BillQty: item.CartQuantity,
                    BillAmt: item.Price * item.CartQuantity,
                };
            });
            $.ajax({
                url: `${this.billApi}/CreateBill?userId=${userId}`,
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify(billDetails),
                success: () => {
                    // INSERT ENROLLMENTS
                    this.insertEnrollments(userId);
                },
                error: () => {
                    alert("Error placing order");
                },
            });
        }
        // INSERT ENROLLMENTS
        insertEnrollments(userId) {
            let completedRequests = 0;
            this.billData.forEach((item) => {
                const enrollmentData = {
                    UserID: userId,
                    CourseId: item.CourseId,
                };
                $.ajax({
                    url: `${this.enrollmentApi}/InsertEnrollment`,
                    type: "POST",
                    contentType: "application/json",
                    data: JSON.stringify(enrollmentData),
                    success: () => {
                        completedRequests++;
                        // ALL INSERTED
                        if (completedRequests === this.billData.length) {
                            alert("Order placed successfully!");
                            // CLEAR CART
                            this.clearCart(userId);
                            // REMOVE SESSION
                            sessionStorage.removeItem("billData");
                            // REDIRECT
                            window.location.href = "UserProfile.html";
                        }
                    },
                    error: () => {
                        alert("Error inserting enrollment");
                    },
                });
            });
        }
        // CLEAR CART
        clearCart(userId) {
            $.ajax({
                url: `${this.cartApi}/ClearCart?userId=${userId}`,
                type: "DELETE",
                success: () => {
                    console.log("Cart cleared");
                },
                error: () => {
                    console.log("Error clearing cart");
                },
            });
        }
    }
    BillModule.BillPage = BillPage;
    // OBJECT
    BillModule.billObj = new BillPage();
})(BillModule || (BillModule = {}));
// GLOBAL FUNCTION
function confirmOrder() {
    BillModule.billObj.confirmOrder();
}
