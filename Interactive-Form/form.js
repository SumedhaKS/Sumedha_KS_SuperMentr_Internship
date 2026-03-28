function setError(inputId, errorId, message) {
    document.getElementById(inputId).className = 'invalid';
    document.getElementById(errorId).textContent = message;
    return false;
}

function setValid(inputId, errorId) {
    document.getElementById(inputId).className = 'valid';
    document.getElementById(errorId).textContent = '';
    return true;
}

function validateName() {
    const val = document.getElementById('fullName').value.trim();
    if (!val) return setError('fullName', 'nameError', 'Full name is required.');
    if (val.length < 3) return setError('fullName', 'nameError', 'Name must be at least 3 characters.');
    if (!/^[a-zA-Z\s]+$/.test(val)) return setError('fullName', 'nameError', 'Name can only contain letters.');
    return setValid('fullName', 'nameError');
}

function validateEmail() {
    const val = document.getElementById('email').value.trim();
    if (!val) return setError('email', 'emailError', 'Email is required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return setError('email', 'emailError', 'Enter a valid email address.');
    return setValid('email', 'emailError');
}

function validatePhone() {
    const val = document.getElementById('phone').value.trim();
    if (!val) return setError('phone', 'phoneError', 'Phone number is required.');
    if (!/^\d{10}$/.test(val)) return setError('phone', 'phoneError', 'Enter a valid 10-digit phone number.');
    return setValid('phone', 'phoneError');
}

function validatePassword() {
    const val = document.getElementById('password').value;
    if (!val) return setError('password', 'passwordError', 'Password is required.');
    if (val.length < 8) return setError('password', 'passwordError', 'Password must be at least 8 characters.');
    if (!/[A-Z]/.test(val)) return setError('password', 'passwordError', 'Include at least one uppercase letter.');
    if (!/[0-9]/.test(val)) return setError('password', 'passwordError', 'Include at least one number.');
    return setValid('password', 'passwordError');
}

function validateConfirm() {
    const pass = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    if (!confirm) return setError('confirmPassword', 'confirmError', 'Please confirm your password.');
    if (pass !== confirm) return setError('confirmPassword', 'confirmError', 'Passwords do not match.');
    return setValid('confirmPassword', 'confirmError');
}

document.getElementById('fullName').addEventListener('blur', validateName);
document.getElementById('email').addEventListener('blur', validateEmail);
document.getElementById('phone').addEventListener('blur', validatePhone);
document.getElementById('password').addEventListener('blur', validatePassword);
document.getElementById('confirmPassword').addEventListener('blur', validateConfirm);

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const results = [validateName(), validateEmail(), validatePhone(), validatePassword(), validateConfirm()];
    if (results.every(Boolean)) {
        document.getElementById('signupForm').style.display = 'none';
        document.getElementById('successMsg').style.display = 'block';
    }
});
