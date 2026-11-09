// Підключення функціоналу "Чертоги Фрілансера"
import { isMobile } from "./functions.js";
// Підключення списку активних модулів
import { flsModules } from "./modules.js";
/** Проверяет, пуста ли корзина, и переключает отображение блоков */
// function checkIfCartIsEmpty() {
//   const cartContainer = document.querySelector(".cart__body-cards");
//   const summaryBlock = document.querySelector(".cart__body-summary");
//   const emptyMessage = document.querySelector(".cart__empty-message");

//   if (!cartContainer || !summaryBlock || !emptyMessage) return;

//   const hasItems = cartContainer.querySelector(".cart__body-card");

//   if (!hasItems) {
//     cartContainer.style.display = "none";
//     summaryBlock.style.display = "none";
//     emptyMessage.style.display = "flex";
//   } else {
//     cartContainer.style.display = "";
//     summaryBlock.style.display = "";
//     emptyMessage.style.display = "none";
//   }
// }
document.addEventListener("click", documentAction);

function documentAction(e) {
  const targetElement = e.target;

  // Handle delete button
  if (targetElement.closest(".mini-cart__product-button--close")) {
    const cartCard = targetElement.closest(".mini-cart__product");
    if (cartCard) {
      cartCard.remove();
      //   checkIfCartIsEmpty();
    }
    return;
  }

  // Mega menu: on mobile — click item with [data-hover] to toggle column
  if (targetElement.closest(".mega-menu__item[data-hover]")) {
    const item = targetElement.closest(".mega-menu__item[data-hover]");
    const megaMenu = item.closest(".mega-menu");
    const targetId = item.dataset.hover;
    const targetCol = megaMenu.querySelector(
      `.mega-menu__col[data-id="${targetId}"]`,
    );

    if (targetCol && window.innerWidth <= 767.98) {
      e.preventDefault();
      targetCol.classList.toggle("is-open");
      // Close sibling columns at same level
      const colLevel = targetCol.dataset.col;
      targetCol
        .closest(".mega-menu__columns")
        .querySelectorAll(`.mega-menu__col[data-col="${colLevel}"]`)
        .forEach((col) => {
          if (col !== targetCol) col.classList.remove("is-open");
        });
    }
    return;
  }

  // Mega menu: close open columns when clicking outside
  if (
    !targetElement.closest(".mega-menu") &&
    !targetElement.closest(".menu__item--has-mega")
  ) {
    document.querySelectorAll(".mega-menu__col.is-open").forEach((el) => {
      el.classList.remove("is-open");
    });
  }
}

// Mega menu: desktop — hover on items activates/deactivates columns
function initMegaMenuColumns() {
  const megaMenus = document.querySelectorAll(".mega-menu");

  megaMenus.forEach((menu) => {
    const columns = menu.querySelector(".mega-menu__columns");
    // ALL items in the menu, not just [data-hover]
    const allItems = menu.querySelectorAll(".mega-menu__item");

    // Deactivate all non-level-1 columns
    function resetToLevel1() {
      columns.querySelectorAll(".mega-menu__col").forEach((col) => {
        if (col.dataset.col !== "1") col.classList.remove("is-active");
      });
      menu.removeAttribute("data-cols-expanded");
    }

    allItems.forEach((item) => {
      item.addEventListener("mouseenter", function () {
        if (window.innerWidth <= 767.98) return;

        // Find which column this item belongs to
        const parentCol = this.closest(".mega-menu__col");
        if (!parentCol) return;

        const colLevel = parseInt(parentCol.dataset.col);

        // Deactivate ALL columns deeper than this item's column
        columns.querySelectorAll(".mega-menu__col").forEach((col) => {
          const level = parseInt(col.dataset.col);
          if (level > colLevel) col.classList.remove("is-active");
        });

        // If this item has a target column, activate it
        if (this.hasAttribute("data-hover")) {
          const targetId = this.dataset.hover;
          const targetCol = menu.querySelector(
            `.mega-menu__col[data-id="${targetId}"]`,
          );
          if (targetCol) {
            targetCol.classList.add("is-active");

            // Deactivate same-level columns (different from target)
            const tLevel = targetCol.dataset.col;
            columns
              .querySelectorAll(`.mega-menu__col[data-col="${tLevel}"]`)
              .forEach((col) => {
                if (col !== targetCol) col.classList.remove("is-active");
              });
          }
        }
      });
    });

    // Reset when mouse leaves the entire mega menu
    menu.addEventListener("mouseleave", function () {
      if (window.innerWidth <= 767.98) return;
      resetToLevel1();
    });
  });
}

// Init on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMegaMenuColumns);
} else {
  initMegaMenuColumns();
}
