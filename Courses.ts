/// <reference types="jquery" />

const courseApi: string = "http://localhost:60659/api/Courses";

namespace CoursesPage {
  export class CoursePage {
    // LOAD COURSES BY CATEGORY
    loadCourses(categoryId: number): void {
      $.ajax({
        url: `${courseApi}?categoryId=${categoryId}`,
        type: "GET",

        success: (data: any[]): void => {
          this.displayCourses(data);
        },

        error: (): void => {
          alert("Failed to load courses!");
        },
      });
    }

    // DISPLAY COURSES
    displayCourses(courses: any[]): void {
      let courseContainer = $("#product-Details");

      courseContainer.empty();

      // if no data
      if (!courses || courses.length == 0) {
        courseContainer.html("<p>No Courses Available</p>");

        return;
      }

      // loop courses
      courses.forEach((item: any) => {
        let htmlContent = `

          <div class="course-card">

            <img src="${item.CourseImg}" class="course-img">

            <div class="course-info">

              <h3>${item.CourseName}</h3>

              <p>${item.CourseDesc}</p>

              <h4>₹ ${item.Price}</h4>

              <button
                class="btn-add"
                onclick='courseObj.addToCart(${JSON.stringify(item)})'
              >
                Add To Cart
              </button>

            </div>

          </div>
        `;

        courseContainer.append(htmlContent);
      });
    }

    // ADD TO CART
    addToCart(course: any): void {
      console.log("Course Added:", course);

      // alert(course.CourseName + " added to cart!");
      //this connects to add btn to database logic
      CartModule.cartObj.addToCart({
        CourseId: course.CourseId,
        Price: course.Price,
      });
    }
  }
}

// OBJECT CREATION
let courseObj = new CoursesPage.CoursePage();
