"use strict";
/// <reference types="jquery" />
var PaymentModule;
(function (PaymentModule) {
    class PaymentPage {
        // CONSTRUCTOR
        constructor() {
            // API URLS
            this.cartApi = "http://localhost:60659/api/Cart";
            this.billApi = "http://localhost:60659/api/Bill";
            // PAGE LOAD
            $(() => {
                // PLACE ORDER BUTTON CLICK
                $("#place-order-btn").click(() => {
                    this.placeOrder();
                });
            });
        }
        // PLACE ORDER FUNCTION
        placeOrder() {
            console.log("Place Order button clicked");
            // GET USER ID
            const userId = sessionStorage.getItem("userid");
            console.log("UserId:", userId);
            // CHECK LOGIN
            if (!userId) {
                alert("Please login first!");
                window.location.href = "Loginpage.html";
                return;
            }
            // FETCH CART ITEMS
            $.ajax({
                url: `${this.cartApi}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (cartItems) => {
                    console.log("Cart Items:", cartItems);
                    // CHECK EMPTY CART
                    if (!cartItems || cartItems.length === 0) {
                        alert("Cart is empty!");
                        return;
                    }
                    // CONVERT INTO BILL FORMAT
                    const billItems = cartItems.map((item) => {
                        return {
                            CourseId: item.CourseId,
                            BillQty: item.CartQuantity,
                            BillAmt: item.Price * item.CartQuantity,
                        };
                    });
                    console.log("Bill Items:", billItems);
                    // CREATE BILL
                    $.ajax({
                        url: `${this.billApi}/CreateBill?userId=${userId}`,
                        type: "POST",
                        contentType: "application/json",
                        data: JSON.stringify(billItems),
                        success: () => {
                            console.log("Order Success");
                            alert("Order Placed Successfully!");
                            // CLEAR USER CART
                            this.clearCart(Number(userId));
                        },
                        error: (xhr) => {
                            console.log("API ERROR:", xhr.responseText);
                            alert("Error placing order.");
                        },
                    });
                },
                error: (xhr) => {
                    console.log("Error fetching cart:", xhr.responseText);
                    alert("Error fetching cart.");
                },
            });
        }
        // CLEAR CART
        clearCart(userId) {
            $.ajax({
                url: `${this.cartApi}/ClearCart?userId=${userId}`,
                type: "DELETE",
                success: () => {
                    console.log("Cart cleared");
                    // REDIRECT TO BILL PAGE
                    window.location.href = "bill.html";
                },
                error: () => {
                    console.log("Error clearing cart");
                },
            });
        }
    }
    PaymentModule.PaymentPage = PaymentPage;
    // OBJECT CREATION
    PaymentModule.paymentObj = new PaymentPage();
})(PaymentModule || (PaymentModule = {}));
