// ================================================================
// VARIABLES
// ================================================================
let currentScreen = 1;
const totalScreens = 5;
let generatedOTP = '';

// ================================================================
// SCREEN NAVIGATION
// ================================================================
function goToScreen(screenNumber) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(`screen${screenNumber}`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenNumber;
        updateProgressBar(screenNumber);
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================================================================
// PROGRESS BAR
// ================================================================
function updateProgressBar(screenNumber) {
    for (let i = 1; i <= totalScreens; i++) {
        const step = document.getElementById(`step${i}`);
        step.classList.remove('active', 'done');
        if (i < screenNumber) {
            step.classList.add('done');
        } else if (i === screenNumber) {
            step.classList.add('active');
        }
    }
}

// ================================================================
// SEND OTP (SIMULATED)
// ================================================================
function sendOTP() {
    const email = document.getElementById('parentEmail').value.trim();
    
    // Validate email
    if (!email) {
        alert('📧 Please enter an email address.');
        document.getElementById('parentEmail').focus();
        document.getElementById('parentEmail').style.borderColor = '#d93025';
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        alert('📧 Please enter a valid email address (e.g., name@domain.com).');
        document.getElementById('parentEmail').focus();
        document.getElementById('parentEmail').style.borderColor = '#d93025';
        return;
    }
    
    // Generate random 6-digit OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Update display email on OTP screen
    document.getElementById('displayEmail').textContent = email;
    
    // Show OTP notification with generated OTP
    const notification = document.getElementById('otpNotification');
    document.getElementById('generatedOtpDisplay').textContent = generatedOTP;
    notification.style.display = 'flex';
    
    // Log for debugging
    console.log(`📧 OTP sent to ${email}: ${generatedOTP}`);
    
    // Navigate to OTP screen
    goToScreen(3);
    
    // Auto-focus OTP input after transition
    setTimeout(() => {
        document.getElementById('otp').focus();
    }, 400);
}

// ================================================================
// VERIFY OTP
// ================================================================
function verifyOTP() {
    const otpInput = document.getElementById('otp');
    const enteredOTP = otpInput.value.trim();
    
    // Check if OTP was generated
    if (!generatedOTP) {
        alert('⚠️ Please click "Send OTP" first to generate an OTP.');
        return;
    }
    
    // Check if empty
    if (enteredOTP.length === 0) {
        alert('📝 Please enter the OTP.');
        otpInput.style.borderColor = '#d93025';
        otpInput.style.boxShadow = '0 0 0 4px rgba(217,48,37,0.12)';
        setTimeout(() => {
            otpInput.style.borderColor = '#dadce0';
            otpInput.style.boxShadow = 'none';
        }, 1500);
        return;
    }
    
    // Verify OTP
    if (enteredOTP === generatedOTP) {
        // Correct OTP - Success!
        otpInput.style.borderColor = '#34a853';
        otpInput.style.boxShadow = '0 0 0 4px rgba(52,168,83,0.12)';
        setTimeout(() => {
            goToScreen(4);
        }, 500);
    } else {
        // Wrong OTP
        otpInput.style.borderColor = '#d93025';
        otpInput.style.boxShadow = '0 0 0 4px rgba(217,48,37,0.12)';
        alert(`❌ Wrong OTP! The correct OTP is: ${generatedOTP}`);
        otpInput.value = '';
        setTimeout(() => {
            otpInput.style.borderColor = '#dadce0';
            otpInput.style.boxShadow = 'none';
        }, 1500);
    }
}

// ================================================================
// AUTO-FILL OTP (DEMO MODE)
// ================================================================
function autoFillOTP() {
    if (!generatedOTP) {
        alert('⚠️ Please click "Send OTP" first to generate an OTP.');
        return;
    }
    
    const otpInput = document.getElementById('otp');
    otpInput.value = generatedOTP;
    otpInput.style.borderColor = '#34a853';
    otpInput.style.boxShadow = '0 0 0 4px rgba(52,168,83,0.12)';
    
    // Auto-verify after 0.5 seconds
    setTimeout(() => {
        goToScreen(4);
    }, 500);
}

// ================================================================
// RESEND OTP
// ================================================================
function resendOTP() {
    // Generate new OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Update display
    document.getElementById('generatedOtpDisplay').textContent = generatedOTP;
    document.getElementById('otp').value = '';
    document.getElementById('otp').focus();
    
    // Show notification again
    const notification = document.getElementById('otpNotification');
    notification.style.display = 'flex';
    notification.style.animation = 'none';
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.5s ease';
    }, 10);
    
    console.log(`🔄 New OTP generated: ${generatedOTP}`);
    alert(`🔄 New OTP generated: ${generatedOTP}`);
}

// ================================================================
// CONSENT TOGGLE
// ================================================================
function toggleConsent(element) {
    const toggleSpan = element.querySelector('.toggle');
    
    // Can't toggle disabled items (law restriction)
    if (element.classList.contains('disabled')) {
        return;
    }
    
    if (toggleSpan.textContent.trim() === 'ON') {
        toggleSpan.textContent = 'OFF';
        toggleSpan.className = 'toggle inactive';
    } else {
        toggleSpan.textContent = 'ON';
        toggleSpan.className = 'toggle active';
    }
}

// ================================================================
// RESET FLOW
// ================================================================
function resetFlow() {
    // Reset consent toggles
    document.querySelectorAll('.consent-card.optional .toggle').forEach(t => {
        t.textContent = 'ON';
        t.className = 'toggle active';
    });
    
    // Clear all inputs
    document.querySelectorAll('input').forEach(input => {
        if (input.type !== 'date') {
            input.value = '';
        }
    });
    
    // Reset date input
    const dob = document.getElementById('dob');
    if (dob) dob.value = '';
    
    // Clear OTP
    generatedOTP = '';
    document.getElementById('otpNotification').style.display = 'none';
    document.getElementById('otp').value = '';
    
    // Go back to screen 1
    goToScreen(1);
}

// ================================================================
// KEYBOARD SUPPORT (Enter key)
// ================================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const activeScreen = document.querySelector('.screen.active');
        if (activeScreen) {
            const btn = activeScreen.querySelector('.btn-primary');
            if (btn) {
                btn.click();
            }
        }
    }
});

// ================================================================
// OTP AUTO-FORMAT (Only numbers, max 6 digits)
// ================================================================
document.getElementById('otp')?.addEventListener('input', function(e) {
    this.value = this.value.replace(/\D/g, '').slice(0, 6);
});

// ================================================================
// AUTO-PROGRESS ON DATE SELECT
// ================================================================
document.getElementById('dob')?.addEventListener('change', function() {
    if (this.value) {
        setTimeout(() => goToScreen(2), 500);
    }
});

// ================================================================
// EMAIL VALIDATION INDICATOR
// ================================================================
document.getElementById('parentEmail')?.addEventListener('input', function() {
    if (this.value.includes('@') && this.value.includes('.')) {
        this.style.borderColor = '#34a853';
        this.style.boxShadow = '0 0 0 4px rgba(52,168,83,0.12)';
    } else if (this.value.length > 0) {
        this.style.borderColor = '#d93025';
        this.style.boxShadow = '0 0 0 4px rgba(217,48,37,0.12)';
    } else {
        this.style.borderColor = '#dadce0';
        this.style.boxShadow = 'none';
    }
});

// ================================================================
// INIT
// ================================================================
console.log('═══════════════════════════════════════════════════════');
console.log('  🎬 YouTube Parental Consent Prototype Loaded');
console.log('═══════════════════════════════════════════════════════');
console.log('  ✅ DPDP Act, 2023 Compliant Flow');
console.log('  ✅ Verifiable Parental Consent Implemented');
console.log('  ✅ Data Minimization Applied');
console.log('  ✅ Tracking & Targeting Disabled for Children');
console.log('  ✅ Simulated OTP System Active');
console.log('═══════════════════════════════════════════════════════');
console.log('  📧 How OTP works:');
console.log('     1. Enter email → Click "Send OTP"');
console.log('     2. OTP appears on screen (simulated)');
console.log('     3. Enter OTP or click "Auto-Fill OTP"');
console.log('═══════════════════════════════════════════════════════');