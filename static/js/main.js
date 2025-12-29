// TASK MANAGER PRO - JavaScript
// Modern interactivity and animations

document.addEventListener('DOMContentLoaded', function() {
    // Auto-hide messages after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                alert.remove();
            }, 300);
        }, 5000);
    });

    // Add animation keyframes for slideOutRight
    if (!document.getElementById('slideOutRightKeyframes')) {
        const style = document.createElement('style');
        style.id = 'slideOutRightKeyframes';
        style.textContent = `
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Form validation
    const forms = document.querySelectorAll('.task-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const title = form.querySelector('#title');
            if (title && !title.value.trim()) {
                e.preventDefault();
                alert('Please enter a task title');
                title.focus();
            }
        });
    });

    // Confirm delete action
    const deleteForm = document.querySelector('.delete-form');
    if (deleteForm) {
        deleteForm.addEventListener('submit', function(e) {
            const confirmed = confirm('Are you absolutely sure you want to delete this task?');
            if (!confirmed) {
                e.preventDefault();
            }
        });
    }

    // Animate task cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Search input live feedback
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.style.borderColor = 'var(--primary)';
            } else {
                this.style.borderColor = 'var(--gray-light)';
            }
        });
    }

    // Priority badge colors animation
    const prioritySelects = document.querySelectorAll('select[name="priority"]');
    prioritySelects.forEach(select => {
        select.addEventListener('change', function() {
            const colors = {
                'low': '#10b981',
                'medium': '#3b82f6',
                'high': '#f59e0b',
                'urgent': '#ef4444'
            };
            this.style.borderColor = colors[this.value] || 'var(--gray-light)';
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading state to form submissions
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
        const form = button.closest('form');
        if (form) {
            form.addEventListener('submit', function(e) {
                // Only show processing if form is valid
                if (this.checkValidity()) {
                    button.disabled = true;
                    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                }
            });
        }
    });

    // Character counter for textarea
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        const maxLength = 500;
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.textAlign = 'right';
        counter.style.fontSize = '0.875rem';
        counter.style.color = 'var(--gray)';
        counter.style.marginTop = '0.5rem';
        textarea.parentNode.appendChild(counter);

        function updateCounter() {
            const remaining = maxLength - textarea.value.length;
            counter.textContent = `${textarea.value.length} / ${maxLength} characters`;
            if (remaining < 50) {
                counter.style.color = 'var(--danger)';
            } else {
                counter.style.color = 'var(--gray)';
            }
        }

        textarea.addEventListener('input', updateCounter);
        updateCounter();
    });

    // Add hover effect to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    console.log('TaskMaster Pro initialized successfully! 🚀');
});
