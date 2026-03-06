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