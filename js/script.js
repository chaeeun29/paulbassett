// sec01 - 헤더 스크롤 효과
(() => {
  const headerEl = document.querySelector(".sec01 header");
  const heroSection = document.querySelector(".sec01");

  if (!headerEl || !heroSection) return;

  let lastY = window.scrollY;
  let ticking = false;

  function getShrinkTriggerY() {
    return heroSection.offsetHeight - 1000;
  }

  function updateHeader() {
    const y = window.scrollY;
    const shrinkTriggerY = getShrinkTriggerY();

    // 1) 맨 위에서는 원래 헤더(150)
    if (y <= 2) {
      headerEl.classList.add("is-top");
      headerEl.classList.remove("is-shrink", "is-hide");
      lastY = y;
      return;
    } else {
      headerEl.classList.remove("is-top");
    }

    // 2) 배너 끝나기 전에 줄이기(80)
    if (y > shrinkTriggerY) headerEl.classList.add("is-shrink");
    else headerEl.classList.remove("is-shrink");

     // 3) 스크롤 방향 (아래/위)
    const goingDown = y > lastY;

    // 4) 배너 지나간 후부터는 아래로 스크롤하면 숨기기
    const pastHero = y > heroSection.offsetHeight;

    if (pastHero && goingDown) headerEl.classList.add("is-hide");
    else headerEl.classList.remove("is-hide");

    lastY = y;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateHeader();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateHeader);

  updateHeader();
})();


// sec01 배너 swiper 구현
const hero = new Swiper(".heroSwiper", {

  loop: true,
  speed: 700,
  grabCursor: true,
  simulateTouch: true,
  allowTouchMove: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },

  on: {
    init() {
      const currentSlide = this.slides[this.activeIndex];
      showText(currentSlide);
    },

    slideChangeTransitionStart() {
      hideAllText(this.slides);
    },

    slideChangeTransitionEnd() {
      const currentSlide = this.slides[this.activeIndex];

      showText(currentSlide);
    }
  }
});

function showText(slide) {
  const reveals = slide.querySelectorAll(".reveal");
  reveals.forEach((el) => {
    const delay = Number(el.dataset.delay || 500);

    setTimeout(() => {
      el.classList.add("is-on");
    }, delay);
  });
}

function hideAllText(slides) {
  slides.forEach((slide) => {
    slide.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("is-on");
    });
  });
}

// sec01 - 태블릿 메뉴
(() => {
  const menuBtn = document.querySelector(".tablet-menu-btn");
  const tabletNav = document.querySelector(".tablet-nav");
  const menuImg = document.querySelector(".tablet-menu-btn img");
  const header = document.querySelector(".sec01 header");

  if (!menuBtn || !tabletNav || !menuImg || !header) return;

  menuBtn.addEventListener("click", () => {
    tabletNav.classList.toggle("is-active");

    const isOpen = tabletNav.classList.contains("is-active");

    document.body.classList.toggle("is-lock", isOpen);
    header.classList.toggle("menu-open", isOpen);

    menuImg.src = isOpen
      ? "image/sec01/close.png"
      : "image/sec01/menubar.png";

    menuImg.alt = isOpen ? "close" : "menu";
  });

  tabletNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      tabletNav.classList.remove("is-active");
      document.body.classList.remove("is-lock");
      header.classList.remove("menu-open");

      menuImg.src = "image/sec01/menubar.png";
      menuImg.alt = "menu";
    });
  });
})();

// sec02 글씨 나타나기
const el = document.querySelector(".reveal-sec02");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.5;
  const top = el.getBoundingClientRect().top;
  
  if (top < trigger) {
    el.classList.add("show");
  }
});

// sec03 -tab메뉴 구현
$(".tab_list").click(function(e){
  e.preventDefault();

  let tabName = $(this).data("tab");

  $(".tab_list").removeClass("active");
  $(this).addClass("active");

  $(".sec03 .pr_box").removeClass("active");
  $("#" + tabName).addClass("active");

  const activeSwiper = $("#" + tabName).find(".menu.swiper")[0];

  setTimeout(function(){
    if (activeSwiper && activeSwiper.swiper) {
      activeSwiper.swiper.update();
      activeSwiper.swiper.slideTo(0, 0);
    }
  }, 50);
});

// sec03 - 태블릿 스와이퍼
// sec03 - 태블릿/모바일 스와이퍼
let sec03Swiper = [];

$(window).on("load", function () {
  initSec03Swiper();
});

function initSec03Swiper() {
  const isMobile = window.innerWidth <= 480;
  const isTablet = window.innerWidth <= 1024;

  $(".sec03 .menu.swiper").each(function(index, el) {

    if (isTablet) {

      if (!el.swiper) {

        sec03Swiper[index] = new Swiper(el, {
          slidesPerView: isMobile ? 1 : 2,
          spaceBetween: isMobile ? 10 : 12,
          speed: 500,

          observer: true,
          observeParents: true,
        });

      } else {

        el.swiper.params.slidesPerView = isMobile ? 1 : 2;
        el.swiper.params.spaceBetween = isMobile ? 10 : 12;

        el.swiper.update();

      }

    } else {

      if (el.swiper) {
        el.swiper.destroy(true, true);
      }

    }

  });
}

$(window).on("resize", initSec03Swiper);

// sec04 - slide 구현
$(function(){
  const swiper = new Swiper(".sec04 .ice_view.swiper", {
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 40,
    loop: true,
    grabCursor: true,
    speed: 500,

    pagination: {
      el: ".sec04 .swiper-pagination",
      clickable: true
    }

  });
});

// sec05 - sticky부분 자연스럽게(active에만 효과주기) 
document.addEventListener("DOMContentLoaded", () => {
  // html 전부 그려진 다음 이 코드 실행하겠다
  const cons = Array.from(document.querySelectorAll(".sec05 .right .con"));
  if (!cons.length) return;

  const ratios = new Map();
  cons.forEach(el => ratios.set(el, 0));

  const observer = new IntersectionObserver((entries) => {
    // 1) 관측된 애들의 현재 보이는 비율 저장
    entries.forEach((entry) => {
      ratios.set(entry.target, entry.intersectionRatio);
    });

    // 2) 제일 많이 보이는 con 찾기
    let bestEl = cons[0];
    let bestRatio = -1;

    cons.forEach((el) => {
      const r = ratios.get(el) || 0;
      if (r > bestRatio) {
        bestRatio = r;
        bestEl = el;
      }
    });

    // 3) 하나만 active
    cons.forEach((el) => el.classList.toggle("is-active", el === bestEl));
  }, {
    // 비율이 자주 갱신되도록 여러 임계값
    threshold: Array.from({ length: 101 }, (_, i) => i / 100),
  });

  cons.forEach((el) => observer.observe(el));
});

// sec05 - 테블릿 스와이퍼
// sec05 - tablet/mobile swiper
let sec05Swiper = null;

function initSec05Swiper() {
  const isTablet = window.innerWidth <= 1024;

  if (isTablet && !sec05Swiper) {
    sec05Swiper = new Swiper(".sec05 .right.swiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      speed: 500,
      grabCursor: true,
      allowTouchMove: true,

      pagination: {
      el: ".sec05 .swiper-pagination",
      clickable: true,
      }
    });
  }

  if (!isTablet && sec05Swiper) {
    sec05Swiper.destroy(true, true);
    sec05Swiper = null;
  }
}

window.addEventListener("load", initSec05Swiper);
window.addEventListener("resize", initSec05Swiper);

// sec08 위에서 아래로
document.querySelectorAll(".sec08 .more").forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.closest(".left, .right")
       .querySelectorAll(".img-box img")
       .forEach(img => img.classList.add("is-show"));
  });

  btn.addEventListener("mouseleave", () => {
    btn.closest(".left, .right")
       .querySelectorAll(".img-box img")
       .forEach(img => img.classList.remove("is-show"));
  });
});

