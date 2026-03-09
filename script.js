// script.js
document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Reveal Elements on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // GDPR Cookie Consent Logic
    const cookieBanner = document.getElementById('cookie-banner');
    const btnAccept = document.getElementById('accept-cookies');
    const btnReject = document.getElementById('reject-cookies');

    // Check if consent has already been given
    const consent = localStorage.getItem('astrocore_cookie_consent');

    if (!consent) {
        // Show banner with slight delay for UX
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    } else if (consent === 'accepted') {
        loadAnalytics(); // Load non-essential scripts
    }

    // Accept Cookies
    if (btnAccept) {
        btnAccept.addEventListener('click', () => {
            localStorage.setItem('astrocore_cookie_consent', 'accepted');
            cookieBanner.classList.remove('show');
            loadAnalytics();
        });
    }

    // Reject Cookies
    if (btnReject) {
        btnReject.addEventListener('click', () => {
            localStorage.setItem('astrocore_cookie_consent', 'rejected');
            cookieBanner.classList.remove('show');
            // Strictly NO analytics or profiling scripts will be loaded
        });
    }

    function loadAnalytics() {
        console.log('✅ Cookies accepted: Loading analytics & tracking scripts...');
        // Here you would inject your GTM, Google Analytics, etc.
        // Example:
        // const script = document.createElement('script');
        // script.src = "https://www.googletagmanager.com/gtag/js?id=YOUR-ID";
        // document.head.appendChild(script);
    }
});
