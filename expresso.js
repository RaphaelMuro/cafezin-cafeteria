{
  const svg = document.getElementById("expresso");
  const NS = "http://www.w3.org/2000/svg";
  const P = 0.34;
  const S = 1.7;
  const CX = 180;
  const FLOOR = 300;
  const SRC = -FLOOR / S - 8;
  const outer = { top: -86, r: 46, bot: -14, rb: 27, c: 53 };
  const inner = { top: -86, r: 41, bot: -60, rb: 33, c: 42 };
  const saucer = { y: -6, r: 90 };
  const handle = "M41 -74C66 -80 76 -56 60 -44C52 -38 42 -37 34 -39";
  const FILL = 0.72;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const f1 = (n) => Math.round(n * 10) / 10;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mid = (p) => (p.top + p.bot) / 2;
  const wallR = (p, t) => (1 - t) * (1 - t) * p.r + 2 * t * (1 - t) * p.c + t * t * p.rb;
  const silhouette = (p) =>
    `M${-p.r} ${p.top}A${p.r} ${f1(p.r * P)} 0 0 1 ${p.r} ${p.top}Q${p.c} ${mid(p)} ${p.rb} ${p.bot}A${p.rb} ${f1(p.rb * P)} 0 0 1 ${-p.rb} ${p.bot}Q${-p.c} ${mid(p)} ${-p.r} ${p.top}Z`;
  const bodyPath = (p) =>
    `M${-p.r} ${p.top}Q${-p.c} ${mid(p)} ${-p.rb} ${p.bot}A${p.rb} ${f1(p.rb * P)} 0 0 0 ${p.rb} ${p.bot}Q${p.c} ${mid(p)} ${p.r} ${p.top}A${p.r} ${f1(p.r * P)} 0 0 1 ${-p.r} ${p.top}Z`;
  const frontBand = (r1, y1, r2, y2) =>
    `M${-r1} ${y1}A${r1} ${f1(r1 * P)} 0 0 0 ${r1} ${y1}L${r2} ${y2}A${r2} ${f1(r2 * P)} 0 0 1 ${-r2} ${y2}Z`;
  const wallLine = (p, k, t0, t1) => {
    const y0 = lerp(p.top, p.bot, t0);
    const y1 = lerp(p.top, p.bot, t1);
    return `M${f1(k * wallR(p, t0))} ${f1(y0)}Q${f1(k * wallR(p, (t0 + t1) / 2) * 1.02)} ${f1((y0 + y1) / 2)} ${f1(k * wallR(p, t1))} ${f1(y1)}`;
  };
  const levelY = (f) => lerp(inner.bot, inner.top, f);
  const levelR = (f) => wallR(inner, 1 - f);
  const lin = (id, stops, vertical) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const rad = (id, stops, cx, cy, r) =>
    `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</radialGradient>`;
  const blur = (id, s) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;

  const fr = outer.rb * 0.86;
  const h = outer.bot - outer.top;
  const bubbles = [[-0.82, -0.3, 0.035], [-0.88, 0.1, 0.028], [-0.7, 0.55, 0.03], [0.86, -0.2, 0.03], [0.8, 0.4, 0.036], [0.55, 0.72, 0.026], [-0.4, -0.84, 0.024], [0.3, -0.88, 0.028], [-0.2, 0.9, 0.025]];

  const arte = `
  <defs>
    ${blur("eb05", 0.5)}${blur("eb1", 1)}${blur("eb2", 2)}${blur("eb3", 3.2)}
    ${lin("eCer", [[0, "#c3b49e"], [0.1, "#ddd1c0"], [0.3, "#f6f0e6"], [0.42, "#fffdf9"], [0.62, "#f1e8dc"], [0.85, "#d7c9b6"], [1, "#bba98f"]])}
    ${lin("eAlca", [[0, "#efe6da"], [0.5, "#d9ccba"], [1, "#b5a48c"]])}
    ${lin("eBorda", [[0, "#b9a990"], [0.3, "#e7ded1"], [0.55, "#ddd2c2"], [1, "#b7a68d"]])}
    <linearGradient id="eAo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(96,64,38)" stop-opacity="0"/><stop offset=".55" stop-color="rgb(96,64,38)" stop-opacity="0"/><stop offset="1" stop-color="rgb(96,64,38)" stop-opacity=".3"/></linearGradient>
    ${rad("eInt", [[0, "#fffdf9"], [0.55, "#f1e9dd"], [0.85, "#dccfbd"], [1, "#c9b9a2"]], 0.42, 0.18, 0.75)}
    ${rad("ePires", [[0, "#fffefb"], [0.5, "#f6f0e7"], [0.8, "#e9e0d3"], [0.93, "#ddd1c0"], [1, "#efe7dc"]], 0.45, 0.4, 0.55)}
    ${rad("eSombra", [[0, "rgba(0,0,0,0.55)"], [0.5, "rgba(0,0,0,0.22)"], [1, "rgba(0,0,0,0)"]], 0.5, 0.5, 0.5)}
    ${rad("eCrema", [[0, "#dba468"], [0.45, "#c88a4f"], [0.8, "#a0602f"], [1, "#6e3a1a"]], 0.45, 0.42, 0.5)}
    ${rad("eBrilho", [[0, "rgba(255,255,255,0.28)"], [0.6, "rgba(255,255,255,0.06)"], [1, "rgba(255,255,255,0)"]], 0.38, 0.3, 0.6)}
    <linearGradient id="eJato" gradientUnits="userSpaceOnUse" x1="0" y1="${SRC}" x2="0" y2="${SRC + 50}"><stop offset="0" stop-color="#3a1e0e" stop-opacity="0"/><stop offset="1" stop-color="#3a1e0e"/></linearGradient>
    <clipPath id="eClip"><path d="${silhouette(inner)}"/></clipPath>
  </defs>
  <g id="eSombraG" opacity="0">
    <ellipse cx="${CX + 14}" cy="${FLOOR + 6}" rx="${saucer.r * S * 1.2}" ry="${saucer.r * S * P * 1.25}" fill="url(#eSombra)"/>
  </g>
  <g id="eCorpo">
    <path d="${frontBand(saucer.r, saucer.y, saucer.r * 0.985, saucer.y + 7)}" fill="url(#eBorda)"/>
    <path d="${frontBand(saucer.r * 0.985, saucer.y + 7, saucer.r * 0.6, saucer.y + 11)}" fill="rgba(70,45,25,0.18)"/>
    <ellipse cy="${saucer.y}" rx="${saucer.r}" ry="${saucer.r * P}" fill="url(#ePires)"/>
    <ellipse cy="${saucer.y - 0.6}" rx="${saucer.r * 0.985}" ry="${saucer.r * P * 0.985}" fill="none" stroke="rgba(255,255,255,0.9)"/>
    <ellipse cy="${saucer.y}" rx="${saucer.r * 0.93}" ry="${saucer.r * P * 0.93}" fill="none" stroke="#5b331b" stroke-opacity=".55" stroke-width="1.4"/>
    <ellipse cy="${saucer.y + 1.6}" rx="${saucer.r * 0.76}" ry="${saucer.r * P * 0.76}" fill="none" stroke="rgba(110,80,55,0.16)" stroke-width="1.4"/>
    <ellipse cy="${saucer.y + 0.6}" rx="${saucer.r * 0.76}" ry="${saucer.r * P * 0.76}" fill="none" stroke="rgba(255,255,255,0.75)"/>
    <ellipse cx="1" cy="${outer.bot + 2.5}" rx="${outer.rb * 1.05}" ry="${outer.rb * P * 1.1}" fill="rgba(60,35,18,0.32)" filter="url(#eb2)"/>
    <path d="${frontBand(fr, outer.bot - 2, fr * 0.97, outer.bot + 4)}" fill="url(#eCer)"/>
    <path d="${handle}" fill="none" stroke="url(#eAlca)" stroke-width="8" stroke-linecap="round"/>
    <path d="${handle}" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.8" stroke-linecap="round" transform="translate(-0.6 -1.6)" filter="url(#eb1)"/>
    <ellipse cy="${outer.top}" rx="${outer.r}" ry="${outer.r * P}" fill="#fbf7f0"/>
    <ellipse cy="${inner.top + 0.8}" rx="${inner.r}" ry="${inner.r * P}" fill="url(#eInt)"/>
    <g clip-path="url(#eClip)">
      <path id="eLiq" fill="#2e1709"/>
      <ellipse id="eSup" fill="#3a1e0e"/>
      <g id="eCremaG" opacity="0">
        <ellipse id="eCremaE" fill="url(#eCrema)"/>
        <g id="eBolhas">${bubbles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,236,205,0.6)"/>`).join("")}</g>
      </g>
      <ellipse id="eBril" fill="url(#eBrilho)"/>
      <g id="eOndas" fill="none" stroke="rgba(255,240,220,.8)" stroke-width=".8"></g>
    </g>
    <path id="eJatoP" fill="url(#eJato)"/>
    <g id="eGotas"></g>
    <path d="${bodyPath(outer)}" fill="url(#eCer)"/>
    <path d="${bodyPath(outer)}" fill="url(#eAo)"/>
    <path d="${wallLine(outer, 0.93, 0.35, 0.92)}" fill="none" stroke="rgba(255,236,214,0.4)" stroke-width="3" filter="url(#eb2)"/>
    <path d="${wallLine(outer, -0.6, 0.12, 0.78)}" fill="none" stroke="white" stroke-opacity=".85" stroke-width="${h * 0.09}" stroke-linecap="round" filter="url(#eb3)"/>
    <path d="${wallLine(outer, -0.62, 0.16, 0.5)}" fill="none" stroke="white" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round" filter="url(#eb05)"/>
    <path d="${frontBand(outer.r, outer.top, inner.r, inner.top + 0.8)}" fill="#fbf7f0"/>
    <path d="M${-inner.r} ${inner.top + 0.8}A${inner.r} ${f1(inner.r * P)} 0 0 0 ${inner.r} ${inner.top + 0.8}" fill="none" stroke="rgba(90,60,35,0.22)" stroke-width=".8"/>
    <path d="M${-outer.r + 0.6} ${outer.top + 1.6}A${outer.r - 0.6} ${f1((outer.r - 0.6) * P)} 0 0 0 ${outer.r - 0.6} ${outer.top + 1.6}" fill="none" stroke="#5b331b" stroke-opacity=".85" stroke-width="1.7"/>
    <image href="icone-cafe.webp" x="-8" y="-62" width="16" height="24" opacity=".85"/>
  </g>`;
  svg.insertAdjacentHTML("afterbegin", arte);

  const $ = (id) => document.getElementById(id);
  const corpo = $("eCorpo");
  const sombra = $("eSombraG");
  const liq = $("eLiq");
  const sup = $("eSup");
  const cremaG = $("eCremaG");
  const cremaE = $("eCremaE");
  const bolhas = $("eBolhas");
  const bril = $("eBril");
  const jato = $("eJatoP");
  const gotasG = $("eGotas");
  const ondasG = $("eOndas");

  let st;
  const novo = () => ({
    modo: "entra",
    x: 560,
    vx: 0,
    y: FLOOR,
    vy: 0,
    a: 0,
    va: 0,
    nivel: 0,
    crema: 0,
    fase: "espera",
    t: 0,
    head: SRC,
    headV: 220,
    tail: SRC,
    tailV: 220,
    gotas: [],
    ondas: [],
    w: 0,
    vw: 0,
    pingos: 2,
  });

  const respingo = (x, y, n) => {
    for (let k = 0; k < n && st.gotas.length < 24; k++) {
      st.gotas.push({ x: x + (Math.random() - 0.5) * 3, y: y - 1, vx: (Math.random() - 0.5) * 120, vy: -(70 + Math.random() * 150), r: 0.7 + Math.random() * 1.2, solta: false });
    }
    if (st.ondas.length > 4) st.ondas.shift();
    st.ondas.push({ x, idade: 0 });
    st.vw -= 40;
  };

  const passo = (dt, tempo) => {
    if (st.modo === "entra" || st.modo === "parado") {
      const ax = -130 * (st.x - CX) - 15.5 * st.vx;
      st.vx += ax * dt;
      st.x += st.vx * dt;
      const alvo = clamp(-ax * 0.00011, -0.14, 0.14);
      st.va += (-240 * (st.a - alvo) - 15 * st.va) * dt;
      st.a += st.va * dt;
      if (st.modo === "entra" && Math.abs(st.x - CX) < 0.4 && Math.abs(st.vx) < 8) {
        st.x = CX;
        st.vx = 0;
        st.modo = "parado";
      }
    } else if (st.modo === "cai") {
      st.vy += 2600 * dt;
      st.y += st.vy * dt;
      st.x += st.vx * dt;
      st.a += st.va * dt;
      if (st.y > FLOOR + 600) st = novo();
      return;
    }

    const chegou = st.modo === "parado" || Math.abs(st.x - CX) < 16;
    const yS = levelY(st.nivel + 0.035 * st.crema);
    const sx = 0.12 * inner.r;
    if (chegou) {
      st.t += dt;
      if (st.fase === "espera" && st.t > 0.15) {
        st.fase = "pingo";
        st.t = 0;
      }
      if (st.fase === "pingo") {
        if (st.pingos > 0 && st.t > 0.12) {
          st.gotas.push({ x: sx, y: SRC + 10, vx: 0, vy: 130, r: 2.4, solta: true });
          st.pingos--;
          st.t = 0;
        } else if (st.pingos === 0 && st.t > 0.25) {
          st.fase = "cai";
        }
      }
      if (st.fase === "cai") {
        st.headV += 3000 * dt;
        st.head += st.headV * dt;
        if (st.head >= yS) {
          st.head = yS;
          st.fase = "flui";
          st.t = 0;
          respingo(sx, yS, 4);
        }
      }
      if (st.fase === "flui") {
        st.nivel = Math.min(FILL, st.nivel + dt * 0.4);
        st.head = yS;
        if (st.t > 0.14) {
          respingo(sx, yS, 2);
          st.t = 0;
        }
        if (st.nivel >= FILL) {
          st.fase = "cauda";
          st.pingos = 2;
        }
      }
      if (st.fase === "cauda") {
        st.head = yS;
        st.tailV += 3000 * dt;
        st.tail += st.tailV * dt;
        if (st.tail >= yS) {
          st.fase = "fim";
          st.t = 0;
        }
      }
      if (st.fase === "fim" && st.pingos > 0 && st.t > 0.3) {
        st.gotas.push({ x: sx, y: SRC + 10, vx: 0, vy: 120, r: 1.8, solta: true });
        st.pingos--;
        st.t = 0;
      }
      if (st.nivel > 0.05) st.crema = Math.min(1, st.crema + dt / (st.fase === "fim" ? 0.9 : 2.4));
    }

    for (const g of st.gotas) {
      g.vy += 2600 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      if (g.solta && g.y >= yS) {
        g.morta = true;
        if (st.nivel > 0.01) respingo(g.x, yS, 2);
        else st.nivel += 0.005;
      } else if (!g.solta && g.vy > 0 && g.y > yS + 2) g.morta = true;
    }
    st.gotas = st.gotas.filter((g) => !g.morta);
    for (const o of st.ondas) o.idade += dt;
    st.ondas = st.ondas.filter((o) => o.idade < 0.9);
    st.vw += (-260 * st.w - 6 * st.vw) * dt;
    st.w += st.vw * dt;
  };

  const desenha = (tempo) => {
    const k = clamp((st.x - CX) / 400, -1, 1);
    corpo.setAttribute("transform", `translate(${f1(st.x)} ${f1(st.y)}) scale(${S}) rotate(${f1((st.a * 180) / Math.PI)} 0 -40)`);
    sombra.setAttribute("opacity", st.modo === "cai" ? 0 : (1 - Math.abs(k)).toFixed(2));
    sombra.setAttribute("transform", `translate(${f1(st.x - CX)} 0)`);
    const f = st.nivel + 0.035 * st.crema;
    const y = levelY(f);
    const r = levelR(f);
    const onda = st.w * 0.25 + Math.sin(tempo * 9) * Math.min(0.6, Math.abs(st.vw) * 0.01);
    const vis = st.nivel > 0.002;
    liq.setAttribute("d", vis ? `M${-inner.r - 4} ${f1(y)}H${inner.r + 4}V${inner.bot + 6}H${-inner.r - 4}Z` : "");
    for (const el of [sup, cremaE, bril]) {
      el.setAttribute("cx", 0);
      el.setAttribute("cy", f1(y + onda * 0.3));
      el.setAttribute("rx", vis ? f1(r) : 0);
      el.setAttribute("ry", vis ? f1(Math.max(0.5, r * P + onda * 0.2)) : 0);
    }
    cremaG.setAttribute("opacity", (1 - Math.pow(1 - st.crema, 3)).toFixed(3));
    bolhas.setAttribute("transform", `translate(0 ${f1(y)}) scale(${f1(r)} ${f1(r * P)})`);
    const sx = 0.12 * inner.r;
    const fluxo = st.fase === "cai" || st.fase === "flui" || st.fase === "cauda";
    if (fluxo) {
      const topo = st.fase === "cauda" ? st.tail : SRC;
      const base = st.head;
      const w0 = 1.6;
      const w1 = 2.1;
      jato.setAttribute("d", `M${f1(sx - w0)} ${f1(topo)}L${f1(sx + w0)} ${f1(topo)}L${f1(sx + w1 * 0.6)} ${f1(base)}L${f1(sx - w1 * 0.6)} ${f1(base)}Z`);
    } else jato.setAttribute("d", "");
    gotasG.innerHTML = st.gotas.map((g) => `<circle cx="${f1(g.x)}" cy="${f1(g.y)}" r="${f1(g.r)}" fill="#3a1e0e"/>`).join("");
    ondasG.innerHTML = st.ondas
      .map((o) => {
        const rr = 2 + o.idade * 30;
        return `<ellipse cx="${f1(o.x)}" cy="${f1(y)}" rx="${f1(rr)}" ry="${f1(rr * P)}" opacity="${f1(1 - o.idade / 0.9)}"/>`;
      })
      .join("");
    svg.classList.toggle("pronto", st.fase === "fim" && st.crema > 0.6);
  };

  let ultimo = 0;
  let rodando = false;
  const quadro = (ms) => {
    const tempo = ms / 1000;
    const dt = ultimo ? clamp(tempo - ultimo, 0.001, 0.033) : 0.016;
    ultimo = tempo;
    passo(dt, tempo);
    desenha(tempo);
    const parado = st.modo === "parado" && st.fase === "fim" && st.pingos === 0 && st.gotas.length === 0 && st.ondas.length === 0 && st.crema >= 1 && Math.abs(st.vw) < 0.05;
    if (parado) {
      rodando = false;
      return;
    }
    requestAnimationFrame(quadro);
  };
  const inicia = () => {
    if (rodando) return;
    rodando = true;
    ultimo = 0;
    requestAnimationFrame(quadro);
  };

  st = novo();
  if (reduz) {
    st.modo = "parado";
    st.x = CX;
    st.nivel = FILL;
    st.crema = 1;
    st.fase = "fim";
    st.pingos = 0;
    desenha(0);
  } else {
    const obs = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) {
        inicia();
        obs.disconnect();
      }
    });
    obs.observe(svg);
  }

  document.getElementById("servir").addEventListener("click", () => {
    if (reduz) return;
    if (st.modo === "parado") {
      st.modo = "cai";
      st.vx = -520;
      st.vy = -300;
      st.va = -5;
    } else st = novo();
    inicia();
  });
}
