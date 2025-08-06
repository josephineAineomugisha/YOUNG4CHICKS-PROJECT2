// Example: Populate Chick Requests Table
  const chickRequests = []; // Replace with data from backend

  const requestTable = document.getElementById("requestTable");
  if (chickRequests.length > 0) {
    requestTable.innerHTML = "";
    chickRequests.forEach(req => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${req.farmer}</td>
        <td>${req.type}</td>
        <td>${req.category}</td>
        <td>${req.quantity}</td>
        <td>${req.farmerType}</td>
        <td>${req.date}</td>
        <td><span class="badge bg-${req.status === 'approved' ? 'success' : req.status === 'pending' ? 'warning' : 'danger'}">${req.status}</span></td>
        <td><button class="btn btn-sm btn-outline-primary">Update</button></td>
      `;
      requestTable.appendChild(row);
    });
  }

  // You can do similar for feed orders and stock if dynamic

