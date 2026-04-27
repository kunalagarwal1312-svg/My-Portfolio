"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Navigation active state and Smooth Scroll
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateNav = () => {
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (window.scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateNav);

  // Smooth scroll click
  navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === '#') return;
      
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });

  // Reveal Animations
  const reveals = document.querySelectorAll(".reveal-up");
  const revealIo = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  reveals.forEach(r => revealIo.observe(r));

  // Navbar dynamic shadow on scroll
  const navbarPill = document.querySelector(".nav-pill");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbarPill.style.background = "rgba(0, 0, 0, 0.9)";
      navbarPill.style.boxShadow = "0 10px 40px rgba(0,0,0,0.3)";
    } else {
      navbarPill.style.background = "rgba(0, 0, 0, 0.75)";
      navbarPill.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
    }
  });
  
  // Big button click sound (optional subtle feedback)
  const bigBtn = document.querySelector(".big-connect-btn");
  if (bigBtn) {
    bigBtn.addEventListener("mousedown", () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
      } catch (e) {}
    });
  }

  // Interactive Dot Grid Background
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height;
    let dots = [];
    const spacing = 45; // mimic paper dotted grid spacing
    let mouse = { x: -1000, y: -1000 };

    const initCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      dots = [];
      for (let x = 0; x <= width + spacing; x += spacing) {
        for (let y = 0; y <= height + spacing; y += spacing) {
          dots.push({
            baseX: x,
            baseY: y,
            x: x,
            y: y,
            baseSize: 1.5,
            size: 1.5
          });
        }
      }
    };

    window.addEventListener("resize", initCanvas);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseout", () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    const animateDots = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)"; 
      
      const maxDist = 120;
      
      dots.forEach(dot => {
        const dx = mouse.x - dot.baseX;
        const dy = mouse.y - dot.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          // Calculate angle for repel
          const angle = Math.atan2(dy, dx);
          const repelExt = force * 20;
          
          dot.x = dot.baseX - Math.cos(angle) * repelExt;
          dot.y = dot.baseY - Math.sin(angle) * repelExt;
          dot.size = dot.baseSize + force * 2.5;
        } else {
          // Return to base smoothly
          dot.x += (dot.baseX - dot.x) * 0.1;
          dot.y += (dot.baseY - dot.y) * 0.1;
          dot.size += (dot.baseSize - dot.size) * 0.1;
        }
        
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      requestAnimationFrame(animateDots);
    };

    initCanvas();
    animateDots();
  }
});
