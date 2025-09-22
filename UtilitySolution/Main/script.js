const toggleBtn = document.getElementById('toggle-btn');
const navLinks = document.getElementById('nav-links');

toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    toggleBtn.classList.toggle('active'); // toggle active class for button
});

// Close menu when any link is clicked
const navItems = document.querySelectorAll('#nav-links li a');
navItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        toggleBtn.classList.remove('active'); // remove active from button
    });
});
