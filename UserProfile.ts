/// <reference types="jquery" />

namespace UserProfileModule {
  export class UserProfilePage {
    // API URL
    private profileApi: string = "http://localhost:60659/api/Enrollement";

    // CONSTRUCTOR
    constructor() {
      this.initializePage();
    }

    // INITIALIZE PAGE

    private initializePage(): void {
      const userId = sessionStorage.getItem("userid");

      // LOGIN CHECK
      if (!userId || userId === "null" || userId === "undefined") {
        alert("Please login first");

        window.location.href = "Login.html";

        return;
      }

      // FETCH ENROLLED COURSES
      this.displayEnrolledCourses(Number(userId));
    }

    // DISPLAY ENROLLED COURSES

    private displayEnrolledCourses(userId: number): void {
      $.ajax({
        url: `${this.profileApi}/FetchEnrollment?userId=${userId}`,

        type: "GET",

        success: (courses: any[]) => {
          const container = $("#course-container");

          // CLEAR OLD DATA
          container.empty();

          // NO COURSES
          if (!courses || courses.length === 0) {
            container.html(`

              <div class="empty-course">
                No enrolled courses found!
              </div>

            `);

            return;
          }

          // LOOP COURSES

          courses.forEach((course) => {
            container.append(`

              <div class="course-card">

                <img src="${course.CourseImg}" alt="course-image" />

                <div class="course-content">

                  <h3>${course.CourseName}</h3>

                  <p class="price">₹${course.Price}</p>

                  <p>
                    Enrollment Date :
                    ${course.EnrollmentDate}
                  </p>

                </div>

              </div>

            `);
          });
        },

        error: () => {
          alert("Error fetching enrolled courses");
        },
      });
    }
  }

  // OBJECT

  export const profileObj = new UserProfilePage();
}
