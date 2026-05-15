"use strict";
/// <reference types="jquery" />
var CartModule;
(function (CartModule) {
    class AddToCartPage {
        constructor() {
            this.cartApi = "http://localhost:60659/api/Cart";
            $(() => {
                const userId = sessionStorage.getItem("userid");
                if (userId && userId !== "null" && userId !== "undefined") {
                    this.displayCartItems(Number(userId));
                }
                else {
                    console.log("User not logged in");
                }
                $("#buy-now").click(() => {
                    this.buyNow();
                });
            });
            window.changeQty = (cartId, amount) => {
                this.changeQty(cartId, amount);
            };
        }
        // ADD TO CART
        addToCart(product) {
            const userId = sessionStorage.getItem("userid");
            console.log("AddToCart clicked. UserID:", userId);
            // LOGIN CHECK
            if (!userId || userId === "null" || userId === "undefined") {
                alert("Please login first!");
                window.location.href = "Login.html";
                return;
            }
            $.ajax({
                url: `${this.cartApi}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (currentCart) => {
                    var _a;
                    // CHECK IF SAME COURSE ALREADY EXISTS
                    const exist = currentCart.find((i) => i.CourseId === product.CourseId);
                    // SAME COURSE ALREADY IN CART
                    if (exist) {
                        alert("This course is already added in cart!");
                        return;
                    }
                    // ADD DIFFERENT COURSE
                    this.insertToCart(Number(userId), product);
                    (_a = Common === null || Common === void 0 ? void 0 : Common.commonObj) === null || _a === void 0 ? void 0 : _a.updateCartCounter();
                },
                error: () => {
                    alert("Error fetching cart data");
                },
            });
        }
        // INSERT CART
        insertToCart(userId, product) {
            const newItem = {
                UserID: userId,
                CourseId: product.CourseId,
                CartQuantity: 1,
                Price: product.Price,
            };
            $.ajax({
                url: this.cartApi,
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify(newItem),
                success: () => {
                    var _a;
                    alert("Added to Cart!");
                    (_a = Common === null || Common === void 0 ? void 0 : Common.commonObj) === null || _a === void 0 ? void 0 : _a.updateCartCounter();
                    this.displayCartItems(userId);
                },
                error: () => {
                    alert("Error inserting cart data");
                },
            });
        }
        // DISPLAY CART
        displayCartItems(userId) {
            $.ajax({
                url: `${this.cartApi}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (cart) => {
                    const container = $("#cart-container");
                    container.empty();
                    let total = 0;
                    if (!cart || cart.length === 0) {
                        container.html(`<h2>Your cart is empty!</h2>`);
                        $("#total-bill").text("₹0.00");
                        return;
                    }
                    cart.forEach((item) => {
                        total += item.Price * item.CartQuantity;
                        container.append(`
              <div class="imges">
                <img src="${item.CourseImg}" />

                <div class="imgprop">
                  <h3>${item.CourseName}</h3>
                  <p>₹${item.Price}</p>
                  </div>
                </div>
              </div>
            `);
                    });
                    $("#total-bill").text(`₹${total}.00`);
                },
                error: () => {
                    console.log("Error fetching cart items");
                },
            });
        }
        // CHANGE QTY
        changeQty(cartId, amount) {
            const userId = sessionStorage.getItem("userid");
            if (!userId)
                return;
            $.ajax({
                url: `${this.cartApi}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (cartItems) => {
                    const item = cartItems.find((i) => i.CartId === cartId);
                    if (item) {
                        const newQty = item.CartQuantity + amount;
                        if (newQty <= 0) {
                            this.deleteItem(cartId, Number(userId));
                        }
                        else {
                            this.updateCartQty(cartId, amount, Number(userId));
                        }
                    }
                },
                error: () => {
                    console.log("Error changing quantity");
                },
            });
        }
        // UPDATE CART QUANTITY
        updateCartQty(cartId, amount, userId) {
            $.ajax({
                url: `${this.cartApi}/UpdateQuantity?cartId=${cartId}&amount=${amount}`,
                type: "PUT",
                success: () => {
                    var _a;
                    (_a = Common === null || Common === void 0 ? void 0 : Common.commonObj) === null || _a === void 0 ? void 0 : _a.updateCartCounter();
                    this.displayCartItems(userId);
                },
                error: () => {
                    alert("Failed to update quantity.");
                },
            });
        }
        // DELETE ITEM
        deleteItem(cartId, userId) {
            $.ajax({
                url: `${this.cartApi}/DeleteFromCart?id=${cartId}`,
                type: "DELETE",
                success: () => {
                    var _a;
                    alert("Item removed from cart");
                    (_a = Common === null || Common === void 0 ? void 0 : Common.commonObj) === null || _a === void 0 ? void 0 : _a.updateCartCounter();
                    this.displayCartItems(userId);
                },
                error: () => {
                    alert("Failed to remove item.");
                },
            });
        }
        // BUY NOW
        buyNow() {
            const userId = sessionStorage.getItem("userid");
            if (!userId || userId === "null") {
                alert("Please login first");
                window.location.href = "Login.html";
                return;
            }
            $.ajax({
                url: `${this.cartApi}/FetchCartData?userId=${userId}`,
                type: "GET",
                success: (cart) => {
                    if (!cart || cart.length === 0) {
                        alert("Cart is empty!");
                        return;
                    }
                    sessionStorage.setItem("billData", JSON.stringify(cart));
                    window.location.href = "./Payment.html";
                },
                error: () => {
                    alert("Error processing order");
                },
            });
        }
    }
    CartModule.AddToCartPage = AddToCartPage;
    // OBJECT
    CartModule.cartObj = new AddToCartPage();
})(CartModule || (CartModule = {}));
