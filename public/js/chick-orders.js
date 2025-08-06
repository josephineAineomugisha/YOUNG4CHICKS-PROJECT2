// chickorders.js

document.addEventListener("DOMContentLoaded", () => {
    console.log("Chick Orders page loaded.");
  
    // Optional: Add hover effect for rows
    const rows = document.querySelectorAll("table tbody tr");
    rows.forEach(row => {
      row.addEventListener("mouseover", () => {
        row.classList.add("table-active");
      });
      row.addEventListener("mouseout", () => {
        row.classList.remove("table-active");
      });
    });
  
    // Example placeholder for future features
    // e.g., Filtering by status or search
    // const filterSelect = document.getElementById("filter-status");
    // filterSelect.addEventListener("change", (e) => {
    //   console.log("Filtering by:", e.target.value);
    //   // Add filter logic here
    // });
  });
  