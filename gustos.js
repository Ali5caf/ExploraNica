document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');
    let currentIndex = 0;

    function updateCarousel() {
      const slideWidth = slides[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
    }

    nextButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    });

    prevButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });

    // Ajuste inicial
    window.addEventListener('resize', updateCarousel);
    updateCarousel();

    // Carrusel automático
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }, 5000);
  });


  function showCategory(categoriaId) {
    document.querySelector('.botones-gustos').style.display = 'none';
    document.querySelector('.titulo').style.display = 'none';

    // Oculta todos los carruseles
    const todos = document.querySelectorAll('.carousel-container');
    todos.forEach(c => {
      c.style.display = 'none';
    });

    // Muestra solo la categoría elegida
    const carrusel = document.getElementById(categoriaId);
    carrusel.style.display = 'block';
    iniciarCarrusel(carrusel);

    // Mostrar botón volver
    document.getElementById('volver').style.display = 'block';
  }

  function volverTodo() {
  // Oculta todos los carruseles de categoría
  const carruseles = document.querySelectorAll('#carruseles-categorias .carousel-container');
  carruseles.forEach(c => c.style.display = 'none');

  // Muestra el carrusel principal
  const carruselPrincipal = document.querySelector('main > .titulo > .carousel-container');
  if (carruselPrincipal) {
    carruselPrincipal.style.display = 'block';
  }

  // Restaura botones y título
  document.querySelector('.botones-gustos').style.display = 'flex';
  document.querySelector('.titulo').style.display = 'block';

  // Oculta botón volver
  document.getElementById('volver').style.display = 'none';
}


  function iniciarCarrusel(container) {
    const track = container.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = container.querySelector('.carousel-btn.next');
    const prevButton = container.querySelector('.carousel-btn.prev');
    let currentIndex = 0;

    function updateCarousel() {
      const slideWidth = slides[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
    }

    nextButton.onclick = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    };

    prevButton.onclick = () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    };

    clearInterval(container.autoSlide);
    container.autoSlide = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }, 5000);

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }