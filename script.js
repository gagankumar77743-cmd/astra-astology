// ASTRA front-end interactions
const modal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
let authMode = 'signup';

function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === 'signup';
  document.getElementById('authTitle').textContent = signup ? 'Create your account' : 'Welcome back';
  document.getElementById('authSubtitle').textContent = signup ? 'Start your journey with us.' : 'Log in to continue your journey.';
  document.getElementById('nameField').hidden = !signup;
  document.getElementById('confirmField').hidden = !signup;
  document.getElementById('termsCheck').parentElement.hidden = !signup;
  document.getElementById('forgotLink').hidden = signup;
  document.getElementById('authSubmit').innerHTML = signup ? 'Create account <span>↗</span>' : 'Log in <span>↗</span>';
  document.querySelectorAll('[data-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === mode));
  document.getElementById('authMessage').textContent = '';
  authForm.reset();
}
function openAuth(mode='signup') {
  setAuthMode(mode);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeAuth() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-auth]').forEach(btn => btn.addEventListener('click', () => openAuth(btn.dataset.openAuth)));
document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => setAuthMode(btn.dataset.tab)));
document.getElementById('closeModal').addEventListener('click', closeAuth);
modal.addEventListener('click', e => { if (e.target === modal) closeAuth(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); });
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => document.getElementById('mainNav').classList.remove('open')));

document.querySelector('.show-password').addEventListener('click', e => {
  const input = e.currentTarget.previousElementSibling;
  const visible = input.type === 'text';
  input.type = visible ? 'password' : 'text';
  e.currentTarget.textContent = visible ? 'Show' : 'Hide';
});

// Demo-only authentication: accounts are kept in this browser's localStorage.
// Do not use this for real customers or sensitive information. Connect a backend/auth provider for production.
authForm.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(authForm);
  const email = String(data.get('email')).trim().toLowerCase();
  const password = String(data.get('password'));
  const message = document.getElementById('authMessage');
  const users = JSON.parse(localStorage.getItem('astraDemoUsers') || '{}');

  if (authMode === 'signup') {
    const name = String(data.get('name')).trim();
    const confirm = String(data.get('confirm'));
    if (!name) { message.textContent = 'Please enter your name.'; return; }
    if (password.length < 8) { message.textContent = 'Use a password with at least 8 characters.'; return; }
    if (password !== confirm) { message.textContent = 'Your passwords do not match.'; return; }
    if (!document.getElementById('termsCheck').checked) { message.textContent = 'Please accept the terms to continue.'; return; }
    if (users[email]) { message.textContent = 'An account with this email already exists in this browser.'; return; }
    users[email] = { name, password }; // demo only; never store real passwords this way
    localStorage.setItem('astraDemoUsers', JSON.stringify(users));
    localStorage.setItem('astraDemoSession', JSON.stringify({ name, email }));
    message.textContent = `Welcome to ASTRA, ${name}! Demo account created.`;
    setTimeout(closeAuth, 1600);
  } else {
    if (!users[email] || users[email].password !== password) {
      message.textContent = 'Demo login not found. Create an account in this browser first.'; return;
    }
    localStorage.setItem('astraDemoSession', JSON.stringify({ name: users[email].name, email }));
    message.textContent = `Welcome back, ${users[email].name}!`;
    setTimeout(closeAuth, 1300);
  }
});

document.getElementById('forgotLink').addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('authMessage').textContent = 'Password reset needs a real authentication service. Please contact the site owner.';
});

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  const status = document.getElementById('contactMessage');
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  status.textContent = 'Sending your enquiry securely…';
  try {
    const response = await fetch('https://formsubmit.co/ajax/rameshvastu77@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: data.get('name'),
        email: data.get('email'),
        interest: data.get('interest'),
        message: data.get('message'),
        _subject: 'New ASTRA website enquiry',
        _template: 'table',
        _captcha: 'true'
      })
    });
    const result = await response.json();
    if (!response.ok || result.success !== 'true') throw new Error(result.message || 'Could not send enquiry');
    status.textContent = 'Thank you! Your enquiry has been submitted. We will get back to you soon.';
    form.reset();
  } catch (error) {
    status.textContent = 'Sorry, your enquiry could not be sent right now. Please try again or contact us by email.';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send enquiry <span>↗</span>';
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
