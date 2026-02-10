const ACTIVE_TIMELINES = new Set();

function cleanTimeline(tl) {
  if (tl && typeof tl.kill === "function") {
    tl.kill();
  }
}

export function transitionPage(container) {
  if (!window.gsap) return null;
  return gsap.fromTo(
    container,
    { x: 80, opacity: 0, scale: 0.96 },
    {
      x: 0,
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
    }
  );
}

export function bounceElement(target) {
  if (!window.gsap) return null;
  return gsap.fromTo(
    target,
    { y: -18, scale: 0.92 },
    {
      keyframes: [
        { y: -18, scale: 1.08, duration: 0.12, ease: "power1.out" },
        { y: 8, scale: 0.98, duration: 0.18, ease: "back.in(2)" },
        { y: 0, scale: 1, duration: 0.2, ease: "elastic.out(1, 0.6)" },
      ],
    }
  );
}

export function shakeElement(target) {
  if (!window.gsap) return null;
  return gsap.fromTo(
    target,
    { rotation: -5 },
    {
      rotation: 0,
      duration: 0.45,
      ease: "elastic.out(1, 0.15)",
      keyframes: [
        { rotation: -6, duration: 0.08 },
        { rotation: 6, duration: 0.08 },
        { rotation: -4, duration: 0.08 },
        { rotation: 4, duration: 0.08 },
      ],
    }
  );
}

export function luckyCelebrate(luckyEl) {
  if (!window.gsap || !luckyEl) return null;
  return gsap.fromTo(
    luckyEl,
    { y: 0, scale: 1 },
    {
      keyframes: [
        { y: -26, scale: 1.1, duration: 0.22, ease: "power2.out" },
        { y: 8, scale: 0.96, duration: 0.18, ease: "power1.in" },
        { y: 0, scale: 1, duration: 0.25, ease: "elastic.out(1, 0.5)" },
      ],
    }
  );
}

export function luckyThink(luckyEl) {
  if (!window.gsap || !luckyEl) return null;
  return gsap.fromTo(
    luckyEl,
    { rotation: 0 },
    {
      rotation: 6,
      duration: 0.4,
      yoyo: true,
      repeat: 3,
      ease: "sine.inOut",
    }
  );
}

export function luckyEncourage(luckyEl) {
  if (!window.gsap || !luckyEl) return null;
  return gsap.fromTo(
    luckyEl,
    { scale: 1 },
    {
      scale: 1.08,
      duration: 0.2,
      yoyo: true,
      repeat: 2,
      ease: "power1.inOut",
    }
  );
}

export function sparkleConfetti(origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 }) {
  if (!window.gsap) return null;
  const container = document.createElement("div");
  container.className = "fixed inset-0 pointer-events-none overflow-hidden z-50";
  document.body.appendChild(container);

  const colors = ["#FFE66D", "#FF8C42", "#95E1D3", "#4ECDC4", "#FF6B6B"];
  const total = 24;
  for (let i = 0; i < total; i += 1) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = "12px";
    particle.style.height = "12px";
    particle.style.borderRadius = "50%";
    particle.style.background = colors[i % colors.length];
    particle.style.left = `${origin.x}px`;
    particle.style.top = `${origin.y}px`;
    container.appendChild(particle);

    gsap.to(particle, {
      x: gsap.utils.random(-200, 200),
      y: gsap.utils.random(-240, 160),
      scale: gsap.utils.random(0.6, 1.2),
      rotation: gsap.utils.random(-90, 90),
      opacity: 0,
      duration: gsap.utils.random(0.8, 1.4),
      ease: "power2.out",
      onComplete: () => particle.remove(),
    });
  }

  gsap.delayedCall(1.5, () => container.remove());
  return container;
}

export function flyCoins(startEl, targetEl, amount = 10) {
  if (!window.gsap || !startEl || !targetEl) return null;
  const startRect = startEl.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();
  const body = document.body;
  for (let i = 0; i < Math.min(amount, 12); i += 1) {
    const coin = document.createElement("div");
    coin.style.position = "fixed";
    coin.style.left = `${startRect.left + startRect.width / 2}px`;
    coin.style.top = `${startRect.top + startRect.height / 2}px`;
    coin.style.width = "24px";
    coin.style.height = "24px";
    coin.style.borderRadius = "50%";
    coin.style.boxShadow = "0 6px 12px rgba(255, 140, 66, 0.35)";
    coin.style.background = "radial-gradient(circle at 30% 30%, #fff9c4, #f5c542)";
    coin.style.zIndex = 80;
    body.appendChild(coin);

    const delay = i * 0.05;
    gsap.fromTo(
      coin,
      {
        x: 0,
        y: 0,
        scale: 0.6,
      },
      {
        x: targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2),
        y: targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2),
        scale: 1,
        duration: 0.8,
        ease: "power2.inOut",
        delay,
        onComplete: () => coin.remove(),
      }
    );
  }
}

export function triggerComboEffect(count) {
  if (!window.gsap) return null;
  let combo = document.querySelector(".combo-counter");
  if (!combo) {
    combo = document.createElement("div");
    combo.className = "combo-counter";
    document.body.appendChild(combo);
  }
  combo.textContent = `×${count} Combo!`;

  gsap.fromTo(
    combo,
    { opacity: 0, scale: 0.8, rotation: -8 },
    {
      opacity: 1,
      scale: 1.15,
      rotation: 0,
      duration: 0.4,
      ease: "back.out(1.2)",
      onComplete: () => {
        gsap.to(combo, {
          opacity: 0,
          scale: 0.7,
          y: -40,
          duration: 0.5,
          delay: 0.9,
          ease: "power2.in",
        });
      },
    }
  );

  let flash = document.querySelector(".combo-flash");
  if (!flash) {
    flash = document.createElement("div");
    flash.className = "combo-flash";
    document.body.appendChild(flash);
  }
  gsap.fromTo(
    flash,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.2,
      ease: "power1.out",
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        gsap.to(flash, {
          opacity: 0,
          duration: 0.3,
          delay: 0.1,
          ease: "power1.in",
        });
      },
    }
  );
}

export function animateButtonPress(button) {
  if (!window.gsap || !button) return null;
  return gsap.fromTo(
    button,
    { scale: 1 },
    { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }
  );
}

export function pulseElement(target) {
  if (!window.gsap || !target) return null;
  cleanTimeline(target.__pulseTimeline);
  const tl = gsap.timeline({ repeat: 1, yoyo: true });
  tl.to(target, {
    scale: 1.12,
    duration: 0.25,
    ease: "power1.out",
  });
  target.__pulseTimeline = tl;
  ACTIVE_TIMELINES.add(tl);
  return tl;
}

export function stopAllAnimations() {
  ACTIVE_TIMELINES.forEach((tl) => cleanTimeline(tl));
  ACTIVE_TIMELINES.clear();
}
