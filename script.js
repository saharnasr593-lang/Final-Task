// 0. زر عرض رسالة ترحيبية
const welcomeBtn = document.getElementById('welcomeBtn');
welcomeBtn.addEventListener('click', function () {
    alert('أهلاً بكِ في صفحة بحث منصات التعليم الإلكتروني - إعداد سحر نصر الدين (2502720)');
});

// 1. تفعيل وإلغاء الوضع الليلي (Dark Mode)
const darkModeBtn = document.getElementById('darkModeBtn');
darkModeBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        darkModeBtn.textContent = '☀️ الوضع النهاري';
    } else {
        darkModeBtn.textContent = '🌙 الوضع الليلي';
    }
});

// 2. التحكم في تكبير وتصغير حجم الخط للقراءة المريحة
let currentFontSize = 16;
const increaseFontBtn = document.getElementById('increaseFontBtn');
const decreaseFontBtn = document.getElementById('decreaseFontBtn');

increaseFontBtn.addEventListener('click', function () {
    if (currentFontSize < 22) {
        currentFontSize += 2;
        document.body.style.fontSize = currentFontSize + 'px';
    }
});

decreaseFontBtn.addEventListener('click', function () {
    if (currentFontSize > 14) {
        currentFontSize -= 2;
        document.body.style.fontSize = currentFontSize + 'px';
    }
});

// 3. إظهار وإخفاء الملخص السريع
const summaryBtn = document.getElementById('summaryBtn');
const quickSummary = document.getElementById('quickSummary');

summaryBtn.addEventListener('click', function () {
    quickSummary.classList.toggle('hidden');
    
    if (quickSummary.classList.contains('hidden')) {
        summaryBtn.textContent = '💡 ملخص سريع';
    } else {
        summaryBtn.textContent = '✖️ إخفاء الملخص';
    }
});