/// <reference types="jquery" />

namespace CartModule {
  export class AddToCartPage {
    private cartApi: string = "http://localhost:60659/api/Cart";

    constructor() {
      $(() => {
        const userId = sessionStorage.getItem("userid");

        if (userId && userId !== "null" && userId !== "undefined") {
          this.displayCartItems(Number(userId));
        } else {
          console.log("User not logged in");
        }

        $("#buy-now").click(() => {
          this.buyNow();
        });
      });

      (window as any).changeQty = (cartId: number, amount: number) => {
        this.changeQty(cartId, amount);
      };
    }

    // ADD TO CART

    public addToCart(product: { CourseId: number; Price: number }): void {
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

        success: (currentCart: any[]) => {
          // CHECK IF SAME COURSE ALREADY EXISTS
          const exist = currentCart.find(
            (i) => i.CourseId === product.CourseId,
          );

          // SAME COURSE ALREADY IN CART
          if (exist) {
            alert("This course is already added in cart!");
            return;
          }

          // ADD DIFFERENT COURSE
          this.insertToCart(Number(userId), product);

          Common?.commonObj?.updateCartCounter();
        },

        error: () => {
          alert("Error fetching cart data");
        },
      });
    }

    // INSERT CART

    private insertToCart(
      userId: number,
      product: { CourseId: number; Price: number },
    ): void {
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
          alert("Added to Cart!");
          Common?.commonObj?.updateCartCounter();
          this.displayCartItems(userId);
        },

        error: () => {
          alert("Error inserting cart data");
        },
      });
    }

    // DISPLAY CART

    public displayCartItems(userId: number): void {
      $.ajax({
        url: `${this.cartApi}/FetchCartData?userId=${userId}`,
        type: "GET",

        success: (cart: any[]) => {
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

    private changeQty(cartId: number, amount: number): void {
      const userId = sessionStorage.getItem("userid");

      if (!userId) return;

      $.ajax({
        url: `${this.cartApi}/FetchCartData?userId=${userId}`,
        type: "GET",

        success: (cartItems: any[]) => {
          const item = cartItems.find((i) => i.CartId === cartId);

          if (item) {
            const newQty = item.CartQuantity + amount;

            if (newQty <= 0) {
              this.deleteItem(cartId, Number(userId));
            } else {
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

    private updateCartQty(
      cartId: number,
      amount: number,
      userId: number,
    ): void {
      $.ajax({
        url: `${this.cartApi}/UpdateQuantity?cartId=${cartId}&amount=${amount}`,
        type: "PUT",

        success: () => {
          Common?.commonObj?.updateCartCounter();
          this.displayCartItems(userId);
        },

        error: () => {
          alert("Failed to update quantity.");
        },
      });
    }

    // DELETE ITEM

    private deleteItem(cartId: number, userId: number): void {
      $.ajax({
        url: `${this.cartApi}/DeleteFromCart?id=${cartId}`,
        type: "DELETE",

        success: () => {
          alert("Item removed from cart");

          Common?.commonObj?.updateCartCounter();

          this.displayCartItems(userId);
        },

        error: () => {
          alert("Failed to remove item.");
        },
      });
    }

    // BUY NOW

    private buyNow(): void {
      const userId = sessionStorage.getItem("userid");

      if (!userId || userId === "null") {
        alert("Please login first");
        window.location.href = "Login.html";
        return;
      }

      $.ajax({
        url: `${this.cartApi}/FetchCartData?userId=${userId}`,
        type: "GET",

        success: (cart: any[]) => {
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

  // OBJECT

  export const cartObj = new AddToCartPage();
}
