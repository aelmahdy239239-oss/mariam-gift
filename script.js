/* =====================================
        Loading Screen
===================================== */

window.addEventListener("load", () => {
  const loading = document.querySelector(".loading");

  if (loading) {
    setTimeout(() => {
      loading.style.display = "none";
    }, 3000);
  }
});

/* =====================================
        Password System
===================================== */

const enterBtn = document.getElementById("enterBtn");

if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    const password = document.getElementById("password").value;

    const error = document.getElementById("error");

    if (password === "5/5/2010") {
      document.body.style.opacity = "0";

      setTimeout(() => {
        window.location.href = "letter.html";
      }, 700);
    } else {
      error.innerHTML = "كلمة المرور غير صحيحة 🤍";

      error.style.color = "#ffb3c1";
    }
  });
}

/* =====================================
        Flying Hearts
===================================== */

const hearts = document.querySelector(".hearts");

function createHeart() {
  if (!hearts) return;

  const heart = document.createElement("div");

  heart.className = "heart";

  heart.innerHTML = "🤍";

  heart.style.left = Math.random() * 100 + "%";

  heart.style.fontSize = Math.random() * 25 + 15 + "px";

  heart.style.animationDuration = Math.random() * 6 + 5 + "s";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 500);

/* =====================================
        Gift Opening
===================================== */

const gift = document.getElementById("gift");

const hiddenMessage = document.getElementById("hiddenMessage");


/* =====================================
        Celebration Hearts
===================================== */

function createCelebration() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = "50%";

    heart.style.top = "50%";

    heart.style.fontSize = "25px";

    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    const x = (Math.random() - 0.5) * 500;

    const y = (Math.random() - 0.5) * 500;

    heart.animate(
      [
        {
          transform: "translate(0,0)",

          opacity: 1,
        },

        {
          transform: `translate(${x}px,${y}px)`,

          opacity: 0,
        },
      ],
      {
        duration: 1500,

        easing: "ease-out",
      },
    );

    setTimeout(() => {
      heart.remove();
    }, 1500);
  }
}
/* =====================================
        Birthday Counter
===================================== */

const birthDate = new Date("2010-05-05T00:00:00");

function updateCounter() {
  const now = new Date();

  const difference = now - birthDate;

  if (difference < 0) return;

  const seconds = Math.floor(difference / 1000);

  const minutes = Math.floor(seconds / 60);

  const hours = Math.floor(minutes / 60);

  const days = Math.floor(hours / 24);

  const years = Math.floor(days / 365.25);

  const months = Math.floor((days % 365.25) / 30.44);

  const remainingDays = Math.floor((days % 365.25) % 30.44);

  const remainingHours = hours % 24;

  const remainingMinutes = minutes % 60;

  const remainingSeconds = seconds % 60;

  const elements = {
    years,
    months,
    days: remainingDays,
    hours: remainingHours,
    minutes: remainingMinutes,
    seconds: remainingSeconds,
  };

  Object.keys(elements).forEach((key) => {
    const element = document.getElementById(key);

    if (element) {
      element.innerHTML = elements[key];
    }
  });
}

setInterval(updateCounter, 1000);

updateCounter();

/* =====================================
        Scroll Reveal Animation
===================================== */

const revealElements = document.querySelectorAll(
  ".message-card, .gallery-container img, .counter-box",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((element) => {
    element.classList.add("hidden");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("show"));
}

/* =====================================
        Typing Effect
===================================== */

const heroText = document.querySelector(".hero p");

if (heroText) {
  const text = heroText.innerHTML;

  heroText.innerHTML = "";

  let index = 0;

  function typing() {
    if (index < text.length) {
      heroText.innerHTML += text.charAt(index);

      index++;

      setTimeout(typing, 60);
    }
  }

  typing();
}
/* =====================================
        Dynamic Messages
===================================== */

const messages = [
  "تذكر دائماً أنك شخص مميز وتستحق كل الأشياء الجميلة 🤍",

  "حتى الأيام الصعبة تنتهي، ودائماً يوجد أمل جديد 🌹",

  "ابتسامتك قد تكون سبباً في جعل يوم شخص آخر أجمل ✨",

  "لا تقلل أبداً من قيمة نفسك، فأنت لديك الكثير لتقدمه ❤️",

  "استمر في طريقك، فكل خطوة صغيرة تقربك من أحلامك 🌟",
];

const messageCards = document.querySelectorAll(".message-card p");

if (messageCards.length) {
  messageCards.forEach((card, index) => {
    card.innerHTML = messages[index % messages.length];
  });
}

/* =====================================
        Time Greeting
===================================== */

const greeting = document.querySelector(".hero h1");

if (greeting) {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    greeting.innerHTML = "صباح الخير 🤍<br>أتمنى أن يكون يومك جميلاً";
  } else if (hour >= 12 && hour < 18) {
    greeting.innerHTML = "مساء الخير 🌸<br>أتمنى لك يوماً مليئاً بالسعادة";
  } else {
    greeting.innerHTML = "مساء هادئ وجميل 🌙<br>أتمنى لك راحة وسعادة";
  }
}

/* =====================================
        Heart Click Effect
===================================== */

document.addEventListener("click", (e) => {
  const heart = document.createElement("span");

  heart.innerHTML = "🤍";

  heart.className = "click-heart";

  heart.style.left = e.clientX + "px";

  heart.style.top = e.clientY + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1000);
});

/* Navbar anchors use their native href targets with CSS smooth scrolling. */
/* =====================================
        Floating Particles
===================================== */

const particles = document.querySelector(".particles");

function createParticle() {
  if (!particles) return;

  const particle = document.createElement("span");

  particle.className = "particle";

  particle.style.left = Math.random() * 100 + "vw";

  particle.style.animationDuration = 5 + Math.random() * 8 + "s";

  particle.style.width = particle.style.height = 3 + Math.random() * 8 + "px";

  particles.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 13000);
}

setInterval(createParticle, 300);

/* =====================================
        Night Mode Effect
===================================== */

const hour = new Date().getHours();

if (hour >= 19 || hour < 6) {
  document.body.classList.add("night");
}

/* =====================================
        Password Enter Key
===================================== */

const passInput = document.getElementById("password");

if (passInput) {
  passInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      document.getElementById("enterBtn").click();
    }
  });
}

/* =====================================
        Gift Confetti
===================================== */

function confetti() {
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left = "50%";

    piece.style.top = "50%";

    piece.style.background = ["#ff003c", "#ffd166", "#ffffff", "#ff758f"][
      Math.floor(Math.random() * 4)
    ];

    document.body.appendChild(piece);

    const x = (Math.random() - 0.5) * 700;

    const y = (Math.random() - 0.5) * 700;

    piece.animate(
      [
        {
          transform: "translate(0,0) rotate(0)",

          opacity: 1,
        },

        {
          transform: `translate(${x}px,${y}px) rotate(720deg)`,

          opacity: 0,
        },
      ],
      {
        duration: 2000,

        easing: "ease-out",
      },
    );

    setTimeout(() => {
      piece.remove();
    }, 2000);
  }
}




if (gift) {
  gift.addEventListener("click", () => {
    if (hiddenMessage) hiddenMessage.style.display = "block";
    gift.textContent = "💖";
    gift.style.animation = "none";
    createCelebration();
    confetti();
  });
}

/* =====================================
        Nada additions - petals, scratch, stars, deck
===================================== */

const PETALS_TEXT = [
  "إنتي من الناس اللي بتحترم إنها تتعلم، وده مش حاجة صغيرة.",
  "لما تكوني متضايقة، خدي نفس عميق. إنتي أقوى من اللي في دماغك.",
  "خدي وقتك. الطريق اللي إنتي فيه مش سريع، ومش لازم يكون.",
  "أنا بحب أرخم عليكي، بس ده هزار. عمري ما قصدت حاجة.",
  "إنتي بتفرقي في يوم حد من غير ما تعرفي.",
  "أي حاجة إنتي عايزاها، إنتي قدها. وأنا في ضهرك."
];

const STARS_TEXT = [
  "إنتي كفاية زي ما إنتي.",
  "تعبك مش ضايع، حتى لو محدش شافه.",
  "لو وقعتي، مش هتقعي لوحدك.",
  "ضحكتك حلوة، ده مش مجاملة.",
  "الخوف طبيعي، بس مش دليل.",
  "إنتي أذكى مما بتفتكري.",
  "الأيام الوحشة بتخلص.",
  "أنا هنا لو احتجتيني.",
  "الناس اللي بتحترم شغلها قليلين، وإنتي منهم."
];

const DECK = [
  ["تشجيع", "إنتي أذكى من إنك تحتاجي تثبتيها لحد. ذاكري بثقة، مش بخوف."],
  ["تشجيع", "يوم وحش مش معناه إنتي وحشة. نامي، وبكرة الدماغ بيشتغل أحسن."],
  ["تشجيع", "مسار الأعمال مش صعب عليكي، هو بس محتاج وقت."],
  ["تشجيع", "لو درجتك جت أقل من تعبك، ده مش مقياس لقيمتك."],
  ["تشجيع", "إنتي من الناس اللي بتخلص اللي بتبدأه."],
  ["تشجيع", "الامتحان بيقيس معلومة، مش شخصية. إنتي أكبر من ورقة."],
  ["تشجيع", "خدي بريك عشر دقايق. ده مش تضييع وقت."],
  ["تشجيع", "أنا واثق فيكي أكتر من ثقتك في نفسك."],
  ["تشجيع", "مش لازم تكوني الأولى، لازم تكوني مرتاحة إنك عملتي اللي عليكي."],
  ["تشجيع", "كل مرة تقولي مش هعرف، إنتي بتغلطي في حق نفسك."],
  ["هزار", "لو زهقتي مني، أنا نفسي بزهق مني. بس مش هسيبك تزهقي لوحدك."],
  ["هزار", "أنا بحب أرخم عليكي، بس بحسب كلامي قبل ما أقوله."],
  ["هزار", "إنتي الوحيدة اللي بتعملي فيها إنك مش مهتمة، وأنا اللي بياخد باله."],
  ["هزار", "أنا بعمل دراما تلات دقايق وبرجع أتكلم عادي."],
  ["هزار", "واضح إنك بتعرفي تخلّي أبسط موقف يتحوّل لنكتة 😂"],
  ["هزار", "فاهمك عالي جدا ما شاء الله (ربنا يسامحني) ويصبرني على اللي بشوفه والله😂"],
  ["هزار", "ضحكتك في نص الكلام بتفك أي جدية زيادة 😂"],
  ["ود", "إنتي بتشتغلي على نفسك من غير ما بتتكلمي عن ده، وده اللي يتحترم."],
  ["تشجيع", "واضح إنك بتحاولي تعملي اللي عليكي، وده شيء يُتحترم."],
  ["ود", "أنا مش بحب الكلام الكبير، بس إنتي بتستاهلي كلام طيب."],
  ["ود", "ربنا رزقك دماغ شغالة وقلب طيب. حافظي عليهم."],
  ["تشجيع", "كمّلي في اللي بتعمليه، حتى التقدم البسيط بيفرق مع الوقت."],
  ["ود", "كلامك معايا بيفرق في يومي، وده مش مجاملة."],
  ["ود", "خليكي زي ما إنتي، ده أحسن حاجة تعمليها."]
];

/* ---- Rose petals ---- */
(function () {
  const petals = document.querySelectorAll(".petal");
  const box = document.getElementById("petalMsg");
  if (!petals.length || !box) return;
  petals.forEach((p) => {
    p.addEventListener("click", () => {
      const i = Number(p.dataset.i);
      petals.forEach((x) => x.classList.remove("open"));
      p.classList.add("open");
      box.innerHTML = "";
      const el = document.createElement("p");
      el.textContent = PETALS_TEXT[i] || "";
      box.appendChild(el);
    });
  });
})();

/* ---- Stars ---- */
(function () {
  const stars = document.querySelectorAll(".star");
  const line = document.getElementById("skyLine");
  if (!stars.length || !line) return;
  stars.forEach((s) => {
    s.addEventListener("click", () => {
      const i = Number(s.dataset.i);
      s.classList.add("done");
      line.textContent = STARS_TEXT[i] || "";
    });
  });
})();

/* ---- Message deck ---- */
(function () {
  const card = document.getElementById("deckCard");
  const tag = document.getElementById("deckTag");
  const text = document.getElementById("deckText");
  const next = document.getElementById("deckNext");
  const count = document.getElementById("deckCount");
  if (!card || !next) return;
  let pos = 0;
  const ar = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const toAr = (n) => String(n).split("").map((d) => ar[Number(d)] || d).join("");
  const show = () => {
    tag.textContent = DECK[pos][0];
    text.textContent = DECK[pos][1];
    if (count) count.textContent = toAr(pos + 1) + " من " + toAr(DECK.length);
  };
  show();
  next.addEventListener("click", () => {
    card.classList.add("flip");
    setTimeout(() => {
      pos = (pos + 1) % DECK.length;
      show();
      card.classList.remove("flip");
    }, 280);
  });
})();

/* ---- Scratch card ---- */
(function () {
  const cv = document.getElementById("scratchCanvas");
  const hint = document.getElementById("scratchHint");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  let drawn = false;

  function paint() {
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#c9971f");
    g.addColorStop(0.3, "#ffd166");
    g.addColorStop(0.55, "#b9832f");
    g.addColorStop(0.8, "#ffe6a8");
    g.addColorStop(1, "#a5742a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = i % 2 ? "#fff8e6" : "#7a5320";
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
    }
    ctx.globalAlpha = 1;
    drawn = true;
  }

  function erase(x1, y1, x2, y2) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 38;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x2, y2, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  function percentClear() {
    try {
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < d.length; i += 4 * 40) {
        total++;
        if (d[i] < 24) clear++;
      }
      return total ? clear / total : 0;
    } catch (e) {
      return 0;
    }
  }

  let drawing = false;
  let last = null;
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  cv.addEventListener("pointerdown", (e) => {
    if (!drawn) paint();
    cv.setPointerCapture(e.pointerId);
    drawing = true;
    last = pos(e);
    erase(last.x, last.y, last.x, last.y);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const p = pos(e);
    if (last) erase(last.x, last.y, p.x, p.y);
    last = p;
  });
  const stop = () => {
    if (!drawing) return;
    drawing = false;
    last = null;
    if (percentClear() > 0.42) {
      cv.classList.add("gone");
      if (hint) hint.classList.add("gone");
    }
  };
  cv.addEventListener("pointerup", stop);
  cv.addEventListener("pointerleave", stop);
  window.addEventListener("resize", () => {
    if (cv.classList.contains("gone")) return;
    paint();
  });
  paint();
})();

/* ---- keep new cards in the reveal animation ---- */
(function () {
  if (!("IntersectionObserver" in window)) return;
  const extra = document.querySelectorAll(".petal-msg, .scratch-box, .sky, .deck-card, .truth-card, .roses img");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) en.target.classList.add("show");
      });
    },
    { threshold: 0.12 }
  );
  extra.forEach((el) => {
    el.classList.add("hidden");
    io.observe(el);
  });
})();