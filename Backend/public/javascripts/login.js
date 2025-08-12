function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random size between 5px and 15px
                const size = Math.random() * 10 + 5;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                // Random position
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100 + 100}%`;
                
                // Random animation duration between 10s and 20s
                const duration = Math.random() * 10 + 10;
                particle.style.animationDuration = `${duration}s`;
                
                // Random delay
                particle.style.animationDelay = `${Math.random() * 5}s`;
                
                particlesContainer.appendChild(particle);
            }
        }
        
        // Form submission
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            
            const form = document.querySelector('form');
            const loginBtn = document.querySelector('.login-btn');
            
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Change button to loading state
                const originalText = loginBtn.innerHTML;
                loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating';
                loginBtn.disabled = true;
                
                // Simulate login process
                setTimeout(() => {
                    loginBtn.innerHTML = '<i class="fas fa-check"></i> Login Successful';
                    
                    // Reset button after 1.5 seconds
                    setTimeout(() => {
                        loginBtn.innerHTML = originalText;
                        loginBtn.disabled = false;
                        alert('Login successful! (This is a demo)');
                    }, 1500);
                }, 2000);
            });
            
            // Input focus effects
            const inputs = document.querySelectorAll('.input-group input');
            
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentNode.querySelector('i').style.color = '#4a6cf7';
                });
                
                input.addEventListener('blur', function() {
                    this.parentNode.querySelector('i').style.color = '#6c757d';
                });
            });
        });