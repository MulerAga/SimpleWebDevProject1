let openSideBar = document.querySelector("#menu-open-button");
let sideBar = document.querySelector(".navbar .nav-menu");
let closeSideBar = document.querySelector("#menu-close-button");
openSideBar.addEventListener("click", function () {
  sideBar.style.right = "0%";
  closeSideBar.style.display = "block";
  openSideBar.style.display = "none";
});
closeSideBar.addEventListener("click", function () {
  sideBar.style.right = "-100%";
  closeSideBar.style.display = "none";
  openSideBar.style.display = "block";
});
let navs = document.querySelectorAll(".nav-menu .nav-link");
navs.forEach((nav) => {
  nav.addEventListener("click", function () {
    sideBar.style.right = "-100%";
    closeSideBar.style.display = "none";
    openSideBar.style.display = "block";
  });
});

const swiper = new Swiper(".slider-wrapper", {
  grabCursor: true,
  spaceBetween: 25,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
   },
});
