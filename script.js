document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    // Grab the values
    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const department = document.getElementById('department').value;

    // Save to LocalStorage (optional but good for viva)
    const appointmentData = { patientName: name, appointmentDate: date, dept: department };
    localStorage.setItem('recentAppointment', JSON.stringify(appointmentData));

    // Show the receipt box and inject the data using DOM manipulation
    document.getElementById('receipt').style.display = 'block';
    document.getElementById('r-name').textContent = name;
    document.getElementById('r-dept').textContent = department;
    document.getElementById('r-date').textContent = date;

    // Clear the form
    document.getElementById('bookingForm').reset();
});