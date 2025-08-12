document.addEventListener('DOMContentLoaded', function() {
            const inputs = document.querySelectorAll('.input-group input');
            const passwordInput = document.getElementById('password');
            const strengthMeter = document.querySelector('.strength-meter');
            const strengthText = document.getElementById('strength-text');
            
            // Input animations
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentNode.querySelector('i').style.transform = 'translateY(-50%) scale(1.2)';
                });
                
                input.addEventListener('blur', function() {
                    this.parentNode.querySelector('i').style.transform = 'translateY(-50%) scale(1)';
                });
                
                input.addEventListener('input', function() {
                    if (this.checkValidity()) {
                        this.style.boxShadow = '0 0 0 2px rgba(46, 213, 115, 0.5)';
                    } else if (this.value.length > 0) {
                        this.style.boxShadow = '0 0 0 2px rgba(255, 71, 87, 0.5)';
                    } else {
                        this.style.boxShadow = 'none';
                    }
                });
            });
            
            // Password strength checker
            passwordInput.addEventListener('input', function() {
                const password = this.value;
                let strength = 0;
                
                // Check password length
                if (password.length >= 8) strength++;
                
                // Check for lowercase letters
                if (/[a-z]/.test(password)) strength++;
                
                // Check for uppercase letters
                if (/[A-Z]/.test(password)) strength++;
                
                // Check for numbers
                if (/[0-9]/.test(password)) strength++;
                
                // Check for special characters
                if (/[^A-Za-z0-9]/.test(password)) strength++;
                
                // Cap strength at 4
                strength = Math.min(strength, 4);
                
                // Update strength meter
                strengthMeter.setAttribute('data-strength', strength);
                
                // Update strength text
                const strengthMessages = ['none', 'weak', 'medium', 'strong', 'very strong'];
                strengthText.textContent = strengthMessages[strength];
                
                // Update text color based on strength
                const colors = ['#888', '#ff4757', '#ffa502', '#2ed573', '#2ed573'];
                strengthText.style.color = colors[strength];
            });
            
            // Form submission
            const form = document.querySelector('form');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Add loading animation
                const button = this.querySelector('button');
                const originalText = button.innerHTML;
                button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
                button.disabled = true;
                
                // Simulate registration process
                setTimeout(() => {
                    button.innerHTML = '<i class="fas fa-check"></i> Account created!';
                    
                    // Redirect after delay
                    setTimeout(() => {
                        alert('Registration successful! (This is a demo)');
                        button.innerHTML = originalText;
                        button.disabled = false;
                    }, 1000);
                }, 2000);
            });
        });