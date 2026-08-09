const pages = document.querySelectorAll(".page");

function go(page){
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById(page).classList.add("active");
}


/* GIFT — DOUBLE TAP */

const gift = document.getElementById("gift");

let taps = 0;
let tapTimer;

gift.addEventListener("click", openGift);

gift.addEventListener("touchend", function(e){
  e.preventDefault();

  taps++;

  clearTimeout(tapTimer);

  tapTimer = setTimeout(()=>{
    taps = 0;
  },350);

  if(taps >= 2){
    taps = 0;
    openGift();
  }
});

function openGift(){

  gift.style.pointerEvents="none";

  gift.animate(
    [
      {transform:"scale(1) rotate(0deg)"},
      {transform:"scale(1.08) rotate(-3deg)"},
      {transform:"scale(.2) rotate(8deg)",opacity:0}
    ],
    {
      duration:700,
      easing:"cubic-bezier(.2,.8,.2,1)"
    }
  );

  setTimeout(()=>{
    go("p2");
  },650);
}


/* YES */

document.getElementById("yes").onclick=()=>{
  go("p3");
};


/* NO BUTTON — MOVES AWAY */

const no=document.getElementById("no");

function moveNo(){

  const x =
    Math.random()*120-60;

  const y =
    Math.random()*100-50;

  no.style.transform=
    `translate(${x}px,${y}px)`;
}

no.addEventListener("mouseenter",moveNo);
no.addEventListener("touchstart",e=>{
  e.preventDefault();
  moveNo();
});


/* RED BUTTON */

document.getElementById("redButton").onclick=()=>{

  document.body.animate(
    [
      {filter:"brightness(1)"},
      {filter:"brightness(1.6)"},
      {filter:"brightness(1)"}
    ],
    {
      duration:600
    }
  );

  setTimeout(()=>{
    go("p4");
  },500);
};


/* LETTER */

document.getElementById("openLetter").onclick=()=>{
  go("p5");
};


/* LOVE PAGE */

document.getElementById("lovePage").onclick=()=>{
  go("p6");
};


/* FINAL HUG */

document.getElementById("hug").onclick=()=>{
  go("p7");

  setTimeout(()=>{
    document.querySelector(".heart-big").animate(
      [
        {transform:"translateX(-50%) scale(1)"},
        {transform:"translateX(-50%) scale(1.3)"},
        {transform:"translateX(-50%) scale(1)"}
      ],
      {
        duration:800,
        iterations:2
      }
    );
  },500);
};


/* PREVENT ACCIDENTAL ZOOM */

document.addEventListener(
  "gesturestart",
  e=>e.preventDefault()
);

document.addEventListener(
  "dblclick",
  e=>e.preventDefault()
);