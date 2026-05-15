"use strict";
/// <reference types="jquery" />
const userApi = "http://localhost:60659/api/User";
var Admin;
(function (Admin) {
    class AdminPage {
        constructor() {
            this.loadAdminName();
            this.loadUsers();
        }
        // LOAD ADMIN NAME
        loadAdminName() {
            let name = sessionStorage.getItem("username");
            $("#adminName").text(name !== null && name !== void 0 ? name : "");
        }
        // LOAD ALL USERS
        loadUsers() {
            $.ajax({
                url: userApi,
                type: "GET",
                dataType: "json",
                success: function (res) {
                    console.log("API DATA:", res);
                    let rows = "";
                    $.each(res, function (index, user) {
                        // ROLE MAPPING
                        let role = "";
                        if (user.TypeId == 2) {
                            role = "Admin";
                        }
                        else if (user.TypeId == 3) {
                            role = "Instructor";
                        }
                        else if (user.TypeId == 1) {
                            role = "User";
                        }
                        else {
                            role = "Unknown";
                        }
                        // DISABLE DELETE BUTTON FOR ADMIN
                        let deleteButton = "";
                        if (user.TypeId == 2) {
                            deleteButton = `
                <button class="delete-btn" disabled
                  style="background:gray; cursor:not-allowed;">
                  Cannot Delete
                </button>
              `;
                        }
                        else {
                            deleteButton = `
                <button class="delete-btn"
                  onclick="deleteUser(${user.UserID}, '${role}')">
                  Delete
                </button>
              `;
                        }
                        rows += `
              <tr>
                <td>${user.UserID}</td>
                <td>${user.UserName}</td>
                <td>${user.UserEmail}</td>
                <td>${role}</td>
                <td>
                  ${deleteButton}
                </td>
              </tr>
            `;
                    });
                    $("#userTable tbody").html(rows);
                },
                error: function (xhr) {
                    console.log(xhr.responseText);
                    alert("Failed to load users");
                },
            });
        }
    }
    Admin.AdminPage = AdminPage;
})(Admin || (Admin = {}));
// DELETE USER
function deleteUser(id, role) {
    // PREVENT ADMIN DELETE
    if (role === "Admin") {
        alert("Admin cannot be deleted");
        return;
    }
    // CONFIRM DELETE
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }
    $.ajax({
        url: `${userApi}/${id}`,
        type: "DELETE",
        success: function (res) {
            alert(res);
            // RELOAD TABLE
            new Admin.AdminPage();
        },
        error: function () {
            alert("Delete failed");
        },
    });
}
// INIT
let adminObj = new Admin.AdminPage();
