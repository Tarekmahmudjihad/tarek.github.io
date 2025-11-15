// Typed.js effect
const typed = new Typed('#typed', {
  strings: ['Front-End Developer', 'Web Designer', 'Web Application Security','Bug Hanter'],
  typeSpeed: 60,
  backSpeed: 35,
  loop: true,
  smartBackspace: true,
});

// Scroll reveal function
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Dark/Light theme toggle
const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    toggleBtn.textContent = '☀️';
  } else {
    toggleBtn.textContent = '🌙';
  }
});

// Contact form validation & message simulation
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMsg.style.color = 'red';
    formMsg.textContent = 'Please fill all fields correctly.';
    return;
  }

  if (!validateEmail(email)) {
    formMsg.style.color = 'red';
    formMsg.textContent = 'Please enter a valid email.';
    return;
  }

  formMsg.style.color = 'var(--primary)';
  formMsg.textContent = 'Sending message...';

  // Simulate sending
  setTimeout(() => {
    formMsg.style.color = 'green';
    formMsg.textContent = 'Thank you for contacting me! I will get back to you soon.';
    form.reset();
  }, 1500);
});

function validateEmail(email) {
  // Simple regex email validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
  });
});
