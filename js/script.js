"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}

const getDog = document.getElementById("dogElem")
const getBear = document.getElementById("bearElem");
const getHorse = document.getElementById("horseElem");

const dogSound = new Audio ();
dogSound.src = "../audio/hund.m4a";

const bearSound = new Audio();
bearSound.src = "../audio/Bear.m4a";

const horseSound = new Audio();
horseSound.src = "../audio/Horse.m4a";

if (getDog) {
   getDog.addEventListener("click", function(){
      this.classList.add("anim-scale");
      setTimeout(() => this.classList.remove("anim-scale"), 2000);
      dogSound.play();
   });
}

if (getBear) {
  getBear.addEventListener("click", function () {
    this.classList.add("anim-rotate");
    setTimeout(() => this.classList.remove("anim-rotate"), 2000);
    bearSound.play();
  });
}

if (getHorse) {
  getHorse.addEventListener("click", function () {
    this.classList.add("anim-skew");
    setTimeout(() => this.classList.remove("anim-skew"), 2000);
    horseSound.play();
  });
}

/* -------------------------------------------------
   4) OPGAVE: LYD VED KLIK
   I denne opgave skal du tilføje lyd til dine klik-animationer.

   TRIN:
   1) Opret tre Audio()-objekter øverst i denne fil.
      - fx: const soundDog = new Audio();
      - og tildel lydfilerne en src: soundDog.src = "sound/dog.wav";
   2) Opret derefter lignende objekter til hest og bjørn.
   3) Inde i hver klik-eventlistener (ovenfor):
      - Afspil lyden med .play() på det rigtige lydobjekt.
      - Sørg for, at afspilning sker efter classList.toggle().
--------------------------------------------------- */

const getSun = document.getElementById("sunElem");

if (getSun) {
  getSun.addEventListener("click", function () {
    this.classList.add("anim-flip");
    setTimeout(() => this.classList.remove("anim-flip"), 2000);
  });
}