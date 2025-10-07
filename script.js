const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const messageArea = document.getElementById('message-area');

const USERS_KEY = 'code-academy-users';

signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    if (users[username]) {
        showMessage('Username already exists. Please choose another.', false);
    } else {
        users[username] = { password: password };
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        showMessage('Signup successful! You can now log in.', true);
        signupForm.reset();
    }
});

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');

    if (users[username] && users[username].password === password) {
        showMessage('Login successful! Redirecting...', true);
        setTimeout(() => {
            window.location.href = 'welcome.html';
        }, 1000);
    } else {
        showMessage('Invalid username or password.', false);
    }
});

function showMessage(message, isSuccess) {
    messageArea.textContent = message;
    messageArea.className = isSuccess ? 'message-success' : 'message-error';
}
