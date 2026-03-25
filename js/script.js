function selectRole(element) {
    // Remove selected class from all options
    document.querySelectorAll('.role-option').forEach(el => {
        el.classList.remove('selected');
    });

    // Add selected class to the clicked element
    element.classList.add('selected');

    // Make sure the radio button is actually checked
    const radio = element.querySelector('.role-radio');
    if (radio) {
        radio.checked = true;
    }
}

function goToStep2() {
    // Hide Step 1 elements
    document.getElementById('step1-img').classList.add('d-none');
    document.getElementById('step1-container').classList.add('d-none');

    // Show Step 2 elements
    document.getElementById('step2-img').classList.remove('d-none');
    document.getElementById('step2-container').classList.remove('d-none');
}

function togglePassword() {
    const passwordInput = document.getElementById('passwordInput');
    const toggleIcon = document.getElementById('togglePasswordIcon');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('bi-eye');
        toggleIcon.classList.add('bi-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('bi-eye-slash');
        toggleIcon.classList.add('bi-eye');
    }
}

function toggleSidebar() {
    document.body.classList.toggle('sidebar-collapsed');
}
