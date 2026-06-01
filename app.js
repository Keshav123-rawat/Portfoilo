const body = document.querySelector("body");

const menuIcon = document.getElementById("menuIcon");
const menuBar = document.querySelector(".menuBar");

const openBtn = document.getElementById("openPopup");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closePopup");

const menuItems = document.querySelectorAll(".menu-item");

// THEME
const theme = document.querySelector("#theme");
const themeModal = document.querySelector(".customize-theme");
const fontSizes = document.querySelectorAll(".choose-size span");
var root = document.querySelector(":root");
const colorPalette = document.querySelectorAll(".choose-color span");
const Bg1 = document.querySelector(".bg-1");
const Bg2 = document.querySelector(".bg-2");
const Bg3 = document.querySelector(".bg-3");

menuIcon.onclick = function () {
  menuBar.style.display = "inline-block";
  if (menuIcon.classList.contains("fa-bars")) {
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  } else if (menuIcon.classList.contains("fa-xmark")) {
    menuBar.style.display = "none";
    menuIcon.classList.add("fa-bars");
    menuIcon.classList.remove("fa-xmark");
  }
};

openBtn.onclick = function () {
  popup.style.display = "grid";
  // body.style.position = "fixed";
};

closeBtn.onclick = function () {
  popup.style.display = "none";
  // body.style.position = "static";
};

//remove active class form all mennu items
const changeActiveItem = () => {
  menuItems.forEach((item) => {
    item.classList.remove("active");
  });
};

// ===================== THEME CUSTOMIZATION ============= //

// open modal
const openThemeModal = () => {
  themeModal.style.display = "grid";
};

// close modal
const closeThemeModal = (e) => {
  if (e.target.classList.contains("customize-theme")) {
    themeModal.style.display = "none";
  }
};
themeModal.addEventListener("click", closeThemeModal);

theme.addEventListener("click", openThemeModal);

// remove active class form colors
const changeActiveColorClass = () => {
  colorPalette.forEach((colorPicker) => {
    colorPicker.classList.remove("active");
  });
};

// change colors
colorPalette.forEach((color) => {
  color.addEventListener("click", () => {
    let primary;
    // remove active class form colors
    changeActiveColorClass();
    if (color.classList.contains("color-1")) {
      primaryHue = 252;
    } else if (color.classList.contains("color-2")) {
      primaryHue = 52;
    } else if (color.classList.contains("color-3")) {
      primaryHue = 352;
    } else if (color.classList.contains("color-4")) {
      primaryHue = 152;
    } else if (color.classList.contains("color-5")) {
      primaryHue = 202;
    }
    color.classList.add("active");

    root.style.setProperty("--primary-color-hue", primaryHue);
  });
});

// CHANGE BACKGROUND
let lightColorLightness;
let whiteColorLightness;
let darkColorLightness;

// CHANGE FUNCTION
const changeBG = () => {
  root.style.setProperty("--light-color-lightness", lightColorLightness);
  root.style.setProperty("--white-color-lightness", whiteColorLightness);
  root.style.setProperty("--dark-color-lightness", darkColorLightness);
};

Bg1.addEventListener("click", () => {
  // add active class
  Bg1.classList.add("active");
  // remove active class form the others
  Bg2.classList.remove("active");
  Bg3.classList.remove("active");
  // remove customized changes form local storage
  window.location.reload();
});

Bg2.addEventListener("click", () => {
  darkColorLightness = "95%";
  whiteColorLightness = "20%";
  lightColorLightness = "15%";

  // add active class
  Bg2.classList.add("active");
  // remove active class form the others
  Bg1.classList.remove("active");
  Bg3.classList.remove("active");
  changeBG();
});

Bg3.addEventListener("click", () => {
  darkColorLightness = "95%";
  whiteColorLightness = "10%";
  lightColorLightness = "0%";

  // add active class
  Bg3.classList.add("active");
  // remove active class form the others
  Bg1.classList.remove("active");
  Bg2.classList.remove("active");
  changeBG();
});
