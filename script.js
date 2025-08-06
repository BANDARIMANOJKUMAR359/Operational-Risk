document.getElementById('riskForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = {
        eventDate: document.getElementById('eventDate').value,
        department: document.getElementById('department').value,
        eventDescription: document.getElementById('eventDescription').value,
        lossAmount: document.getElementById('lossAmount').value,
        contactPerson: document.getElementById('contactPerson').value,
        status: document.getElementById('status').value
    };

    console.log('Form Data:', formData);

    alert('Form submitted successfully! Check the console for the data.');
    
    // Here you would typically send the data to a server, e.g., using fetch()
    // fetch('/submit-risk-event', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     console.log('Success:', data);
    //     alert('Your submission has been received!');
    //     document.getElementById('riskForm').reset();
    // })
    // .catch((error) => {
    //     console.error('Error:', error);
    //     alert('There was an error submitting your form.');
    // });
});
