document.querySelectorAll(".faq-header").forEach(header => {
    header.addEventListener("click", () => {
      const body = header.nextElementSibling;
      const arrow = header.querySelector(".arrow");

      if (body.style.maxHeight) {
        body.style.maxHeight = null;
        arrow.style.transform = "rotate(0deg)";
      } else {
        body.style.maxHeight = body.scrollHeight + "px";
        arrow.style.transform = "rotate(180deg)";
      }
    });
  });


  let index = 0;
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");

slides.forEach((_, i)=>{
  const dot = document.createElement("span");
  dot.onclick = ()=>showSlide(i);
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.children;

function showSlide(i){
  slides[index].classList.remove("active");
  dots[index].classList.remove("active");
  index = (i + slides.length) % slides.length;
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

document.getElementById("next").onclick = ()=>showSlide(index+1);
document.getElementById("prev").onclick = ()=>showSlide(index-1);

dots[0].classList.add("active");

setInterval(()=>showSlide(index+1),15000);

/* SCROLL TO TOP */
const topBtn = document.getElementById("topBtn");
window.onscroll = ()=>{
  topBtn.style.display = window.scrollY > 200 ? "block" : "none";
}
topBtn.onclick = ()=>window.scrollTo({top:0,behavior:"smooth"});
