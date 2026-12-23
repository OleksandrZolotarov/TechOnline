/*
Документація по роботі у шаблоні: 
Документація слайдера: https://swiperjs.com/
Сніппет(HTML): swiper
*/

// Підключаємо слайдер Swiper з node_modules
// При необхідності підключаємо додаткові модулі слайдера, вказуючи їх у {} через кому
// Приклад: { Navigation, Autoplay }
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
/*
Основні модулі слайдера:
Navigation, Pagination, Autoplay, 
EffectFade, Lazy, Manipulation
Детальніше дивись https://swiperjs.com/
*/

// Стилі Swiper
// Базові стилі
import "../../scss/base/swiper.scss";
// Повний набір стилів з scss/libs/swiper.scss
// import "../../scss/libs/swiper.scss";
// Повний набір стилів з node_modules
// import 'swiper/css';

// Ініціалізація слайдерів
function initSliders() {
  // Список слайдерів
  // Перевіряємо, чи є слайдер на сторінці
  if (document.querySelector(".swiper")) {
    // Вказуємо клас потрібного слайдера
    // Створюємо слайдер
    new Swiper(".swiper", {
      // Вказуємо склас потрібного слайдера
      // Підключаємо модулі слайдера
      // для конкретного випадку
      modules: [Navigation],
      observer: true,
      observeParents: true,
      slidesPerView: 5,
      spaceBetween: 0.5,
      // autoHeight: true,
      speed: 800,

      //touchRatio: 0,
      //simulateTouch: false,
      loop: true,
      //preloadImages: false,
      //lazy: true,

      /*
			// Ефекти
			effect: 'fade',
			autoplay: {
				delay: 3000,
				disableOnInteraction: false,
			},
			*/

      // Пагінація
      /*
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},
			*/

      // Скроллбар
      /*
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
			*/

      // Кнопки "вліво/вправо"
      // navigation: {
      //   prevEl: ".swiper-button-prev",
      //   nextEl: ".swiper-button-next",
      // },
      breakpoints: {
        1268: { enabled: false },
        320: {
          slidesPerView: 1.5,
          spaceBetween: 0.5,
          // autoHeight: true,
        },
        480: {
          slidesPerView: 1.7,
          spaceBetween: 0.5,
        },
        640: {
          slidesPerView: 2.3,
          spaceBetween: 0.5,
          // autoHeight: true,
        },
        768: {
          slidesPerView: 2.5,
          spaceBetween: 0.5,
        },
        992: {
          slidesPerView: 3.5,
          spaceBetween: 0.5,
        },
      },

      // Події
      on: {},
    });
  }
  if (document.querySelector(".swiper")) {
    // Вказуємо клас потрібного слайдера
    // Створюємо слайдер
    new Swiper(".hero__slider", {
      // Вказуємо склас потрібного слайдера
      // Підключаємо модулі слайдера
      // для конкретного випадку
      modules: [Navigation],
      observer: true,
      observeParents: true,
      slidesPerView: 1,
      spaceBetween: 10,
      // autoHeight: true,
      speed: 800,

      //touchRatio: 0,
      //simulateTouch: false,
      // loop: true,
      //preloadImages: false,
      //lazy: true,

      /*
			// Ефекти
			effect: 'fade',
			autoplay: {
				delay: 3000,
				disableOnInteraction: false,
			},
			*/

      // Пагінація

      // pagination: {
      // 	el: '.swiper-pagination',
      // 	clickable: true,
      // },

      // Скроллбар
      /*
			scrollbar: {
				el: '.swiper-scrollbar',
				draggable: true,
			},
			*/

      // Кнопки "вліво/вправо"
      navigation: {
        prevEl: ".hero__slider-button-prev",
        nextEl: ".hero__slider-button-next",
      },
      breakpoints: {
        //   1268: { enabled: false },
        //   320: {
        //     slidesPerView: 1.5,
        //     spaceBetween: 0.5,
        //     // autoHeight: true,
        //   },
        480: {
          // slidesPerView: 1.7,
          spaceBetween: 10,
        },
        //   640: {
        //     slidesPerView: 2.3,
        //     spaceBetween: 0.5,
        //     // autoHeight: true,
        //   },
        //   768: {
        //     slidesPerView: 2.5,
        //     spaceBetween: 0.5,
        //   },
        //   992: {
        //     slidesPerView: 3.5,
        //     spaceBetween: 0.5,
        //   },
      },

      // Події
      on: {},
    });
  }
}
// Скролл на базі слайдера (за класом swiper scroll для оболонки слайдера)
function initSlidersScroll() {
  let sliderScrollItems = document.querySelectorAll(".swiper_scroll");
  if (sliderScrollItems.length > 0) {
    for (let index = 0; index < sliderScrollItems.length; index++) {
      const sliderScrollItem = sliderScrollItems[index];
      const sliderScrollBar =
        sliderScrollItem.querySelector(".swiper-scrollbar");
      const sliderScroll = new Swiper(sliderScrollItem, {
        observer: true,
        observeParents: true,
        direction: "vertical",
        slidesPerView: "auto",
        freeMode: {
          enabled: true,
        },
        scrollbar: {
          el: sliderScrollBar,
          draggable: true,
          snapOnRelease: false,
        },
        mousewheel: {
          releaseOnEdges: true,
        },
      });
      sliderScroll.scrollbar.updateSize();
    }
  }
}

window.addEventListener("load", function (e) {
  // Запуск ініціалізації слайдерів
  initSliders();
  // Запуск ініціалізації скролла на базі слайдера (за класом swiper_scroll)
  //initSlidersScroll();
});

// ## Layout Debugging and Responsive Slider Configuration

// **Context**
// Analysis of excessive width on the `.tabs__content` element and the conditional activation of the `.product-card__slider` (Swiper) based on a 768px viewport threshold.

// **Diagnostics**
// The following layout properties were identified as the cause of the container expansion:

// | Element | Computed Width | Layout Context | Issue |
// | :--- | :--- | :--- | :--- |
// | `.tabs__static-content-wrapper` | 1400px | `display: flex` | Parent container |
// | `.tabs__content` | ~33,554,432px | `display: block` (Flex Item) | Lacks `min-width` constraint |
// | `.product-card__slider` | ~33,554,432px | Swiper Instance | Runaway width calculation in unconstrained flex item |

// **Actionable Findings**

// *   **Unconstrained Flex Item:** The `.tabs__content` element is a flex item that defaults to `min-width: auto`. This allows nested dynamic components like Swiper to expand the container indefinitely during initialization.
// *   **Slider Configuration:** The current `sliders.js` file initializes Swiper with a global `slidesPerView: 5` and no breakpoint logic, causing it to remain active and incorrectly sized across all resolutions.

// **Recommended Fixes**

// ### CSS: Container Expansion Fix
// Apply the following styles to `.tabs__content` to provide a boundary for the flex layout and prevent content-driven overflow:

// `````css
// .tabs__content {
//   /* Prevents flex items from expanding beyond the parent container */
//   min-width: 0;
//   /* Optional: Allows the container to grow and shrink correctly */
//   flex: 1 1 0%;
// }
// `````

// ### JavaScript: Responsive Slider Activation
// Modify the Swiper initialization in `sliders.js` to disable the slider functionality on viewports wider than 768px using the `breakpoints` parameter:

// `````js
// new Swiper(".product-card__slider", {
//   modules: [Navigation],
//   slidesPerView: 1,
//   spaceBetween: 10,
//   // Other existing settings...

//   breakpoints: {
//     // When viewport is >= 769px
//     769: {
//       enabled: false, // Disables slider functionality on desktop
//     },
//     // When viewport is <= 768px
//     0: {
//       slidesPerView: 1,
//       enabled: true,
//     }
//   },

//   navigation: {
//     prevEl: ".swiper-button-prev",
//     nextEl: ".swiper-button-next",
//   },
// });
// `````

// *Note: If the goal is to keep the slider active but change its appearance at 768px, ensure the `enabled: false` property is omitted and adjusted `slidesPerView` values are provided within the breakpoint objects.*

// *Note: The code fixes and findings above were identified on a live page in DevTools. When applying them to your codebase, please adapt them to your project's specific technical stack (e.g., Tailwind CSS classes, CSS modules, framework components) rather than applying them as literal CSS overrides.*
