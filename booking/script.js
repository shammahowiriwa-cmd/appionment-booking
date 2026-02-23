// Simple script for form submissions
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Booking/Payment submitted successfully!');
            // In a real app, this would send data to server
        });
    });
});