(() => {
  "use strict";

  const config = window.SELECT_CONFIG || {};

  /* -------------------------------------------------------------
   * 1. Ícones SVG consistentes (traço 1.7px)
   * ----------------------------------------------------------- */
  const ICONS = {
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.55-5.1A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.3 8.9c.2-.45.45-.46.7-.47h.55c.18 0 .42.06.64.48.22.42.75 1.78.81 1.91.07.13.11.29.02.47-.09.18-.14.29-.27.45-.14.16-.28.35-.4.47-.14.14-.28.29-.12.56.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.18 1.33.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.58.74 1.85.88.27.14.45.2.52.32.07.11.07.66-.16 1.3-.23.64-1.35 1.22-1.88 1.3-.49.07-1.1.1-1.78-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.18-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.38Z"/></svg>',
    gpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="9" cy="12" r="2.7"/><circle cx="15.8" cy="12" r="2.1"/><path d="M6 18v2M10 18v2M18 9v6"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    wrench:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    package:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4 7.5 4.2"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9.5 12 1.8 1.8 3.6-3.8"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4c.8 2.6 2.8 4.2 5.5 4.5"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  };

  function safeUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "#";
    const trimmed = rawUrl.trim();
    if (/^(https?:|mailto:|tel:|#)/i.test(trimmed)) return trimmed;
    return "#";
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* -------------------------------------------------------------
   * 2. Hidratação do Conteúdo a partir de config.js
   * ----------------------------------------------------------- */
  function renderContent() {
    const brand = config.brand || {};
    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node && value) node.textContent = value;
    };

    setText("status-text", brand.statusText);
    setText("hero-headline", brand.headline);
    setText("hero-subheadline", brand.subheadline);
    setText("hero-footnote", brand.footerNote);

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Link principal em destaque
    const featuredSlot = document.getElementById("featured-slot");
    const feat = config.featuredLink;
    if (featuredSlot && feat && feat.url) {
      const a = createEl("a", "glass-card featured-link");
      a.href = safeUrl(feat.url);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("data-specular", "");

      const content = createEl("div", "featured-content");
      const meta = createEl("div", "featured-meta");
      meta.appendChild(createEl("span", "featured-tag", feat.tag || "Loja Oficial"));
      if (feat.badge) {
        meta.appendChild(createEl("span", "featured-badge", feat.badge));
      }
      content.appendChild(meta);
      content.appendChild(createEl("span", "featured-title", feat.title));
      if (feat.subtitle) {
        content.appendChild(createEl("span", "featured-sub", feat.subtitle));
      }

      const arrow = createEl("span", "featured-arrow");
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = ICONS.arrowUpRight;

      a.appendChild(content);
      a.appendChild(arrow);
      featuredSlot.appendChild(a);
    }

    // Pilha de links principais
    const stackEl = document.getElementById("links-stack");
    if (stackEl && Array.isArray(config.links)) {
      config.links.forEach((item, idx) => {
        if (!item || !item.url) return;
        const a = createEl(
          "a",
          `glass-card link-row${item.accent ? " link-row--accent" : ""}`
        );
        a.style.setProperty("--stagger", `${idx * 70}ms`);
        a.style.setProperty("--rim-delay", `${-(idx + 1) * 1.4}s`);
        a.style.setProperty("--float-delay", `${-(idx * 0.95 + 2.0).toFixed(2)}s`);
        a.href = safeUrl(item.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("data-specular", "");

        const left = createEl("div", "link-row-left");
        const iconWrap = createEl("span", "link-icon-wrap");
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.innerHTML = ICONS[item.icon] || ICONS.layers;

        const textWrap = createEl("div", "link-text");
        textWrap.appendChild(createEl("span", "link-title", item.title));
        if (item.subtitle) {
          textWrap.appendChild(createEl("span", "link-sub", item.subtitle));
        }

        left.appendChild(iconWrap);
        left.appendChild(textWrap);

        const chevron = createEl("span", "link-chevron");
        chevron.setAttribute("aria-hidden", "true");
        chevron.innerHTML = ICONS.chevronRight;

        a.appendChild(left);
        a.appendChild(chevron);
        stackEl.appendChild(a);
      });
    }

    // Grade de utilitários
    const utilEl = document.getElementById("utility-grid");
    if (utilEl && Array.isArray(config.utilityLinks)) {
      config.utilityLinks.forEach((item, idx) => {
        if (!item || !item.url) return;
        const a = createEl("a", "glass-card utility-card");
        a.style.setProperty("--stagger", `${idx * 70}ms`);
        a.style.setProperty("--rim-delay", `${-(idx + 4) * 1.3}s`);
        a.style.setProperty("--float-delay", `${-(idx * 0.9 + 4.4).toFixed(2)}s`);
        a.href = safeUrl(item.url);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("data-specular", "");

        const icon = createEl("span", "utility-icon");
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = ICONS[item.icon] || ICONS.shield;

        const meta = createEl("div", "utility-meta");
        meta.appendChild(createEl("span", "utility-title", item.title));
        if (item.subtitle) {
          meta.appendChild(createEl("span", "utility-sub", item.subtitle));
        }

        a.appendChild(icon);
        a.appendChild(meta);
        utilEl.appendChild(a);
      });
    }
  }

  /* -------------------------------------------------------------
   * 3. Reflexo Especular nos Cards Liquid Glass
   * ----------------------------------------------------------- */
  function initSpecularCards() {
    const cards = document.querySelectorAll("[data-specular]");
    cards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  /* -------------------------------------------------------------
   * 4. Animação de Fundo WebGL: Onda Safira + Vidro Canelado
   * ----------------------------------------------------------- */
  function initLiquidBackground() {
    const canvas = document.getElementById("liquid-bg");
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false }) ||
      canvas.getContext("experimental-webgl", { alpha: false, antialias: false });

    if (!gl) {
      initCanvas2DFallback(canvas, prefersReducedMotion);
      return;
    }

    const vertexSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragmentSrc = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;

      // Ruído suave 2D para ondas orgânicas
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 1.9;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = v_uv;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.45;

        // Movimento contínuo e suave estilo liquid blur
        float t = u_time * 0.14;
        vec2 mouseShift = (u_mouse - 0.5) * vec2(0.18, 0.14);
        p += mouseShift;

        // Domain warping em duas camadas para dobras fluidas e cáusticas
        vec2 q = vec2(
          fbm(p * 1.15 + vec2(t * 0.42, -t * 0.31)),
          fbm(p * 1.15 + vec2(5.2, 1.3) + vec2(-t * 0.35, t * 0.28))
        );

        vec2 r = vec2(
          fbm(p * 1.35 + 1.85 * q + vec2(1.7, 9.2) + t * 0.22),
          fbm(p * 1.35 + 1.85 * q + vec2(8.3, 2.8) - t * 0.19)
        );

        float f = fbm(p * 1.2 + 2.1 * r);

        // Filamentos luminosos com núcleo definido e halo suave desfocado
        float ridgeA = abs(sin(r.x * 4.4 + p.y * 1.35 + f * 3.2 - t * 0.7));
        float coreA = exp(-ridgeA * 10.5);
        float bloomA = exp(-ridgeA * 2.5);

        float ridgeB = abs(cos(r.y * 3.9 - p.x * 1.2 + f * 2.7 + t * 0.55));
        float coreB = exp(-ridgeB * 12.0) * 0.85;
        float bloomB = exp(-ridgeB * 2.8) * 0.82;

        // Dobras acetinadas em grafite escuro nas áreas periféricas
        float silkWave = smoothstep(0.32, 0.86, sin(q.x * 3.1 - q.y * 2.2 + p.x * 0.7) * 0.5 + 0.5);
        float cornerMask = smoothstep(0.18, 1.05, length(uv - vec2(0.5, 0.52)));

        // Paleta alinhada à referência: Obsidiana -> Grafite -> Cobalto -> Azul Elétrico -> Gelo Ciano
        vec3 colAbyss = vec3(0.012, 0.016, 0.028);
        vec3 colSilk = vec3(0.13, 0.16, 0.21);
        vec3 colCobalt = vec3(0.015, 0.16, 0.56);
        vec3 colAzure = vec3(0.04, 0.48, 1.0);
        vec3 colIce = vec3(0.62, 0.90, 1.0);

        float blueBloom = clamp(bloomA * 0.72 + bloomB * 0.58, 0.0, 1.0);
        float blueCore = clamp(coreA + coreB, 0.0, 1.3);

        vec3 color = colAbyss;
        color = mix(color, colSilk, silkWave * cornerMask * 0.55);
        color = mix(color, colCobalt, pow(blueBloom, 1.15) * 0.92);
        color += colAzure * pow(blueBloom, 2.2) * 0.62;
        color += colAzure * blueCore * 0.58;
        color += colIce * pow(blueCore, 2.1) * 0.56;

        float vig = 1.0 - smoothstep(0.55, 1.25, length(uv - 0.5));
        color *= 0.82 + 0.18 * vig;

        // Micro granulação para evitar banding em telas escuras
        float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.014;
        color += grain;

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `;

    const compileShader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) {
      initCanvas2DFallback(canvas, prefersReducedMotion);
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      initCanvas2DFallback(canvas, prefersReducedMotion);
      return;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(prog, "u_res");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const mouseLoc = gl.getUniformLocation(prog, "u_mouse");

    const mouse = { x: 0.55, y: 0.45, tx: 0.55, ty: 0.45 };
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
        mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      },
      { passive: true }
    );

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    let rafId = 0;

    const render = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      const elapsed = prefersReducedMotion ? 1.8 : (now - start) / 1000;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    document.addEventListener("visibilitychange", () => {
      if (prefersReducedMotion) return;
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    });
  }

  function initCanvas2DFallback(canvas, prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t) => {
      const { width: w, height: h } = canvas;
      ctx.fillStyle = "#04060c";
      ctx.fillRect(0, 0, w, h);

      const ribbons = [
        { x: 0.62, y: 0.42, sx: 0.09, sy: 0.07, sp: 0.00042, r: 0.58, a: 0.36 },
        { x: 0.36, y: 0.74, sx: 0.08, sy: 0.06, sp: 0.00031, r: 0.48, a: 0.28 },
      ];

      ribbons.forEach((rb, idx) => {
        const cx = w * (rb.x + Math.sin(t * rb.sp + idx * 1.8) * rb.sx);
        const cy = h * (rb.y + Math.cos(t * rb.sp * 0.85 + idx) * rb.sy);
        const grad = ctx.createRadialGradient(cx, cy, w * 0.02, cx, cy, w * rb.r);
        grad.addColorStop(0, `rgba(120, 218, 255, ${rb.a})`);
        grad.addColorStop(0.26, `rgba(12, 114, 255, ${rb.a * 0.92})`);
        grad.addColorStop(0.62, `rgba(6, 40, 128, ${rb.a * 0.42})`);
        grad.addColorStop(1, "rgba(4, 6, 12, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    };

    requestAnimationFrame(draw);
  }

  /* -------------------------------------------------------------
   * Inicialização
   * ----------------------------------------------------------- */
  renderContent();
  initSpecularCards();
  initLiquidBackground();
})();
