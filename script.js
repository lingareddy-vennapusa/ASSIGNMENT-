/* ============ SMOOTH SCROLL ============ */
document.querySelectorAll(".scroll").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ============ COUNTER ANIMATION ============ */
const counters = document.querySelectorAll(".counter");
const speed = 200;

counters.forEach(counter => {
  const animate = () => {
    const value = +counter.getAttribute("data-target");
    const data = +counter.innerText;
    const increment = value / speed;

    if (data < value) {
      counter.innerText = Math.ceil(data + increment);
      setTimeout(animate, 20);
    } else {
      counter.innerText = value;
    }
  };
  animate();
});

/* ============ AOS INIT (if used) ============ */
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 900,
    once: true,
    easing: "ease-out-cubic"
  });
}

/* ============ ACTIVE NAV LINK ON SCROLL ============ */
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  let scrollY = window.pageYOffset;
  sections.forEach(section => {
    const height = section.offsetHeight;
    const top = section.offsetTop - 100;
    const id = section.getAttribute("id");

    if (scrollY > top && scrollY <= top + height) {
      document
        .querySelector(`.nav-link[href="#${id}"]`)
        ?.classList.add("active");
    } else {
      document
        .querySelector(`.nav-link[href="#${id}"]`)
        ?.classList.remove("active");
    }
  });
});
