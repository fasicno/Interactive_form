document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const submitBtn = document.getElementById('submitBtn');
    const formWrapper = document.querySelector('.form-wrapper');
    const resetBtn = document.getElementById('resetBtn');
    const passwordToggle = document.querySelector('.password-toggle');
    const strengthBar = document.querySelector('.strength-bar');

    // Validation Regex Patterns
    const patterns = {
        username: /^[a-zA-Z0-9]{3,20}$/,
        email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    };

    // Live Validation Listeners
    usernameInput.addEventListener('input', () => validateField(usernameInput, patterns.username, 'Username must be 3-20 alphanumeric characters'));
    emailInput.addEventListener('input', () => validateField(emailInput, patterns.email, 'Please enter a valid email address'));
    
    passwordInput.addEventListener('input', () => {
        validatePassword();
        checkPasswordStrength(passwordInput.value);
        if (confirmPasswordInput.value.length > 0) {
            validateConfirmPassword();
        }
    });

    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    // Password Visibility Toggle
    passwordToggle.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update icon based on state
        if (type === 'text') {
            passwordToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
        } else {
            passwordToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
        }
    });

    // Validation Functions
    function validateField(input, pattern, errorMessage) {
        if (input.value.trim() === '') {
            setError(input, 'This field is required');
            return false;
        } else if (!pattern.test(input.value.trim())) {
            setError(input, errorMessage);
            return false;
        } else {
            setSuccess(input);
            return true;
        }
    }

    function validatePassword() {
        if (passwordInput.value.trim() === '') {
            setError(passwordInput, 'Password is required');
            return false;
        } else if (passwordInput.value.length < 8) {
            setError(passwordInput, 'Password must be at least 8 characters');
            return false;
        } else {
            setSuccess(passwordInput);
            return true;
        }
    }

    function validateConfirmPassword() {
        if (confirmPasswordInput.value.trim() === '') {
            setError(confirmPasswordInput, 'Please confirm your password');
            return false;
        } else if (confirmPasswordInput.value !== passwordInput.value) {
            setError(confirmPasswordInput, 'Passwords do not match');
            return false;
        } else {
            setSuccess(confirmPasswordInput);
            return true;
        }
    }

    function checkPasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 8) strength += 1;
        if (password.match(/[a-z]+/)) strength += 1;
        if (password.match(/[A-Z]+/)) strength += 1;
        if (password.match(/[0-9]+/)) strength += 1;
        if (password.match(/[$@#&!]+/)) strength += 1;

        strengthBar.className = 'strength-bar';
        
        if (password.length === 0) {
            strengthBar.style.width = '0';
        } else if (strength <= 2) {
            strengthBar.classList.add('strength-weak');
        } else if (strength <= 4) {
            strengthBar.classList.add('strength-medium');
        } else {
            strengthBar.classList.add('strength-strong');
        }
    }

    function setError(input, message) {
        const inputGroup = input.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');
        
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorDisplay.innerText = message;
    }

    function setSuccess(input) {
        const inputGroup = input.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');
        
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorDisplay.innerText = '';
    }

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isUserValid = validateField(usernameInput, patterns.username, 'Username must be 3-20 alphanumeric characters');
        const isEmailValid = validateField(emailInput, patterns.email, 'Please enter a valid email address');
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();

        if (isUserValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
            // Simulate API Call
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                formWrapper.classList.add('form-success');
            }, 1500);
        } else {
            // Trigger shake animation for all invalid fields
            const invalidInputs = form.querySelectorAll('.input-group.error');
            invalidInputs.forEach(group => {
                group.style.animation = 'none';
                group.offsetHeight; /* trigger reflow */
                group.style.animation = null; 
            });
        }
    });

    // Reset Form
    resetBtn.addEventListener('click', () => {
        formWrapper.classList.remove('form-success');
        form.reset();
        
        // Remove all validation states
        const inputGroups = form.querySelectorAll('.input-group');
        inputGroups.forEach(group => {
            group.classList.remove('success', 'error');
            const errorDisplay = group.querySelector('.error-message');
            if(errorDisplay) errorDisplay.innerText = '';
        });
        
        // Reset password toggle icon
        passwordInput.setAttribute('type', 'password');
        passwordToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
        
        strengthBar.className = 'strength-bar';
        strengthBar.style.width = '0';
    });
});
