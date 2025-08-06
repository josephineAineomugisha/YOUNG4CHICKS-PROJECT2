  // Populate Assigned Orders
  const assignedOrders = []; // Replace with backend data
  const ordersTable = document.getElementById("assignedOrders");

  if (assignedOrders.length > 0) {
    ordersTable.innerHTML = "";
    assignedOrders.forEach(order => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${order.farmer}</td>
        <td>${order.orderType}</td>
        <td>${order.category}</td>
        <td>${order.quantity}</td>
        <td>${order.farmerType}</td>
        <td>${order.status}</td>
        <td>${order.date}</td>
        <td><button class="btn btn-sm btn-primary">View</button></td>
      `;
      ordersTable.appendChild(row);
    });
  }

  // Populate Payment Collections
  const payments = []; // Replace with backend data
  const paymentTable = document.getElementById("paymentTracking");

  if (payments.length > 0) {
    paymentTable.innerHTML = "";
    payments.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.farmer}</td>
        <td>${p.orderType}</td>
        <td>${p.amountPaid}</td>
        <td>${p.amountDue}</td>
        <td>${p.datePaid}</td>
        <td>${p.status}</td>
      `;
      paymentTable.appendChild(row);
    });
  }

  // Optional: Update sales cards
  const salesCards = [
    { id: "card1", total: 5 },
    { id: "card2", total: 8 }
  ];
  salesCards.forEach(card => {
    const element = document.getElementById(card.id);
    if (element) element.textContent = card.total;
  });

