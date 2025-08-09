
class QuantumLoginSystem {
    constructor() {
        this.cursorTrails = [];
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.isLoading = false;
        this.dataPackets = [];

        this.init();
        this.bindEvents();
        this.createStarField();
        this.startParticleSystems();
        this.initCursorEffects();
    }

    init() {
        // Form elements
        this.form = document.getElementById('quantumLoginForm');
        this.usernameInput = document.getElementById('quantumUsername');
        this.passwordInput = document.getElementById('quantumPassword');
        this.loginBtn = document.getElementById('quantumLoginBtn');
        this.spinner = document.getElementById('quantumSpinner');
        this.btnText = document.getElementById('quantumBtnText');
        this.alert = document.getElementById('alertMessage');
        this.forgotLink = document.getElementById('quantumForgot');

        // System elements
        this.cursor = document.getElementById('cursor');
        this.starsField = document.getElementById('starsField');
        this.dataStream = document.getElementById('dataStream');
        this.particleSystem = document.getElementById('particleSystem');
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.initiateQuantumLogin();
        });

        // Mouse tracking
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.updateCursor();
            this.createCursorTrail();
            this.updateHolographicElements();
        });

        // Input effects
        [this.usernameInput, this.passwordInput].forEach(input => {
            input.addEventListener('focus', () => this.activateInputField(input));
            input.addEventListener('blur', () => this.deactivateInputField(input));
            input.addEventListener('input', () => this.validateInputReal(input));
        });

        // Button interactions
        this.loginBtn.addEventListener('mouseenter', () => this.enhanceButton());
        this.loginBtn.addEventListener('mouseleave', () => this.normalizeButton());
        this.loginBtn.addEventListener('click', (e) => this.createQuantumRipple(e));

        // Forgot password
        this.forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.activateRecoveryProtocol();
        });

        // Performance optimization
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseQuantumEffects();
            } else {
                this.resumeQuantumEffects();
            }
        });
    }

    initCursorEffects() {
        document.body.style.cursor = 'none';

        // Hide cursor on mobile
        if (window.innerWidth <= 768) {
            this.cursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        }
    }

    updateCursor() {
        if (this.cursor) {
            this.cursor.style.left = this.mouseX + 'px';
            this.cursor.style.top = this.mouseY + 'px';
        }
    }

    createCursorTrail() {
        if (Math.random() > 0.7) { // Reduce frequency
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = this.mouseX + 'px';
            trail.style.top = this.mouseY + 'px';

            document.body.appendChild(trail);

            setTimeout(() => {
                trail.style.opacity = '0';
                trail.style.transform = 'scale(0)';
            }, 100);

            setTimeout(() => {
                if (trail.parentNode) {
                    trail.remove();
                }
            }, 1000);
        }
    }

    createStarField() {
        const starCount = 100;

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.width = Math.random() * 3 + 1 + 'px';
            star.style.height = star.style.width;
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.animationDuration = (2 + Math.random() * 4) + 's';

            this.starsField.appendChild(star);
        }
    }

    startParticleSystems() {
        // Data packets
        setInterval(() => {
            if (!document.hidden) {
                this.generateDataPacket();
            }
        }, 2000);

        // Energy particles
        setInterval(() => {
            if (!document.hidden) {
                this.generateEnergyParticle();
            }
        }, 1500);
    }

    generateDataPacket() {
        const types = ['oil', 'gas', 'data'];
        const type = types[Math.floor(Math.random() * types.length)];

        const packet = document.createElement('div');
        packet.className = `data-packet packet-${type}`;
        packet.style.left = '-20px';
        packet.style.top = Math.random() * 100 + '%';
        packet.style.animationDelay = Math.random() * 2 + 's';
        packet.style.animationDuration = (10 + Math.random() * 5) + 's';

        this.dataStream.appendChild(packet);

        setTimeout(() => {
            if (packet.parentNode) {
                packet.remove();
            }
        }, 15000);
    }

    generateEnergyParticle() {
        const colors = ['#6366f1', '#f97316', '#fbbf24', '#10b981'];
        const particle = document.createElement('div');

        particle.className = 'energy-particle';
        particle.style.width = (4 + Math.random() * 8) + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 20px ${particle.style.background}`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100vh';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (12 + Math.random() * 8) + 's';

        this.particleSystem.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 20000);
    }

    updateHolographicElements() {
        const shapes = document.querySelectorAll('.geometric-shape');
        const molecules = document.querySelectorAll('.molecule');

        shapes.forEach((shape, index) => {
            const rect = shape.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = (this.mouseX - centerX) * 0.03;
            const deltaY = (this.mouseY - centerY) * 0.03;

            shape.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
        });

        molecules.forEach((molecule, index) => {
            const rect = molecule.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = (this.mouseX - centerX) * 0.02;
            const deltaY = (this.mouseY - centerY) * 0.02;

            molecule.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
        });
    }

    activateInputField(input) {
        const container = input.closest('.quantum-input-container');
        if (container) {
            container.style.transform = 'scale(1.02) translateY(-2px)';
            container.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.2)';

            const glow = container.querySelector('.quantum-input-glow');
            if (glow) {
                glow.style.opacity = '1';
            }
        }

        this.createInputAura(input);
    }

    deactivateInputField(input) {
        const container = input.closest('.quantum-input-container');
        if (container) {
            container.style.transform = 'scale(1)';
            container.style.boxShadow = 'none';

            const glow = container.querySelector('.quantum-input-glow');
            if (glow) {
                glow.style.opacity = '0';
            }
        }
    }

    createInputAura(input) {
        const container = input.closest('.quantum-input-container');
        if (!container) return;

        // Remove any existing aura
        const existingAura = container.querySelector('.input-aura');
        if (existingAura) {
            existingAura.remove();
        }

        const aura = document.createElement('div');
        aura.className = 'input-aura';
        aura.style.cssText = `
                    position: absolute;
                    top: -5px;
                    left: -5px;
                    right: -5px;
                    bottom: -5px;
                    background: linear-gradient(45deg, 
                        rgba(99, 102, 241, 0.2), 
                        rgba(249, 115, 22, 0.2));
                    border-radius: 20px;
                    z-index: 0;
                    animation: aura-pulse 2s infinite ease-in-out;
                    pointer-events: none;
                `;

        container.appendChild(aura);

        setTimeout(() => {
            if (aura.parentNode) {
                aura.remove();
            }
        }, 2000);
    }

    validateInputReal(input) {
        const value = input.value;
        const isValid = value.length >= 3;

        if (isValid) {
            input.style.borderColor = '#10b981';
            input.style.boxShadow = '0 0 0 4px rgba(16, 185, 129, 0.1)';
        } else {
            input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            input.style.boxShadow = 'none';
        }
    }

    enhanceButton() {
        this.loginBtn.style.transform = 'translateY(-5px) scale(1.02)';
        this.loginBtn.style.boxShadow = '0 25px 50px rgba(99, 102, 241, 0.5)';
    }

    normalizeButton() {
        if (!this.isLoading) {
            this.loginBtn.style.transform = 'translateY(0) scale(1)';
            this.loginBtn.style.boxShadow = 'none';
        }
    }

    createQuantumRipple(event) {
        const ripple = document.createElement('div');
        const rect = this.loginBtn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.5;
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: radial-gradient(circle, 
                        rgba(255, 255, 255, 0.4) 0%, 
                        transparent 70%);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: quantum-ripple 0.8s ease-out;
                    pointer-events: none;
                `;

        this.loginBtn.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    initiateQuantumLogin() {
        if (this.isLoading) return;

        const username = this.usernameInput.value.trim();
        const password = this.passwordInput.value.trim();

        if (!username || !password) {
            this.showQuantumAlert('Neural pathways incomplete', 'error');
            this.createErrorEffects();
            return;
        }

        this.startQuantumProcess();

        // Simulate quantum authentication
        setTimeout(() => {
            if (username === 'admin' && password === 'quantum') {
                this.quantumSuccess();
            } else {
                this.quantumError('Neural signature mismatch');
            }
        }, 3000);
    }

    startQuantumProcess() {
        this.isLoading = true;
        this.spinner.style.display = 'inline-block';
        this.btnText.textContent = 'Quantum Processing...';
        this.loginBtn.disabled = true;
        this.loginBtn.style.opacity = '0.8';

        this.createProcessingEffects();
    }

    stopQuantumProcess() {
        this.isLoading = false;
        this.spinner.style.display = 'none';
        this.loginBtn.disabled = false;
        this.loginBtn.style.opacity = '1';
    }

    quantumSuccess() {
        this.stopQuantumProcess();
        this.btnText.textContent = 'Portal Activated!';
        this.loginBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        this.showQuantumAlert('Neural authentication successful', 'success');
        this.createSuccessEffects();

        setTimeout(() => {
            this.initiatePortalTransition();
        }, 2000);
    }

    quantumError(message) {
        this.stopQuantumProcess();
        this.btnText.textContent = 'Initialize Portal';

        this.showQuantumAlert(message, 'error');
        this.createErrorEffects();

        // Reset button
        setTimeout(() => {
            this.loginBtn.style.background = '';
        }, 3000);
    }

    showQuantumAlert(message, type) {
        this.alert.textContent = message;
        this.alert.className = `quantum-alert ${type} show`;

        setTimeout(() => {
            this.alert.classList.remove('show');
        }, 4000);
    }

    createProcessingEffects() {
        // Create processing particles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.generateProcessingParticle();
            }, i * 100);
        }
    }

    generateProcessingParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: #6366f1;
                    border-radius: 50%;
                    box-shadow: 0 0 15px #6366f1;
                    pointer-events: none;
                    z-index: 9999;
                    left: ${this.mouseX}px;
                    top: ${this.mouseY}px;
                    animation: processing-particle 2s ease-out forwards;
                `;

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 2000);
    }

    createSuccessEffects() {
        const colors = ['#10b981', '#34d399', '#6ee7b7'];

        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                            position: fixed;
                            width: 8px;
                            height: 8px;
                            background: ${colors[Math.floor(Math.random() * colors.length)]};
                            border-radius: 50%;
                            box-shadow: 0 0 20px currentColor;
                            pointer-events: none;
                            z-index: 9999;
                            left: 50%;
                            top: 50%;
                            animation: success-explosion 3s ease-out forwards;
                        `;

                document.body.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 3000);
            }, i * 50);
        }
    }

    createErrorEffects() {
        // Shake the login card
        const card = document.querySelector('.login-quantum-card');
        card.style.animation = 'quantum-shake 0.6s ease-in-out';

        setTimeout(() => {
            card.style.animation = 'quantum-float 6s infinite ease-in-out';
        }, 600);

        // Error particles
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                            position: fixed;
                            width: 6px;
                            height: 6px;
                            background: #ef4444;
                            border-radius: 50%;
                            box-shadow: 0 0 15px #ef4444;
                            pointer-events: none;
                            z-index: 9999;
                            left: 50%;
                            top: 50%;
                            animation: error-scatter 1.5s ease-out forwards;
                        `;

                document.body.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 1500);
            }, i * 80);
        }
    }

    initiatePortalTransition() {
        // Create portal effect
        const portal = document.createElement('div');
        portal.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 0;
                    height: 0;
                    background: radial-gradient(circle, 
                        rgba(99, 102, 241, 0.8) 0%, 
                        rgba(16, 185, 129, 0.6) 50%, 
                        transparent 100%);
                    border-radius: 50%;
                    z-index: 10000;
                    animation: portal-expand 2s ease-out forwards;
                `;

        document.body.appendChild(portal);

        setTimeout(() => {
            alert('Welcome to the BPC Quantum Portal!\n\nPortal access granted. Redirecting to neural dashboard...');
            // window.location.href = '/dashboard';
        }, 2000);
    }

    activateRecoveryProtocol() {
        this.showQuantumAlert('Neural recovery protocol initiated', 'success');

        setTimeout(() => {
            alert('Neural Recovery Protocol\n\nQuantum signature recovery requires biometric authentication.\nPlease contact your system administrator for neural pathway restoration.');
        }, 1000);
    }

    pauseQuantumEffects() {
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }

    resumeQuantumEffects() {
        document.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
}

// Additional animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
            @keyframes aura-pulse {
                0%, 100% { opacity: 0.2; transform: scale(1); }
                50% { opacity: 0.4; transform: scale(1.05); }
            }
            
            @keyframes quantum-ripple {
                to { transform: scale(4); opacity: 0; }
            }
            
            @keyframes processing-particle {
                0% { transform: translate(0, 0) scale(1); opacity: 1; }
                100% { 
                    transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(0); 
                    opacity: 0; 
                }
            }
            
            @keyframes success-explosion {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                100% { 
                    transform: translate(-50%, -50%) 
                              translate(${Math.random() * 600 - 300}px, ${Math.random() * 600 - 300}px) 
                              scale(2); 
                    opacity: 0; 
                }
            }
            
            @keyframes error-scatter {
                0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                100% { 
                    transform: translate(-50%, -50%) 
                              translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) 
                              scale(0); 
                    opacity: 0; 
                }
            }
            
            @keyframes quantum-shake {
                0%, 100% { transform: translateX(0) translateY(0); }
                25% { transform: translateX(-15px) translateY(-5px); }
                75% { transform: translateX(15px) translateY(5px); }
            }
            
            @keyframes portal-expand {
                0% { width: 0; height: 0; }
                100% { width: 200vw; height: 200vh; }
            }
        `;
document.head.appendChild(additionalStyles);

// Initialize the quantum system
document.addEventListener('DOMContentLoaded', () => {
    new QuantumLoginSystem();
});

// Performance optimization
if (window.innerWidth <= 768) {
    document.documentElement.style.setProperty('--animation-speed', '0.5');
}