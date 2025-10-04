
//Selecting elemnts
const carousel = document.getElementById('carousel');
const nextBtn = document.querySelector('.button-next');
const prevBtn = document.querySelector('.button-prev');
let slides = document.querySelectorAll('.slide');


//fading function
let currentIndex = 0;
showSlide(currentIndex); //make the first slide work once the webpage is uploaded

function showSlide(index) {
    for (let i = 0; i < slides.length; i++) {
      if (i === index) {
        slides[i].style.opacity = "1";  
      } else {
        slides[i].style.opacity = "0";  
      }
    }
  }

  setInterval(function(){
    currentIndex++;

    if (currentIndex >= slides.length) currentIndex = 0;
    showSlide(currentIndex);
  }, 5000); 


//nextBtn mouse event
nextBtn.addEventListener('click', nextSlide);


function nextSlide() {
    currentIndex++;      
  if (currentIndex >= slides.length)  
    currentIndex = 0; 
  showSlide(currentIndex);         
  }
 
//prevBtn mouse event
prevBtn.addEventListener('click', prevSlide);


function prevSlide() {
    currentIndex--;      
  if (currentIndex < 0)  
    currentIndex = images.length - 1;
  showSlide(currentIndex);         
  }

  //Create an element (a text under the carousel)
  let navHint = document.createElement('div');

navHint.textContent = "Click the arrows to see more images!";

navHint.style.textAlign = 'center';
navHint.style.marginTop = '10px';
navHint.style.color = '#4A5568';
navHint.style.fontSize = '16px';

carousel.parentNode.insertBefore(navHint, carousel.nextSibling);


//Replace text "see more" using innerHTML
const seeMore = document.querySelector('.see-more');


seeMore.addEventListener('click', replaceText);

function replaceText(e) {

    seeMore.innerHTML = `and connect with nature in ways you never imagined. Whether you're seeking thrilling outdoor adventures, cultural experiences, or peaceful moments in nature, 
    Canada offers something for everyone. Every visit promises new discoveries and unforgettable experiences that will stay with you long after you leave.`;
     seeMore.style.color = ' #1C3B2E'; 
     seeMore.style.fontWeight = 'normal'; 
     seeMore.style.fontSize = '18px';   
  
}


