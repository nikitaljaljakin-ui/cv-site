// Carousel in the header: click the picture to see the next one.
// The list of pictures comes from data/profile.json through the EJS template (data-images attribute).
const carousel = document.querySelector('.carousel');
const targetImage = document.querySelector('.carousel__img');
const images = JSON.parse(carousel.dataset.images);
let i = 0;

carousel.addEventListener('click', () => {
    // fade out, swap the picture, fade in
    targetImage.style.opacity = '0';

    setTimeout(() => {
        i++;
        if (i === images.length) {
            i = 0;
        }

        targetImage.src = images[i].src;
        targetImage.alt = images[i].alt;
        targetImage.style.objectPosition = images[i].position;
        targetImage.style.opacity = '1';
    }, 300);
});
