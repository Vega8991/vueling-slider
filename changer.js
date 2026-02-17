setTimeout(function () {

    const slideActivo = document.querySelector('.vy-carousel_item.active');

    if (slideActivo) {
        const picture = slideActivo.querySelector('picture');
        if (picture) {
            picture.remove();
        }

        const wrapImg = slideActivo.querySelector('.vy-carousel-wrap_img');
        if (wrapImg) {
            wrapImg.style.backgroundImage = 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200)';
            wrapImg.style.backgroundSize = 'cover';
        }

        const imagen = slideActivo.querySelector('.vy-carousel-img');
        if (imagen) {
            imagen.src = 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200';
            imagen.srcset = '';
        }
    }

}, 3000);
