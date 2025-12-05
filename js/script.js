// ฟังก์ชันสำหรับเลือกตัวเลขแบบสุ่มเพื่อแสดงในหน้าแรก
function getRandomNumbers() {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const shuffled = numbers.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
}

// เพิ่มเอฟเฟกต์ hover ให้กับการ์ด
document.addEventListener('DOMContentLoaded', function() {
    // เพิ่มเอฟเฟกต์ hover ให้กับการ์ดตัวเลข
    const numberCards = document.querySelectorAll('.number-card');
    numberCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(209, 162, 196, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 20px rgba(209, 162, 196, 0.2)';
        });
    });
    
    // เพิ่มเอฟเฟกต์ hover ให้กับการ์ดคุณสมบัติ
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // เพิ่มการเลื่อนแบบนุ่มเมื่อคลิกที่ลิงก์ภายในหน้า
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // เพิ่มฟังก์ชันการเลือกตัวเลขแบบสุ่มในหน้าแรก
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        const randomNumbers = getRandomNumbers();
        console.log('ตัวเลขสุ่มสำหรับวันนี้:', randomNumbers);
    }
    
    // เพิ่มเอฟเฟกต์ parallax ให้กับภาพประกอบในหน้าแรก
    if (document.querySelector('.hero-illustration')) {
        document.addEventListener('mousemove', function(e) {
            const heroIllustration = document.querySelector('.hero-illustration');
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            heroIllustration.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    }
});

// ฟังก์ชันสำหรับยืนยันก่อนเปิดแอปพลิเคชันภายนอก
function confirmExternalLink(url, appName) {
    if (confirm(`คุณกำลังจะเปิด ${appName} ต้องการดำเนินการต่อหรือไม่?`)) {
        window.open(url, '_blank');
    }
}

// เพิ่ม event listener ให้กับลิงก์ภายนอก
document.addEventListener('DOMContentLoaded', function() {
    const externalLinks = document.querySelectorAll('a[href*="line.me"], a[href*="facebook.com"]');
    externalLinks.forEach(link => {
        if (link.href.includes('line.me')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                confirmExternalLink(this.href, 'LINE');
            });
        } else if (link.href.includes('facebook.com')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                confirmExternalLink(this.href, 'Facebook');
            });
        }
    });
});

// ฟังก์ชันสำหรับแสดงข้อความต้อนรับแบบสุ่ม
function showRandomWelcomeMessage() {
    const messages = [
        "ยินดีต้อนรับสู่โลกแห่งพลังตัวเลข",
        "เริ่มต้นเดินทางแห่งความรู้ทางจิตวิญญาณ",
        "ค้นพบความหมายลึกซึ้งของตัวเลข",
        "เชื่อมโยงพลังแห่งจักรวาลกับชีวิตคุณ",
        "เปิดใจรับพลังบวกจากตัวเลข"
    ];
    
    const randomIndex = Math.floor(Math.random() * messages.length);
    return messages[randomIndex];
}

// แสดงข้อความต้อนรับเมื่อโหลดหน้า
window.addEventListener('load', function() {
    const welcomeMsg = showRandomWelcomeMessage();
    console.log(welcomeMsg); // แสดงในคอนโซลสำหรับข้อมูล
    
    // เพิ่ม notification แบบง่าย (ใช้ HTML element แทนการแจ้งเตือนระบบ)
    const notification = document.createElement('div');
    notification.className = 'welcome-notification';
    notification.textContent = welcomeMsg;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #f8cdda, #d1a2c4);
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // แสดง notification หลังจาก 1 วินาที
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 1000);
    
    // ซ่อน notification หลังจาก 5 วินาที
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 5000);
});