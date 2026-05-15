/// <reference types="jquery" />

namespace BillModule {
  export class BillPage {
    // API URLS

    private billApi: string = "http://localhost:60659/api/Bill";

    private cartApi: string = "http://localhost:60659/api/Cart";

    private enrollmentApi: string = "http://localhost:60659/api/Enrollement";

    // BILL DATA

    private billData: {
      CartId: number;

      CourseId: number;

      CourseName: string;

      CourseImg: string;

      Price: number;

      CartQuantity: number;
    }[] = [];

    // CONSTRUCTOR

    constructor() {
      this.initializePage();
    }

    // INITIALIZE PAGE

    private initializePage(): void {
      this.loadBillFromSession();
    }

    // LOAD BILL DATA

    private loadBillFromSession(): void {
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

    private renderBill(): void {
      let html: string = "";

      let total: number = 0;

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
        let amount: number = item.Price * item.CartQuantity;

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

    public confirmOrder(): void {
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

    private placeOrder(userId: number): void {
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

        success: (): void => {
          // INSERT ENROLLMENTS

          this.insertEnrollments(userId);
        },

        error: (): void => {
          alert("Error placing order");
        },
      });
    }

    // INSERT ENROLLMENTS

    private insertEnrollments(userId: number): void {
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

          success: (): void => {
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

          error: (): void => {
            alert("Error inserting enrollment");
          },
        });
      });
    }

    // CLEAR CART

    private clearCart(userId: number): void {
      $.ajax({
        url: `${this.cartApi}/ClearCart?userId=${userId}`,

        type: "DELETE",

        success: (): void => {
          console.log("Cart cleared");
        },

        error: (): void => {
          console.log("Error clearing cart");
        },
      });
    }
  }

  // OBJECT

  export const billObj = new BillPage();
}

// GLOBAL FUNCTION

function confirmOrder(): void {
  BillModule.billObj.confirmOrder();
}
