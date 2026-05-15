"use strict";
/// <reference types="jquery" />
// API URLs
const courApi = "http://localhost:60659/api/Courses";
const categoryApi = "http://localhost:60659/api/Category";
var InstructorModule;
(function (InstructorModule) {
    class InstructorPage {
        constructor() {
            this.currentInsId = Number(sessionStorage.getItem("userid"));
            $(document).ready(() => this.init());
        }
        // INITIALIZE PAGE
        init() {
            this.loadCategories();
            this.loadInstructorCourses();
            // PRICE VALIDATION
            $("#pprice").on("input", function () {
                let value = Number($(this).val());
                // Prevent negative values
                if (value < 0) {
                    $(this).val(1);
                }
            });
        }
        // LOAD CATEGORY DROPDOWN
        loadCategories() {
            $.get(categoryApi, (data) => {
                let options = '<option value="">-- Choose Category --</option>';
                data.forEach((cat) => {
                    options += `
            <option value="${cat.CategoryId}">
              ${cat.CategoryName}
            </option>
          `;
                });
                $("#ddlCategory1").html(options);
            });
        }
        // LOAD INSTRUCTOR COURSES
        loadInstructorCourses() {
            $.get(`${courApi}/InstructorCourses?userId=${this.currentInsId}`, (data) => {
                let options = '<option value="">-- Select Course --</option>';
                data.forEach((c) => {
                    options += `
              <option value="${c.CourseId}">
                ${c.CourseId} - ${c.CourseName}
              </option>
            `;
                });
                $("#ddlProId").html(options);
                if (data.length > 0) {
                    this.fillForm(data[0]);
                    this.disableForm();
                }
                else {
                    this.clearForm();
                }
            });
        }
        // SAVE COURSE
        saveProduct() {
            let data = this.getFormData();
            // TITLE VALIDATION
            if (!data.CourseName.trim()) {
                alert("Course title is required");
                $("#pname").focus();
                return;
            }
            // DESCRIPTION VALIDATION
            if (!data.CourseDesc.trim()) {
                alert("Course description is required");
                $("#prodDesc").focus();
                return;
            }
            // IMAGE VALIDATION
            if (!data.CourseImg.trim()) {
                alert("Course image is required");
                $("#pimg").focus();
                return;
            }
            // PRICE VALIDATION
            if (isNaN(data.Price) || data.Price <= 0) {
                alert("Price must be greater than 0");
                $("#pprice").focus();
                return;
            }
            // CATEGORY VALIDATION
            if (!data.CategoryId) {
                alert("Please select category");
                $("#ddlCategory1").focus();
                return;
            }
            $.ajax({
                url: courApi,
                type: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: (res) => {
                    alert(res);
                    this.loadInstructorCourses();
                    this.disableForm();
                },
                error: () => {
                    alert("Error while saving course");
                },
            });
        }
        // UPDATE COURSE
        updateProduct() {
            let data = this.getFormData();
            // COURSE SELECTION VALIDATION
            if (!data.CourseId) {
                alert("Please select course");
                return;
            }
            // TITLE VALIDATION
            if (!data.CourseName.trim()) {
                alert("Course title is required");
                $("#pname").focus();
                return;
            }
            // DESCRIPTION VALIDATION
            if (!data.CourseDesc.trim()) {
                alert("Course description is required");
                $("#prodDesc").focus();
                return;
            }
            // IMAGE VALIDATION
            if (!data.CourseImg.trim()) {
                alert("Course image is required");
                $("#pimg").focus();
                return;
            }
            // PRICE VALIDATION
            if (isNaN(data.Price) || data.Price <= 0) {
                alert("Price must be greater than 0");
                $("#pprice").focus();
                return;
            }
            // CATEGORY VALIDATION
            if (!data.CategoryId) {
                alert("Please select category");
                $("#ddlCategory1").focus();
                return;
            }
            $.ajax({
                url: courApi,
                type: "PUT",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: (res) => {
                    alert(res);
                    this.loadInstructorCourses();
                    this.disableForm();
                },
                error: () => {
                    alert("Error while updating course");
                },
            });
        }
        // DELETE COURSE
        deleteProduct() {
            let id = $("#ddlProId").val();
            if (!confirm("Delete this course?")) {
                return;
            }
            $.ajax({
                url: `${courApi}?id=${id}`,
                type: "DELETE",
                success: (res) => {
                    alert(res);
                    this.loadInstructorCourses();
                    this.clearForm();
                },
                error: () => {
                    alert("Error while deleting course");
                },
            });
        }
        // GET FORM DATA
        getFormData() {
            return {
                CourseId: Number($("#prodId").val()) || 0,
                CourseName: String($("#pname").val()),
                CourseDesc: String($("#prodDesc").val()),
                CourseImg: String($("#pimg").val()),
                Price: Number($("#pprice").val()),
                CategoryId: Number($("#ddlCategory1").val()),
                InstructorId: this.currentInsId,
            };
        }
        // FILL FORM
        fillForm(c) {
            $("#prodId").val(c.CourseId);
            $("#pname").val(c.CourseName);
            $("#prodDesc").val(c.CourseDesc);
            $("#pimg").val(c.CourseImg);
            $("#pprice").val(c.Price);
            $("#ddlCategory1").val(c.CategoryId);
        }
        // CLEAR FORM
        clearForm() {
            const form = $("#courseForm")[0];
            if (form) {
                form.reset();
            }
            $("#prodId").val("");
        }
        // ENABLE FORM
        enableForm() {
            $("#pname, #pimg, #prodDesc, #pprice, #ddlCategory1").prop("disabled", false);
        }
        // DISABLE FORM
        disableForm() {
            $("#pname, #pimg, #prodDesc, #pprice, #ddlCategory1").prop("disabled", true);
        }
    }
    InstructorModule.InstructorPage = InstructorPage;
})(InstructorModule || (InstructorModule = {}));
// GLOBAL OBJECT
const instObj = new InstructorModule.InstructorPage();
// DROPDOWN CHANGE
$(document).on("change", "#ddlProId", function () {
    let id = $(this).val();
    const uId = sessionStorage.getItem("userid");
    $.get(`${courApi}/InstructorCourses?userId=${uId}`, (data) => {
        let course = data.find((x) => x.CourseId == id);
        if (course) {
            instObj.fillForm(course);
            instObj.disableForm();
        }
    });
});
// ADD COURSE
function addCourse() {
    instObj.clearForm();
    instObj.enableForm();
    $("#save").prop("disabled", false);
    $("#update").prop("disabled", true);
}
// SAVE COURSE
function saveCourse() {
    instObj.saveProduct();
}
// EDIT COURSE
function editCourse() {
    instObj.enableForm();
    $("#save").prop("disabled", true);
    $("#update").prop("disabled", false);
}
// UPDATE COURSE
function updateCourse() {
    instObj.updateProduct();
}
// DELETE COURSE
function deleteCourse() {
    instObj.deleteProduct();
}
