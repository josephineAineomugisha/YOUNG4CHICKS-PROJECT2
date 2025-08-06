document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chickRequestForm');
  
  form.addEventListener('submit', (e) => {
    // Validate farmer type vs quantity
    const farmerType = document.getElementById('farmerType').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    
    if (farmerType === 'Starter' && quantity > 100) {
      e.preventDefault();
      alert('Starter farmers cannot request more than 100 chicks');
      return;
    }
    
    // Additional client-side validation can be added here
  });
  
  // Dynamic date validation (minimum tomorrow)
  const pickupDate = document.getElementById('pickupDate');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  pickupDate.min = tomorrow.toISOString().split('T')[0];
});
