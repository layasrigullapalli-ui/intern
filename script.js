javascript
function scrollToProjects() {
    document.getElementById('projects').scrollIntoView({
        behavior: 'smooth'
    });
}

const form = document.getElementById('contactForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    message.textContent = 'Message sent successfully!';
    message.style.color = 'green';

    form.reset();
});