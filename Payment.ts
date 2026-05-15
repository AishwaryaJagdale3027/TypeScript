/// <reference types="jquery" />

namespace PaymentModule {
  export class PaymentPage {
    // API URLS
    private cartApi: string = "http://localhost:60659/api/Cart";

    private billApi: string = "http://localhost:60659/api/Bill";

    // CONSTRUCTOR
    constructor() {
      // PAGE LOAD
      $(() => {
        // PLACE ORDER BUTTON CLICK
        $("#place-order-btn").click(() => {
          this.placeOrder();
        });
      });
    }

    // PLACE ORDER FUNCTION
    public placeOrder(): void {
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

        success: (
          cartItems: {
            CourseId: number;
            CartQuantity: number;
            Price: number;
          }[],
        ): void => {
          console.log("Cart Items:", cartItems);

          // CHECK EMPTY CART
          if (!cartItems || cartItems.length === 0) {
            alert("Cart is empty!");

            return;
          }

          // CONVERT INTO BILL FORMAT
          const billItems: {
            CourseId: number;
            BillQty: number;
            BillAmt: number;
          }[] = cartItems.map((item) => {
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

            success: (): void => {
              console.log("Order Success");

              alert("Order Placed Successfully!");

              // CLEAR USER CART
              this.clearCart(Number(userId));
            },

            error: (xhr: JQuery.jqXHR): void => {
              console.log("API ERROR:", xhr.responseText);

              alert("Error placing order.");
            },
          });
        },

        error: (xhr: JQuery.jqXHR): void => {
          console.log("Error fetching cart:", xhr.responseText);

          alert("Error fetching cart.");
        },
      });
    }

    // CLEAR CART
    private clearCart(userId: number): void {
      $.ajax({
        url: `${this.cartApi}/ClearCart?userId=${userId}`,

        type: "DELETE",

        success: (): void => {
          console.log("Cart cleared");

          // REDIRECT TO BILL PAGE
          window.location.href = "bill.html";
        },

        error: (): void => {
          console.log("Error clearing cart");
        },
      });
    }
  }

  // OBJECT CREATION
  export const paymentObj = new PaymentPage();
}
