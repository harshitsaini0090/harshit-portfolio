document.addEventListener("DOMContentLoaded", () => {

const bars = document.querySelectorAll(".bar span");

bars.forEach(bar => {

    const finalWidth = bar.style.width;
    bar.style.width = "0";

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                bar.style.transition = "width 2s ease";
                bar.style.width = finalWidth;

            } else {

                bar.style.width = "0";

            }

        });

    }, { threshold: 0.6 });

    observer.observe(bar);

});

});







const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("scroll-show");
}

});
});

document.querySelectorAll(".scroll-left, .scroll-right").forEach((el)=>{
observer.observe(el);
});





// Contact Form Submission
let contactForm = document.getElementById("contactForm");

if(contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Page ko reload hone se rokega

        // Submit button ka text "Sending..." kar denge taaki user ko pata chale
        let submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.innerText = "Sending...";

        let formData = new FormData(this);

        // Formsubmit ki API par data send kar rahe hain
        fetch("https://formsubmit.co/ajax/sharshit452@gmail.com", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            // Yahan aayega aapka Success Popup
            alert("Message Successfully Submitted! 🎉"); 
            
            // Form ko khali kar dega
            contactForm.reset(); 
            // Button ka text wapas normal kar dega
            submitBtn.innerText = "Send Message"; 
        })
        .catch(error => {
            // Agar internet issue ya kuch error ho toh ye Popup aayega
            alert("Oops! Kuch galat ho gaya, please try again.");
            submitBtn.innerText = "Send Message";
        });
    });
}



// --- Certificate Popup Logic ---
const modal = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImage");
const closeBtn = document.querySelector(".close-popup");
const certImages = document.querySelectorAll(".cards img");

// Har certificate image par click event lagana
certImages.forEach(img => {
    img.addEventListener("click", function() {
        modal.style.display = "flex"; // Popup dikhao
        popupImg.src = this.src; // Jo image click hui hai, wahi popup mein dalo
    });
});

// 'X' button par click karne se popup band ho jayega
closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
});

// Image ke bahar (black area) par click karne se bhi popup band ho jayega
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});