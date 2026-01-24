// 1. التحكم في القائمة الجانبية (Navbar)
const navbar = document.querySelector(".navbar");
const bars = document.querySelector(".fa-bars");
const xmark = document.querySelector(".fa-xmark");
const humburgerMenu = document.querySelector(".humburger");

if (humburgerMenu) {
    humburgerMenu.addEventListener("click", () => {
        bars.classList.toggle("active");
        xmark.classList.toggle("active");
        navbar.classList.toggle("active");
    });
}

// إغلاق المنيو عند الضغط على أي رابط
document.querySelectorAll(".navbar ul li a").forEach(link => {
    link.addEventListener("click", () => {
        if(navbar.classList.contains("active")){
            navbar.classList.remove("active");
            bars.classList.add("active");     
            xmark.classList.remove("active");
        }
    });
});

// 2. إرسال البيانات إلى تليجرام (شات خاص)
document.getElementById('telegramForm').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const submitBtn = document.getElementById('submitBtn');
    const successPopup = document.getElementById('successPopup'); 
    
    // بياناتك الشخصية المعتمدة
    const token = "8324938300:AAGZKdUw4M_91EIlakoEWKLzR4pTiSKXNBI";
    const chat_id = "2077854446"; 

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    // تغيير شكل الزرار أثناء الإرسال
    submitBtn.disabled = true;
    submitBtn.innerText = "جاري الإرسال...";

    // تجميع البيانات من الفورمة
    const formData = new FormData(this);
    let message = "<b>📩 حجز موعد جديد (خاص)</b>\n";
    message += "------------------------------\n";
    
    formData.forEach((value, key) => {
        message += `<b>${key}:</b> ${value}\n`;
    });

    // إرسال الطلب عبر Fetch API
    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chat_id,
            text: message,
            parse_mode: 'HTML'
        })
    })
    .then(response => {
        if (response.ok) {
            // إظهار رسالة النجاح الشيك
            successPopup.classList.add('show');
            
            // تختفي بعد 5 ثواني (5000 مللي ثانية)
            setTimeout(() => {
                successPopup.classList.remove('show');
            }, 5000); 

            this.reset(); // تفريغ الفورمة
        } else {
            alert("خطأ: تأكد من الضغط على Start داخل البوت أولاً.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("فشل الاتصال بالإنترنت.");
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = "إرسال الطلب";
    });
});

