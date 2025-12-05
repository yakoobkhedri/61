// menu

let overlay = document.getElementById('overlay');
let openMenu = document.getElementById('openMenu');
let mobileMenu = document.querySelector('.mobileMenu');

openMenu.addEventListener('click', function () {
  overlay.classList.add('active');
  mobileMenu.classList.add('active');
})
overlay.addEventListener('click', function () {
  overlay.classList.remove('active');
  mobileMenu.classList.remove('active');
})
// acordion

let acordionBtn = Array.from(document.getElementsByClassName('acordionBtn'));

acordionBtn.forEach((item) => {
  item.addEventListener('click', function () {
    item.classList.toggle('active');
    item.nextElementSibling.classList.toggle('active');
  })
})
// swiper

var games = new Swiper(".games", {
  slidesPerView: 1.4,
  spaceBetween: 15,
  centeredSlides: true,
  autoplay: {
    delay: 2000,
  },
  breakpoints: {
      576: {
      slidesPerView: 2,
      centeredSlides: true,
    },
    768: {
      slidesPerView: 3,
      centeredSlides: true,
    },
    992: {
      slidesPerView: 4,
      centeredSlides: true,
    },
    1200: {
      slidesPerView: 5,
      centeredSlides: true,
    }
  },
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next', // دکمه بعدی
    prevEl: '.swiper-button-prev', // دکمه قبلی
  },
    pagination: {
    el: ".swiper-pagination4",
    clickable: true,
  },
});

var blog = new Swiper(".blog", {
  slidesPerView: 1,
  spaceBetween: 10,
  autoplay: {
    delay: 2000,
  },
  loop: true,
});

var casino = new Swiper(".casino", {
  slidesPerView: 1,
  spaceBetween: 31,
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    992: {
      slidesPerView: 3,
    },
    1200: {
      slidesPerView: 4,
    }
  },
  autoplay: {
    delay: 2000,
  },
  loop: true,
  pagination: {
    el: ".swiper-pagination2",
    clickable: true,
  },
});
var faqs = new Swiper(".faqs", {
  slidesPerView: 1,
  spaceBetween: 24,
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    992: {
      slidesPerView: 3,
    }
  },
  autoplay: {
    delay: 2000,
  },
  loop: true,
  pagination: {
    el: ".swiper-pagination3",
    clickable: true,
  },
});