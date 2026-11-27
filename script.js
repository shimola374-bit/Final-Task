// التفاعل مع أزرار الصفحة باستخدام JavaScript

const welcomeButton = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeBtn");

// عرض رسالة ترحيب عند الضغط على الزر
welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلاً وسهلاً بكِ في صفحة التقرير، نتمنى لكِ قراءة ممتعة!";
});

// تغيير لون خلفية الصفحة عند الضغط على الزر
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("alternate-theme");

    if (document.body.classList.contains("alternate-theme")) {
        themeButton.textContent = "العودة إلى اللون الأصلي";
    } else {
        themeButton.textContent = "تغيير لون الصفحة";
    }
});
