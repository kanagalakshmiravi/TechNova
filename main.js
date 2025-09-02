
// const navbarMenu = document.getElementById("menu");
// const burgerMenu = document.getElementById("burger");
// const headerMenu = document.getElementById("header");

// // Open/Close Navbar Menu on Click Burger
// if (burgerMenu && navbarMenu) {
//   burgerMenu.addEventListener("click", () => {
//     burgerMenu.classList.toggle("is-active");
//     navbarMenu.classList.toggle("is-active");
//   });
// }

// // Close Navbar Menu on Click Menu Links
// document.querySelectorAll(".menu-link").forEach((link) => {
//   link.addEventListener("click", () => {
//     burgerMenu.classList.remove("is-active");
//     navbarMenu.classList.remove("is-active");
//   });
// });

// // Change Header Background on Scroll
// window.addEventListener("scroll", () => {
//   if (window.scrollY >= 85) {
//     headerMenu.classList.add("on-scroll");
//   } else {
//     headerMenu.classList.remove("on-scroll");
//   }
// });

// // Fixed Navbar Menu on Window Resize
// window.addEventListener("resize", () => {
//   if (window.innerWidth > 768) {
//     navbarMenu.classList.remove("is-active");
//   }
// });


// {
// // Universal scroll animation
// const scrollElements = document.querySelectorAll('.animate-left, .animate-right');

// const scrollObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       entry.target.classList.add('visible'); // trigger CSS
//     } else {
//       entry.target.classList.remove('visible'); // reset when out of view
//     }
//   });
// }, { threshold: 0.2 });

// scrollElements.forEach(el => scrollObserver.observe(el));

// }

// // Animate About Section on Scroll
// const aboutSection = document.querySelector('.about-grid');
// function animateAbout() {
//   const sectionPos = aboutSection.getBoundingClientRect().top;
//   const screenPos = window.innerHeight / 1.2;

//   if (sectionPos < screenPos) {
//     aboutSection.classList.add('animate');
//   }
// }
// window.addEventListener('scroll', animateAbout);
// window.addEventListener('load', animateAbout);

// // Text Reveal Animation on Page Load
// const textElements = document.querySelectorAll('.text-reveal');
// window.addEventListener('load', () => {
//   textElements.forEach(el => {
//     const delay = parseFloat(el.style.transitionDelay) || 0;
//     setTimeout(() => {
//       el.classList.add('animate');
//     }, delay * 1000);
//   });
// });

// // Scroll Animations for Left/Right Elements
// const scrollObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       entry.target.classList.add('active');
//     }
//   });
// }, { threshold: 0.2 });

// document.querySelectorAll('.animate-left, .animate-right').forEach(el => {
//   scrollObserver.observe(el);
// });

// // Feature Cards Sliding Animation (works every time in view)
// const featureCards = document.querySelectorAll('.feature-card');
// const featureObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       entry.target.classList.add('visible'); // slide in
//     } else {
//       entry.target.classList.remove('visible'); // reset when out of view
//     }
//   });
// }, { threshold: 0.2 });

// featureCards.forEach(card => featureObserver.observe(card));

document.addEventListener('DOMContentLoaded', () => {
  const navbarMenu = document.getElementById("menu");
  const burgerMenu = document.getElementById("burger");
  const headerMenu = document.getElementById("header");

  // Open/Close Navbar Menu
  if (burgerMenu && navbarMenu) {
    burgerMenu.addEventListener("click", () => {
      burgerMenu.classList.toggle("is-active");
      navbarMenu.classList.toggle("is-active");
    });
  }

  // Close Navbar Menu on Click
  document.querySelectorAll(".menu-link").forEach(link => {
    link.addEventListener("click", () => {
      burgerMenu.classList.remove("is-active");
      navbarMenu.classList.remove("is-active");
    });
  });

  // Change Header Background on Scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY >= 85) {
      headerMenu.classList.add("on-scroll");
    } else {
      headerMenu.classList.remove("on-scroll");
    }
  });

  // Fixed Navbar on Resize
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navbarMenu.classList.remove("is-active");
    }
  });

  // UNIVERSAL SCROLL ANIMATION
  const animatedElements = document.querySelectorAll(
    '.animate-left, .animate-right, .feature-card, .text-reveal'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.remove('visible');
      }
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -50px 0px" });

  animatedElements.forEach(el => observer.observe(el));

});
// Product cards animation on scroll
const productCards = document.querySelectorAll('.card-color');
const productObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // optional, remove if you don't want reset
    }
  });
}, { threshold: 0.2 });

productCards.forEach(card => productObserver.observe(card));


// Client Reviews Animation on Scroll
const reviewCards = document.querySelectorAll('.review-card');
const reviewObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // optional: remove if you want reset
    }
  });
}, { threshold: 0.2 });

reviewCards.forEach(card => reviewObserver.observe(card));


document.addEventListener('DOMContentLoaded', () => {
  const footerElements = document.querySelectorAll(
    '.technova-footer .footer-section, .technova-footer .newsletter'
  );

  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.2 }
  );

  footerElements.forEach(el => footerObserver.observe(el));
});
