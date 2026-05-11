// Locomotive Animaiton
function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    tablet: { smooth: true },
    smartphone: { smooth: true },
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  // Page7 btn
  gsap.to(".page7-btn", {
    scrollTrigger: {
      trigger: ".btm7-part1",
      scroller: "#main",
      start: "top 15%",
      end: "bottom 80%",
      pin: true,
      pinSpacing: false,
    },
  });

  ScrollTrigger.refresh();
}
// Loading Animation
function loadingAnimation() {
  let tl = gsap.timeline();

  tl.from("#page1", {
    opacity: 0,
    duration: 0.2,
    delay: 0.2,
  });

  tl.from("#page1", {
    transform: "scaleX(0.7) scaleY(0.01)",
    transformOrigin: "center 85%",
    borderRadius: "150px",
    duration: 0.8,
    ease: "power2.out",
  });

  tl.from("nav", {
    y: 10,
    opacity: 0,
    duration: 0.4,
    delay: 0.1,
  });

  const words = gsap.utils.toArray(".word");

  tl.from(words, {
    y: "150%",
    rotation: 8,
    duration: 0.2,
    stagger: 0.1,
    ease: "power4.out",
  });

  tl.from("#page1 p, #page1 #page1-border-text, #page1 #moving-div", {
    opacity: 0,
    y: 20,
    delay: -0.1,
    duration: 0.5,
    stagger: 0.15,
    ease: "power2.out",
  });
}

// Nav Animation
function navAnimation() {

  // 991px er niche function off
  if (window.innerWidth <= 991) return;

  let nav = document.querySelector("nav");

  nav.addEventListener("mouseenter", function () {
    let tl = gsap.timeline();

    tl.to("#nav-bottom", {
      height: "23vh",
      ease: "power2.out",
    });

    tl.set(".nav-elem ul li", {
      display: "block",
    }, "<");

    tl.to(".nav-elem ul li a", {
      y: 0,
      stagger: {
        amount: 0.6,
      },
    });
  });

  nav.addEventListener("mouseleave", function () {
    let tl = gsap.timeline();

    tl.to(".nav-elem ul li a", {
      y: 25,
      stagger: {
        amount: 0.2,
      },
    });

    tl.to(".nav-elem ul li", {
      display: "none",
      duration: 0.1,
    });

    tl.to("#nav-bottom", {
      height: 0,
      duration: 0.4,
    });
  });
}

// Moblemenu Animation
function mobileMenuAnimation() {

  if (window.innerWidth > 991) return;

  let menuBtn = document.querySelector("#menu-btn");
  let menuOpen = document.querySelector("#menu-open");
  let menuClose = document.querySelector("#menu-close");

  let menuOpenState = false;

  // initial state
  gsap.set(menuClose, {
    rotate: -90,
    scale: 0,
    opacity: 0
  });

  gsap.set("#mobile-menu ul li a", {
    y: 20,
    opacity: 0
  });

  let tl = gsap.timeline({
    paused: true
  });

  tl.to("#mobile-menu", {
    top: 0,
    duration: 0.5,
    ease: "power4.inOut"
  });

  tl.to("#mobile-menu ul li a", {
    y: 0,
    opacity: 1,
    stagger: 0.08,
    duration: 0.4,
    ease: "power2.out"
  }, "-=0.2");


  menuBtn.addEventListener("click", function () {

    if (!menuOpenState) {

      tl.play();

      // hamburger hide
      gsap.to(menuOpen, {
        rotate: 90,
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
      });

      // cross show
      gsap.to(menuClose, {
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(2)"
      });

      menuOpenState = true;

    } else {

      tl.reverse();

      // cross hide
      gsap.to(menuClose, {
        rotate: -90,
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
      });

      // hamburger show
      gsap.to(menuOpen, {
        rotate: 0,
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(2)"
      });

      menuOpenState = false;
    }

  });

}

// Page2 Animation
function page2Animation() {
  let rightElems = document.querySelectorAll(".page2-right-elem");

  rightElems.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
      gsap.to(elem.childNodes[3], {
        opacity: 1,
        scale: 1,
      });
    });
    elem.addEventListener("mouseleave", function () {
      gsap.to(elem.childNodes[3], {
        opacity: 0,
        scale: 0,
      });
    });
    elem.addEventListener("mousemove", function (dets) {
      gsap.to(elem.childNodes[3], {
        x: dets.x - elem.getBoundingClientRect().x - 80,
        y: dets.y - elem.getBoundingClientRect().y - 100,
      });
    });
  });
}

// Page3 Video Animation
function page3Animation() {
  const page3Center = document.querySelector(".page3-center");
  const video = document.querySelector("#page3 video");

  page3Center.addEventListener("click", function () {
    video.play();
    gsap.to(video, {
      transform: "scaleX(1) scaleY(1)",
      opacity: 1,
      borderRadius: "30px",
      transformOrigin: "center 85%",
      duration: 1,
      ease: "power2.out",
    });

    // Volume
    video.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (e.deltaY < 0) {
        video.volume = Math.min(1, video.volume + 0.1);
      } else {
        video.volume = Math.max(0, video.volume - 0.1);
      }
    });

    video.addEventListener("click", function () {
      video.pause();
      gsap.to(video, {
        transform: "scaleX(0) scaleY(0)",
        opacity: 0,
        borderRadius: 0,
        transformOrigin: "center 85%",
        duration: 0.6,
        ease: "power2.in",
      });
    });
  });
}

// Page4 Animation
function page4Animation() {
  const sections = document.querySelectorAll(".sec-right");

  sections.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
      elem.childNodes[3].style.opacity = 1;
      elem.childNodes[3].play();
    });
    elem.addEventListener("mouseleave", function () {
      elem.childNodes[3].style.opacity = 0;
      elem.childNodes[3].load();
    });
  });
}

// Page5 Animation
function page5Animation() {
  document.querySelectorAll(".page5-elem").forEach((elem) => {
    const over = elem.querySelector(".over");
    const arrow = elem.querySelector(".arrow");

    gsap.set(over, { y: "-101%" });

    elem.addEventListener("mouseenter", () => {
      gsap.killTweensOf([over, arrow]);
      gsap.to(over, { y: "0%", duration: 0.55, ease: "power3.out" });
      gsap.fromTo(
        arrow,
        { x: -4, y: 4 },
        { x: 0, y: 0, duration: 0.4, ease: "power2.out" },
      );
    });

    elem.addEventListener("mouseleave", () => {
      gsap.killTweensOf([over, arrow]);
      gsap.to(over, {
        y: "101%",
        duration: 0.55,
        ease: "power3.out",
        onComplete: () => gsap.set(over, { y: "-101%" }),
      });
      gsap.to(arrow, {
        x: -4,
        y: 4,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => gsap.set(arrow, { x: 0, y: 0 }),
      });
    });
  });
}

/* Page5 Icon Roated */
function page5Details() {
  document.querySelectorAll("details").forEach((el) => {
    const summary = el.querySelector("summary");
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (el.open) {
        el.classList.add("closing");
        setTimeout(() => {
          el.removeAttribute("open");
          el.classList.remove("closing");
        }, 350);
      } else {
        el.setAttribute("open", "");
      }
    });
  });
}

// Page6 Animation
function page6Animation() {
  gsap.from(".btm6-parts ul li", {
    x: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".btm6-parts ul",
      scroller: "#main",
      // markers: true,
      start: "top 90%",
      end: "top -10%",
      scrub: true,
    },
  });
}

// Page7 Video Animation
function page7Animation() {
  const content = document.querySelectorAll(".btm7-content");

  content.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
      const video = elem.querySelector("video");

      if (window.matchMedia("(max-width: 767.98px)").matches) {
        video.style.height = "68%";
      } else {
        video.style.height = "52%";
      }

      video.style.opacity = 1;
      video.play();
    });

    elem.addEventListener("mouseleave", function () {
      const video = elem.querySelector("video");
      video.style.height = "35%";
      video.style.opacity = 0;
      video.pause();
      video.currentTime = 0;
    });
  });
}


function page8Animation() {
  document.querySelectorAll(".page8-card:not(.no-video)").forEach((card) => {
    const video = card.querySelector("video");

    card.addEventListener("mouseenter", () => {
      video.style.opacity = 1;
      video.play();
    });

    card.addEventListener("mouseleave", () => {
      video.style.opacity = 0;
      setTimeout(() => {
        video.pause();
        video.currentTime = 0;
      }, 400);
    });
  });
}




loadingAnimation();
locomotiveAnimation();
navAnimation();
mobileMenuAnimation();
page2Animation();
page3Animation();
page4Animation();
page5Animation();
page5Details();
page6Animation();
page7Animation();
page8Animation();
// page9Animation();
