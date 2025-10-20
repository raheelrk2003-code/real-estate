    // ===== NAVBAR  JavaScript =====
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Add scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        const currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });



    // ===== CARDS SECTIION SCROLL BUTTONS JavaScript ===== 

    // Copilot Generated - commented out
    // const scrollLeftBtn = document.getElementById('scrollLeft');
    // const scrollRightBtn = document.getElementById('scrollRight');
    // const cardsWrapper = document.getElementById('cardsWrapper');
    // scrollLeftBtn.addEventListener('click', () => {
    //     cardsWrapper.scrollBy({
    //         left: -300,
    //         behavior: 'smooth'
    //     });
    // });
    // scrollRightBtn.addEventListener('click', () => {
    //     cardsWrapper.scrollBy({
    //         left: 300,
    //         behavior: 'smooth'
    //     });
    // });
    const wrapper = document.getElementById('cardsWrapper');
    const leftBtn = document.getElementById('scrollLeft');
    const rightBtn = document.getElementById('scrollRight');

    function updateButtons() {
        const scrollLeft = wrapper.scrollLeft;
        const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;

        leftBtn.disabled = scrollLeft <= 0;
        rightBtn.disabled = scrollLeft >= maxScroll - 5;
    }

    leftBtn.addEventListener('click', () => {
        const cardWidth = wrapper.querySelector('.property-card').offsetWidth;
        wrapper.scrollBy({ left: -(cardWidth + 20), behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
        const cardWidth = wrapper.querySelector('.property-card').offsetWidth;
        wrapper.scrollBy({ left: cardWidth + 20, behavior: 'smooth' });
    });

    wrapper.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    updateButtons();

        

    // ===== ABOUT JavaScript =====




    // ===== TESTIMONIALS JavaScript =====
    const container = document.getElementById('testimonialsContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    const cards = document.querySelectorAll('.testimonial-card');
    const totalCards = cards.length;

    function updateScroll() {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20;
        const scrollAmount = (cardWidth + gap) * currentIndex;
        container.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateScroll();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < totalCards - 1) {
            currentIndex++;
            updateScroll();
        }
    });

    // Touch swipe detection
    let touchStartX = 0;
    let touchEndX = 0;

    container.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    container.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchStartX - touchEndX > 50 && currentIndex < totalCards - 1) {
            currentIndex++;
            updateScroll();
        }
        if (touchEndX - touchStartX > 50 && currentIndex > 0) {
            currentIndex--;
            updateScroll();
        }
    }

    // Update current index based on scroll position
    container.addEventListener('scroll', () => {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20;
        const scrollLeft = container.scrollLeft;
        currentIndex = Math.round(scrollLeft / (cardWidth + gap));
    });



    // ===== STATISTICS JavaScript =====
    // ===== VIDEO JavaScript =====
    // Intersection Observer for fade/scroll animations
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    document.querySelectorAll('.stat-item, .stat-card').forEach(item => {
      observer.observe(item);
    });

    // Button hover effect
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
      });
    });

    // Number animation on hover
    document.querySelectorAll('.stat-number').forEach(stat => {
      stat.addEventListener('mouseenter', function() {
        this.classList.add('counting');
        setTimeout(() => this.classList.remove('counting'), 500);
      });
    });



    // Play button click animation
    const playButton = document.querySelector('.play-button');
    if (playButton) {
      playButton.addEventListener('click', function() {
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 200);
      });
    }



    // ===== SUBSCRIPTION JavaScript =====
    const form = document.getElementById('subscriptionForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Submitting';

        // Simulate API call
        setTimeout(() => {
            // Remove loading state
            submitBtn.classList.remove('loading');
            submitBtn.textContent = 'Submit';

            // Show success message
            successMessage.classList.add('show');

            // Clear input
            emailInput.value = '';

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        }, 1500);
    });

    // Remove success message when user starts typing again
    emailInput.addEventListener('focus', () => {
        successMessage.classList.remove('show');
    });

