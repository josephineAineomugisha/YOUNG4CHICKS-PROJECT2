// main.js

function showForm(formId) {
  document.querySelectorAll(".reg-form").forEach(form => {
    form.style.display = "none";
  });
  document.getElementById(formId).style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  const farmerForm = document.getElementById("farmerForm");
  farmerForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      name: farmerForm.querySelector("#farmerName").value,
      age: farmerForm.querySelector("#farmerAge").value,
      gender: farmerForm.querySelector("#farmerGender").value,
      recommenderName: farmerForm.querySelector("#recommenderName").value,
      recommenderNIN: farmerForm.querySelector("#recommenderNIN").value,
      nin: farmerForm.querySelector("#farmerNIN").value,
      contact: farmerForm.querySelector("#farmerContact").value
    };
    const farmers = JSON.parse(localStorage.getItem("farmers")) || [];
    farmers.push(data);
    localStorage.setItem("farmers", JSON.stringify(farmers));
    alert("Farmer registered successfully!");
    farmerForm.reset();
  });

  const repForm = document.getElementById("repForm");
  repForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      name: repForm.querySelector("#repName").value,
      employeeId: repForm.querySelector("#repId").value,
      password: repForm.querySelector("#repPassword").value
    };
    const reps = JSON.parse(localStorage.getItem("reps")) || [];
    reps.push(data);
    localStorage.setItem("reps", JSON.stringify(reps));
    alert("Sales Rep registered successfully!");
    repForm.reset();
  });

  const managerForm = document.getElementById("managerForm");
  managerForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      name: managerForm.querySelector("#managerName").value,
      managerId: managerForm.querySelector("#managerId").value,
      password: managerForm.querySelector("#managerPassword").value
    };
    const managers = JSON.parse(localStorage.getItem("managers")) || [];
    managers.push(data);
    localStorage.setItem("managers", JSON.stringify(managers));
    alert("Manager registered successfully!");
    managerForm.reset();
  });
});
