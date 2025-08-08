// GSAP Animations
class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupAnimations();
        this.setupScrollTriggers();
    }

    setupAnimations() {
        // Card hover animations
        this.setupCardAnimations();
        
        // Button animations
        this.setupButtonAnimations();
        
        // Icon animations
        this.setupIconAnimations();
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.content-card');
        
        cards.forEach(card => {
            // Add hover effect
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    scale: 1.02,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.btn-primary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    scale: 1.05,
                    duration: 0.2,
                    ease: "power2.out"
                });
            });

            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    scale: 1,
                    duration: 0.2,
                    ease: "power2.out"
                });
            });

            button.addEventListener('click', () => {
                gsap.to(button, {
                    scale: 0.95,
                    duration: 0.1,
                    ease: "power2.in",
                    yoyo: true,
                    repeat: 1
                });
            });
        });
    }

    setupIconAnimations() {
        const icons = document.querySelectorAll('.card-icon');
        
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                gsap.to(icon, {
                    rotation: 360,
                    scale: 1.1,
                    duration: 0.6,
                    ease: "power2.out"
                });
            });

            icon.addEventListener('mouseleave', () => {
                gsap.to(icon, {
                    rotation: 0,
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });
    }

    setupScrollTriggers() {
        // Animate elements when they come into view
        gsap.utils.toArray('.content-card').forEach((card, index) => {
            gsap.fromTo(card, 
                {
                    opacity: 0,
                    y: 50,
                    scale: 0.9
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        end: "bottom 15%",
                        toggleActions: "play none none reverse"
                    },
                    delay: index * 0.1
                }
            );
        });

        // Animate section headers
        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.fromTo(header,
                {
                    opacity: 0,
                    y: -30
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: header,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }

    // Animation utility methods
    animateElement(element, animation) {
        const animations = {
            fadeIn: {
                from: { opacity: 0, y: 30 },
                to: { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
            },
            slideIn: {
                from: { opacity: 0, x: -50 },
                to: { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
            },
            scaleIn: {
                from: { opacity: 0, scale: 0.8 },
                to: { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
            },
            bounceIn: {
                from: { opacity: 0, scale: 0.3 },
                to: { opacity: 1, scale: 1, duration: 0.8, ease: "bounce.out" }
            }
        };

        const anim = animations[animation];
        if (anim) {
            gsap.fromTo(element, anim.from, anim.to);
        }
    }

    staggerAnimation(elements, animation, stagger = 0.1) {
        const animations = {
            fadeIn: {
                from: { opacity: 0, y: 30 },
                to: { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
            },
            slideIn: {
                from: { opacity: 0, x: -50 },
                to: { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
            }
        };

        const anim = animations[animation];
        if (anim) {
            gsap.fromTo(elements, anim.from, {
                ...anim.to,
                stagger: stagger
            });
        }
    }

    // Success animation
    showSuccess(element) {
        gsap.to(element, {
            scale: 1.2,
            duration: 0.2,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                gsap.to(element, {
                    backgroundColor: "#4CAF50",
                    color: "white",
                    duration: 0.3
                });
            }
        });
    }

    // Error animation
    showError(element) {
        gsap.to(element, {
            x: [-10, 10, -10, 10, 0],
            duration: 0.5,
            ease: "power2.out"
        });
    }

    // Loading animation
    showLoading(element) {
        gsap.to(element, {
            rotation: 360,
            duration: 1,
            ease: "none",
            repeat: -1
        });
    }

    // Stop loading animation
    stopLoading(element) {
        gsap.killTweensOf(element);
        gsap.to(element, {
            rotation: 0,
            duration: 0.3
        });
    }
}

// Initialize animation manager
document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
});
