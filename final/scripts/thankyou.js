import './main.js';

const params = new URLSearchParams(window.location.search);
const summaryEl = document.querySelector('#submission-summary');

if (summaryEl) {
    const fullName = params.get('fullname') || 'Community Member';
    const email = params.get('email') || 'Not provided';
    const phone = params.get('phone') || 'Not provided';
    const interest = params.get('interest') || 'General Membership';
    const eventChoice = params.get('event') || 'None selected';
    const notes = params.get('notes') || 'No additional notes';

    summaryEl.innerHTML = `
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone / LINE:</strong> ${phone}</p>
        <p><strong>Request Type:</strong> ${interest}</p>
        <p><strong>Selected Event / Program:</strong> ${eventChoice}</p>
        <p><strong>Message / Details:</strong> ${notes}</p>
    `;
}