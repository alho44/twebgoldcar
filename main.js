let currentIndex = 0;
const items = document.querySelectorAll('.imgcarr');

function showSlide(index) {
items.forEach((item, i) => {
    item.style.display = (i === index) ? 'block' : 'none';
  });
}

document.getElementById('next').addEventListener('click', function() {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : items.length - 1;
        showSlide(currentIndex);
});

document.getElementById('prev').addEventListener('click', function() {
        currentIndex = (currentIndex < items.length - 1) ? currentIndex + 1 : 0;
        showSlide(currentIndex);

});

showSlide(currentIndex);