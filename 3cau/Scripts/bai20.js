$(document).ready(function () {
  const $slides = $(".slides img");
  const totalSlides = $slides.length;
  const visibleSlides = 5; 
  let currentIndex = 0;

  function showSlides() {
    $slides.hide(); 
    for (let i = 0; i < visibleSlides; i++) {
      const index = (currentIndex + i) % totalSlides; 
      $slides.eq(index).show();
    }
  }

  $("#next").click(function () {
    currentIndex++;
    if (currentIndex > totalSlides - visibleSlides) currentIndex = 0;
    showSlides();
  });

  $("#pre").click(function () {
    currentIndex--;
    if (currentIndex < 0) currentIndex = totalSlides - visibleSlides;
    showSlides();
  });

  showSlides();
});
