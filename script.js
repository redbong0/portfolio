/**
 * 포트폴리오 웹사이트 - Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    // 모바일 메뉴 토글
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });

        // 모바일 메뉴 링크 클릭 시 메뉴 닫기
        mobileNavLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // 스크롤 시 헤더 스타일 변경
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(139, 0, 0, 0.98), rgba(0, 100, 0, 0.98))';
        } else {
            header.style.background = 'linear-gradient(135deg, rgba(139, 0, 0, 0.95), rgba(0, 100, 0, 0.95))';
        }
        lastScroll = currentScroll;
    });

    // 폼 제출 처리
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // 실제 프로젝트에서는 여기서 서버로 전송
            console.log('Contact form submitted:', { name, email, message });

            // 사용자에게 피드백 (간단한 alert, 실제로는 토스트 메시지 권장)
            alert('메시지가 전송되었습니다! 곧 연락드리겠습니다.');

            contactForm.reset();
        });
    }

    // 스크롤 애니메이션 (섹션 진입 시 페이드인)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 프로젝트 카드 애니메이션
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(function (card, index) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // 연락처 폼 애니메이션
    const contactFormEl = document.querySelector('.contact-form');
    if (contactFormEl) {
        contactFormEl.style.opacity = '0';
        contactFormEl.style.transform = 'translateY(30px)';
        contactFormEl.style.transition = 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s';
        observer.observe(contactFormEl);
    }
});
