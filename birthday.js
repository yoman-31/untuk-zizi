// Birthday page scripts

// Animation GSAP timeline on load event
window.addEventListener("load", () => {
  askForMusic();
});

// =========================================================================
// FITUR LUCU: Pop-up jebakan musik & efek ledakan kejutan konfeti
// =========================================================================
function askForMusic() {
  Swal.fire({
    title: "Mau putar musik latar belakangnya gak? 🎶",
    text: "Rekomendasi dinyalain ya biar lebih seru!",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#ff6b8b",
    cancelButtonColor: "#a195b9",
    confirmButtonText: "Mau dong! 🎧",
    cancelButtonText: "Enggak ah 🏃‍♀️",
    background: "#fff0f5",
    color: "#5d5179"
  }).then((result) => {
    if (result.isConfirmed) {
      document.querySelector(".song").play();
      
      // EFEK KEJUTAN: Muncul ledakan kembang api/konfeti saat musik mulai!
      Swal.fire({
        title: "Yeeayy! Let's the Party Begin! 🥳✨",
        text: "Siap-siap dapet kejutan ya Zizi!",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
        background: "#fff0f5",
        color: "#5d5179"
      });
      
      animationTimeline();
    } else {
      // Peringatan ngambek lucu kalau klik NO
      Swal.fire({
        title: "Ih kok ditolak? 🥺",
        text: "Gak boleh pelit suara, dengerin musiknya pokoknya ya! Kasihan lagunya kesepian mwehehe.",
        icon: "error",
        confirmButtonText: "Iya deh iya pasang lagunya 🙄",
        confirmButtonColor: "#ff6b8b",
        background: "#fff0f5",
        color: "#5d5179"
      }).then(() => {
        document.querySelector(".song").play();
        animationTimeline();
      });
    }
  });
}

const animationTimeline = () => {
  // split chars that needs to be animated individually
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML
    .split("")
    .join("</span><span>")}</span>`;

  hbd.innerHTML = `<span>${hbd.innerHTML
    .split("")
    .join("</span><span>")}</span>`;

  const ideaTextTrans = { opacity: 0, y: -20, rotationX: 5, skewX: "15deg" };
  const ideaTextTransLeave = { opacity: 0, y: 20, rotationY: 5, skewY: "-15deg" };

  const tl = new TimelineMax();

  tl.to(".container", 0.6, { visibility: "visible" })
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .from(".two", 0.4, { opacity: 0, y: 10 })
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=3.5")
    .to(".two", 0.7, { opacity: 0, y: 10 }, "-=1")
    .from(".three", 0.7, { opacity: 0, y: 10 })
    .to(".three", 0.7, { opacity: 0, y: 10 }, "+=3")
    .from(".four", 0.7, { scale: 0.2, opacity: 0 })
    .from(".fake-btn", 0.3, { scale: 0.2, opacity: 0 })
    .staggerTo(".hbd-chatbox span", 1.5, { visibility: "visible" }, 0.05)
    .to(".fake-btn", 0.1, { backgroundColor: "rgb(127, 206, 248)" }, "+=4")
    .to(".four", 0.5, { scale: 0.2, opacity: 0, y: -150 }, "+=1")
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, { scale: 1.1, x: 10, backgroundColor: "rgb(21, 161, 237)", color: "#fff" })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-5", 0.7, { rotationX: 15, rotationZ: -10, skewY: "-5deg", y: 50, z: 10, opacity: 0 }, "+=1.5")
    .to(".idea-5 span", 0.7, { rotation: 90, x: 8 }, "+=1.4")
    .to(".idea-5", 0.7, { scale: 0.2, opacity: 0 }, "+=2")
    .staggerFrom(".idea-6 span", 0.8, { scale: 3, opacity: 0, rotation: 15, ease: Expo.easeOut }, 0.2)
    .staggerTo(".idea-6 span", 0.8, { scale: 3, opacity: 0, rotation: -15, ease: Expo.easeOut }, 0.2, "+=1.5")
    .staggerFromTo(".ballons img", 2.5, { opacity: 0.9, y: 1400 }, { opacity: 1, y: -1000 }, 0.2)
    .from(".photo-gallery", 0.5, { scale: 3.5, opacity: 0, x: 25, y: -25, rotationZ: -45 }, "-=2")
    .from(".hat", 0.5, { x: -100, y: 350, rotation: -180, opacity: 0 })
    .staggerFrom(".wish-hbd span", 0.7, { opacity: 0, y: -50, rotation: 150, skewX: "30deg", ease: Elastic.easeOut.config(1, 0.5) }, 0.1)
    .staggerFromTo(".wish-hbd span", 0.7, { scale: 1.4, rotationY: 150 }, { scale: 1, rotationY: 0, color: "#ff6b8b", ease: Expo.easeOut }, 0.1, "party")
    .from(".wish h5", 0.5, { opacity: 0, y: 10, skewX: "-15deg" }, "party")
    .staggerTo(".eight svg", 1.5, { visibility: "visible", opacity: 0, scale: 80, repeat: 3, repeatDelay: 1.4 }, 0.3)
    .to(".six", 0.5, { opacity: 0, y: 30, zIndex: "-1" }, "+=8")
    .staggerFrom(".nine p", 1, ideaTextTrans, 1.2)
    .to(".last-smile", 0.5, { rotation: 90 }, "+=1");

  // Jalankan efek ganti foto otomatis di latar belakang
  startPhotoSlideshow();

  const replyBtn = document.getElementById("replay");
  replyBtn.addEventListener("click", () => {
    tl.restart();
  });
};

// Fungsi slideshow foto pastel
function startPhotoSlideshow() {
  var photos = document.querySelectorAll(".photo-gallery .profile-picture");
  var currentIndex = 0;

  if (photos.length === 0) return;

  setInterval(function () {
    photos[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % photos.length;
    photos[currentIndex].classList.add("active");
  }, 2000); // Berganti otomatis setiap 2 detik
}