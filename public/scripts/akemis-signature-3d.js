/**
 * Akemis Signature 3D Engine (V4 Hong Kong Executive — Luminous Optical 3D Process)
 * Zéro sphère sombre / noire : matériaux optiques lumineux (clearcoat verre/perle, halo radial doux,
 * éclairage hémisphérique clair) + parcours unifié en 5 étapes avec connecteur vers la fiche intégrée.
 */
(function (global) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makeRenderer(canvas) {
    if (!global.THREE || !canvas) return null;
    try {
      const r = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (THREE.SRGBColorSpace) r.outputColorSpace = THREE.SRGBColorSpace;
      return r;
    } catch {
      return null;
    }
  }

  /** Creates a soft luminous radial glow texture for optical halos (never dark/muddy) */
  function createGlowTexture(rgbaInner, rgbaMid) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, rgbaInner);
    g.addColorStop(0.42, rgbaMid);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  /**
   * 1. HERO HARBOUR FLOW — Fines lignes de flux lumineux au-dessus de la baie de Hong Kong
   */
  function initHarbourFlow3D(canvasId) {
    const canvas = document.getElementById(canvasId);
    const renderer = makeRenderer(canvas);
    if (!renderer) return { triggerScenario() {} };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.8, 9.2);
    camera.lookAt(0, 0, 0);

    function resize() {
      const p = canvas.parentElement || document.body;
      const w = p.clientWidth || window.innerWidth;
      const h = p.clientHeight || 680;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    const group = new THREE.Group();
    scene.add(group);

    const arcConfigs = [
      { y0: -1.8, yMid: 1.4, y1: -0.6, z: -1.2, opacity: 0.24, speed: 0.12 },
      { y0: -2.2, yMid: 0.7, y1: -1.2, z: -0.4, opacity: 0.34, speed: 0.16 },
      { y0: -1.4, yMid: 2.1, y1: 0.2, z: -2.0, opacity: 0.16, speed: 0.09 },
      { y0: -2.5, yMid: -0.2, y1: -1.6, z: 0.3, opacity: 0.28, speed: 0.19 },
      { y0: -0.9, yMid: 1.75, y1: -0.3, z: -1.6, opacity: 0.18, speed: 0.14 },
    ];

    const glowTex = createGlowTexture("rgba(59,130,246,0.95)", "rgba(59,130,246,0.28)");
    const travelers = [];
    const activeColor = new THREE.Color(0x2554e8);
    let targetColor = new THREE.Color(0x2554e8);

    arcConfigs.forEach((cfg, idx) => {
      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(-8.2, cfg.y0, cfg.z),
        new THREE.Vector3(-2.6, cfg.yMid, cfg.z + 0.9),
        new THREE.Vector3(2.8, cfg.yMid * 0.65, cfg.z - 0.6),
        new THREE.Vector3(8.4, cfg.y1, cfg.z)
      );
      const pts = curve.getPoints(96);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({
          color: idx % 2 === 0 ? 0x3b82f6 : 0x64748b,
          transparent: true,
          opacity: cfg.opacity,
        })
      );
      group.add(line);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTex, color: 0x3b82f6, transparent: true, opacity: 0.9 })
      );
      sprite.scale.set(0.32, 0.32, 1);
      group.add(sprite);
      travelers.push({ curve, bead: sprite, offset: idx * 0.21, speed: cfg.speed });
    });

    const dustCount = 40;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 14;
      dustPos[i * 3 + 1] = (Math.random() - 0.3) * 5.2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: 0x3b82f6, size: 0.048, transparent: true, opacity: 0.35 });
    const dust = new THREE.Points(dustGeo, dustMat);
    group.add(dust);

    let mx = 0, my = 0, boostSpeed = 0;
    let rafId = null;
    let disposed = false;
    let externalPaused = false;
    let inViewport = true;

    function isPaused() {
      return disposed || externalPaused || !inViewport || document.hidden;
    }

    function scheduleNext() {
      if (prefersReduced || rafId !== null || isPaused()) return;
      rafId = requestAnimationFrame(animate);
    }

    function onPointerMove(e) {
      if (isPaused()) return;
      mx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      my = (e.clientY / window.innerHeight - 0.5) * 0.28;
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        inViewport = entries.some((en) => en.isIntersecting);
        if (!isPaused()) scheduleNext();
      }, { threshold: 0.01 });
      io.observe(canvas);
    }

    function onVisibility() {
      if (!isPaused()) scheduleNext();
    }
    document.addEventListener("visibilitychange", onVisibility);

    const clock = new THREE.Clock();
    function animate() {
      rafId = null;
      if (disposed) return;
      const t = clock.getElapsedTime();
      boostSpeed *= 0.94;
      activeColor.lerp(targetColor, 0.06);

      travelers.forEach((tr) => {
        const u = (t * (tr.speed + boostSpeed * 0.25) + tr.offset) % 1;
        tr.curve.getPointAt(u, tr.bead.position);
        tr.bead.material.color.copy(activeColor);
      });
      dustMat.color.copy(activeColor);
      dust.position.y = Math.sin(t * 0.35) * 0.14;

      group.rotation.y += (mx * 0.16 - group.rotation.y) * 0.03;
      group.rotation.x += (-my * 0.1 - group.rotation.x) * 0.03;

      renderer.render(scene, camera);
      if (!prefersReduced && !isPaused()) rafId = requestAnimationFrame(animate);
    }
    animate();

    return {
      triggerScenario(hex) {
        if (hex) targetColor = new THREE.Color(hex);
        boostSpeed = 1.0;
        if (!isPaused()) scheduleNext();
      },
      setPaused(flag) {
        externalPaused = Boolean(flag);
        if (externalPaused && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!isPaused()) {
          scheduleNext();
        }
      },
      dispose() {
        disposed = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (io) io.disconnect();
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibility);
        renderer.dispose();
      },
    };
  }

  /**
   * 2. PARCOURS 3D LUMINEUX UNIFIÉ EN 5 ÉTAPES
   * Sources -> Processus -> Prototype -> Validation -> Mise en production
   */
  const PROCESS_STEPS = [
    {
      index: 0,
      num: "01",
      short: "Sources",
      title: "Inventaire & connexion de vos sources",
      duration: "Jours 1 – 2",
      tags: ["Excel / CSV", "Catalogues PDF", "ERP / CRM", "Emails"],
      summary:
        "Nous partons de votre matière réelle : tableurs Excel critiques, catalogues PDF, boîtes mail, ERP/CRM et historiques de devis. Nous structurons une base fiable et prête pour vos agents IA.",
      akemisDoes: "Cartographie des sources, nettoyage de structure et mise en place des connecteurs sécurisés en lecture seule.",
      clientDoes: "Partage d'un échantillon représentatif de documents et fichiers (sous NDA si souhaité).",
      deliverable: "Cartographie des flux & schéma de données validé",
      guarantee: "Zéro perturbation de vos outils en production pendant toute la conception.",
      pos: [-4.4, 1.38, 0.0],
    },
    {
      index: 1,
      num: "02",
      short: "Processus",
      title: "Modélisation des processus & règles métier",
      duration: "Jours 3 – 4",
      tags: ["Règles de marge", "Workflows", "Droits RBAC", "Garde-fous IA"],
      summary:
        "Nous formalisons avec précision vos règles de calcul, marges, délais, exceptions et droits d'accès — en traçant la frontière exacte entre ce que prépare l'agent IA et ce que décide votre équipe.",
      akemisDoes: "Design des workflows, architecture des agents IA, garde-fous déterministes et budget forfaitaire fixe.",
      clientDoes: "Atelier ciblé de 2h avec 1 ou 2 référents métier pour trancher les règles clés.",
      deliverable: "Architecture applicative & agentique + forfait garanti",
      guarantee: "Périmètre limpide et chiffrage ferme avant de lancer la construction.",
      pos: [-2.2, 1.72, -0.2],
    },
    {
      index: 2,
      num: "03",
      short: "Prototype",
      title: "Prototype fonctionnel sur vos vraies données",
      duration: "Jours 5 – 10",
      tags: ["App cliquable", "Données réelles", "Agents IA v1", "Sources citées"],
      summary:
        "En 10 jours ouvrés, vous manipulez une première application réelle assemblée sur nos briques éprouvées (issues d'Akemis Ledger), avec vos premiers agents IA connectés à votre échantillon.",
      akemisDoes: "Développement rapide de l'interface, des premiers agents et de l'affichage des sources citées.",
      clientDoes: "Test concret sur 3 à 5 dossiers réels pour valider l'ergonomie et la justesse métier.",
      deliverable: "Application prototype cliquable en ligne dès J+10",
      guarantee: "Vous jugez sur pièce avec vos propres données avant d'industrialiser.",
      pos: [0.0, 1.38, 0.2],
    },
    {
      index: 3,
      num: "04",
      short: "Validation",
      title: "Validation terrain, fiabilité & gouvernance",
      duration: "Semaines 3 – 4",
      tags: ["Tests terrain", "Human-in-Loop", "Audit trail", "Sécurité"],
      summary:
        "Itérations courtes avec vos utilisateurs clés, renforcement de la fiabilité IA (citation obligatoire des sources, seuils de confiance, validation humaine en 1 clic), permissions par rôle et tests sécurité.",
      akemisDoes: "Ajustements ergonomiques, tests de précision, contrôle d'accès (RBAC) et piste d'audit complète.",
      clientDoes: "Pilote sur dossiers réels et validation de la recette fonctionnelle.",
      deliverable: "Recette métier & sécurité validée par vos équipes",
      guarantee: "Aucune décision sensible n'est exécutée sans validation humaine explicite.",
      pos: [2.2, 1.72, -0.18],
    },
    {
      index: 4,
      num: "05",
      short: "Mise en prod",
      title: "Mise en production & propriété intégrale",
      duration: "Semaines 5 – 6",
      tags: ["Votre Cloud", "100 % Code Git", "0 € / siège", "Formation"],
      summary:
        "Déploiement sur l'infrastructure cloud de votre choix (dans votre région), connexion définitive à votre ERP/facturation, prise en main équipe et transfert complet du code source.",
      akemisDoes: "Mise en production sécurisée, transfert du dépôt Git, documentation et accompagnement au lancement.",
      clientDoes: "Déploiement auprès de vos utilisateurs — l'application devient votre actif durable.",
      deliverable: "Application en production + 100 % du code source",
      guarantee: "0 € de licence par utilisateur supplémentaire, zéro verrouillage fournisseur.",
      pos: [4.4, 1.42, 0.05],
    },
  ];

  function initDeliveryProcess3D(canvasId, overlayId, connectorId, onStepChange) {
    const canvas = document.getElementById(canvasId);
    const overlay = document.getElementById(overlayId);
    const connector = connectorId ? document.getElementById(connectorId) : null;
    const renderer = makeRenderer(canvas);
    if (!renderer) return { setStep() {}, next() {}, prev() {}, steps: PROCESS_STEPS };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.25, 10.2);
    camera.lookAt(0, 0.2, 0);

    let width = 1000, height = 580;
    function resize() {
      const p = canvas.parentElement || document.body;
      width = p.clientWidth || 1000;
      height = p.clientHeight || 580;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    // Bright studio hemisphere lighting — eliminates ALL dark/black undersides!
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 2.3);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 9, 8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x93c5fd, 1.0);
    fill.position.set(-6, 3, 6);
    scene.add(fill);

    const world = new THREE.Group();
    scene.add(world);

    // Subtle light architectural latitude guides
    const bgLineMat = new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.7 });
    [0.5, 1.4, 2.3].forEach((y) => {
      const pts = [new THREE.Vector3(-7.6, y, -1.8), new THREE.Vector3(7.6, y, -1.8)];
      world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), bgLineMat));
    });

    const vectors = PROCESS_STEPS.map((s) => new THREE.Vector3(...s.pos));
    const spline = new THREE.CatmullRomCurve3(vectors, false, "centripetal", 0.5);

    // Base silky silver track
    world.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(spline, 160, 0.015, 12, false),
        new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.85 })
      )
    );

    // Active luminous sapphire progress ribbon
    const progTubeGeo = new THREE.TubeGeometry(spline, 160, 0.03, 16, false);
    const progTube = new THREE.Mesh(
      progTubeGeo,
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.92 })
    );
    world.add(progTube);
    const totalIndices = progTubeGeo.index ? progTubeGeo.index.count : 0;

    // Luminous optical glow textures (blue, emerald, pearl)
    const blueGlowTex = createGlowTexture("rgba(59,130,246,0.55)", "rgba(96,165,250,0.18)");
    const mintGlowTex = createGlowTexture("rgba(16,185,129,0.52)", "rgba(52,211,153,0.16)");
    const beadGlowTex = createGlowTexture("rgba(37,99,235,0.95)", "rgba(96,165,250,0.35)");

    // Flowing luminous beads along the spline
    const pulses = [];
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: beadGlowTex, transparent: true, opacity: 0.9 })
      );
      sp.scale.set(0.26, 0.26, 1);
      world.add(sp);
      pulses.push({ mesh: sp, offset: i / 6, speed: 0.1 });
    }

    // Build 5 luminous frosted-glass & pearl optical nodes (NEVER dark or black!)
    const nodes = [];
    const labelButtons = [];
    if (overlay) overlay.innerHTML = "";

    const coreGeo = new THREE.SphereGeometry(0.16, 48, 48);
    const glassShellGeo = new THREE.SphereGeometry(0.28, 48, 48);
    const ringGeo1 = new THREE.TorusGeometry(0.42, 0.01, 20, 100);
    const ringGeo2 = new THREE.TorusGeometry(0.56, 0.0055, 16, 100);
    const pulseRingGeo = new THREE.TorusGeometry(0.44, 0.008, 16, 100);

    PROCESS_STEPS.forEach((step, idx) => {
      const g = new THREE.Group();
      g.position.copy(vectors[idx]);

      // Soft radial bloom halo behind node
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: idx === 3 ? mintGlowTex : blueGlowTex,
          transparent: true,
          opacity: 0.2,
          depthWrite: false,
        })
      );
      halo.scale.set(1.35, 1.35, 1);
      g.add(halo);

      // Luminous inner core (bright sapphire / white-blue / emerald — zero metalness!)
      const coreMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd });
      const core = new THREE.Mesh(coreGeo, coreMat);
      g.add(core);

      // Outer frosted crystal glass shell (luminous, crisp specular shine)
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: 0xeff6ff,
        emissiveIntensity: 0.35,
        roughness: 0.12,
        metalness: 0.0,
        transparent: true,
        opacity: 0.58,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      });
      const orb = new THREE.Mesh(glassShellGeo, shellMat);
      orb.userData = { stepIndex: idx };
      g.add(orb);

      // Crisp cobalt/silver precision rings
      const ring1 = new THREE.Mesh(
        ringGeo1,
        new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.35 })
      );
      g.add(ring1);

      const ring2 = new THREE.Mesh(
        ringGeo2,
        new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.18 })
      );
      ring2.rotation.x = Math.PI * 0.38;
      g.add(ring2);

      const pulseRing = new THREE.Mesh(
        pulseRingGeo,
        new THREE.MeshBasicMaterial({ color: idx === 3 ? 0x10b981 : 0x3b82f6, transparent: true, opacity: 0 })
      );
      g.add(pulseRing);

      // 4 glowing luminous micro-sparks around the active node
      const micros = [];
      for (let m = 0; m < 4; m++) {
        const sMat = new THREE.SpriteMaterial({
          map: idx === 3 && m % 2 === 0 ? mintGlowTex : beadGlowTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(sMat);
        sp.scale.set(0.18, 0.18, 1);
        g.add(sp);
        micros.push({ mesh: sp, mat: sMat, angle: (m / 4) * Math.PI * 2 });
      }

      world.add(g);
      nodes.push({ g, orb, core, coreMat, shellMat, halo, ring1, ring2, pulseRing, micros, basePos: vectors[idx].clone() });

      if (overlay) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "node-3d-tag";
        btn.innerHTML = `<span class="n-idx">${step.num}</span><span class="n-lbl">${step.short}</span><span class="n-dur">${step.duration}</span>`;
        btn.addEventListener("click", () => setStep(idx));
        overlay.appendChild(btn);
        labelButtons.push(btn);
      }
    });

    let activeSteps = PROCESS_STEPS;
    let activeIdx = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let camTargetX = vectors[0].x * 0.18;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);

    function setStep(idx) {
      activeIdx = Math.max(0, Math.min(activeSteps.length - 1, idx));
      targetProgress = activeIdx / (activeSteps.length - 1);
      camTargetX = vectors[activeIdx].x * 0.18;

      nodes.forEach((n, i) => {
        const isActive = i === activeIdx;
        const isDone = i < activeIdx;
        if (isActive) {
          const activeHex = i === 3 ? 0x10b981 : 0x2563eb;
          n.coreMat.color.setHex(activeHex);
          n.shellMat.color.setHex(0xffffff);
          n.shellMat.emissive.setHex(i === 3 ? 0xd1fae5 : 0xdbeafe);
          n.shellMat.emissiveIntensity = 0.55;
          n.shellMat.opacity = 0.62;
          n.halo.material.opacity = 0.92;
          n.halo.scale.set(1.75, 1.75, 1);
          n.ring1.material.color.setHex(activeHex);
          n.ring1.material.opacity = 0.9;
          n.ring2.material.opacity = 0.45;
          n.micros.forEach((m) => (m.mat.opacity = 0.95));
        } else if (isDone) {
          // Completed: bright sky-sapphire pearl (NEVER black!)
          n.coreMat.color.setHex(0x3b82f6);
          n.shellMat.color.setHex(0xf8fafc);
          n.shellMat.emissive.setHex(0xe0e7ff);
          n.shellMat.emissiveIntensity = 0.45;
          n.shellMat.opacity = 0.68;
          n.halo.material.opacity = 0.35;
          n.halo.scale.set(1.25, 1.25, 1);
          n.ring1.material.color.setHex(0x60a5fa);
          n.ring1.material.opacity = 0.55;
          n.ring2.material.opacity = 0.12;
          n.micros.forEach((m) => (m.mat.opacity = 0));
          n.pulseRing.material.opacity = 0;
        } else {
          // Upcoming: crisp luminous alabaster-pearl with soft sky core
          n.coreMat.color.setHex(0xbfdbfe);
          n.shellMat.color.setHex(0xffffff);
          n.shellMat.emissive.setHex(0xf8fafc);
          n.shellMat.emissiveIntensity = 0.5;
          n.shellMat.opacity = 0.74;
          n.halo.material.opacity = 0.16;
          n.halo.scale.set(1.1, 1.1, 1);
          n.ring1.material.color.setHex(0x94a3b8);
          n.ring1.material.opacity = 0.42;
          n.ring2.material.opacity = 0.08;
          n.micros.forEach((m) => (m.mat.opacity = 0));
          n.pulseRing.material.opacity = 0;
        }
      });

      labelButtons.forEach((b, i) => {
        b.classList.toggle("active", i === activeIdx);
        b.classList.toggle("done", i < activeIdx);
        b.setAttribute("aria-pressed", i === activeIdx ? "true" : "false");
      });

      if (typeof onStepChange === "function") onStepChange({ ...activeSteps[activeIdx], index: activeIdx });
    }

    function updateLocale(localizedSteps) {
      if (!Array.isArray(localizedSteps) || localizedSteps.length !== PROCESS_STEPS.length) return;
      activeSteps = localizedSteps;
      labelButtons.forEach((btn, i) => {
        const st = activeSteps[i];
        btn.innerHTML = `<span class="n-idx">${st.num}</span><span class="n-lbl">${st.short}</span><span class="n-dur">${st.duration}</span>`;
      });
      if (typeof onStepChange === "function") onStepChange({ ...activeSteps[activeIdx], index: activeIdx });
    }

    function onCanvasPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodes.map((n) => n.orb));
      canvas.style.cursor = hits.length ? "pointer" : "default";
    }

    function onCanvasClick(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodes.map((n) => n.orb));
      if (hits.length) setStep(hits[0].object.userData.stepIndex);
    }

    canvas.addEventListener("pointermove", onCanvasPointerMove);
    canvas.addEventListener("click", onCanvasClick);

    setStep(0);

    const projVec = new THREE.Vector3();
    const activeProj = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = null;
    let disposed = false;
    let externalPaused = false;
    let inViewport = true;
    const lastLabelTransform = [];
    let lastConnX = "";
    let lastConnY = "";

    function isPaused() {
      return disposed || externalPaused || !inViewport || document.hidden;
    }

    function scheduleNext() {
      if (prefersReduced || rafId !== null || isPaused()) return;
      rafId = requestAnimationFrame(animate);
    }

    let io = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        inViewport = entries.some((en) => en.isIntersecting);
        if (!isPaused()) scheduleNext();
      }, { threshold: 0.01 });
      io.observe(canvas);
    }

    function onVisibility() {
      if (!isPaused()) scheduleNext();
    }
    document.addEventListener("visibilitychange", onVisibility);

    function animate() {
      rafId = null;
      if (disposed) return;
      const t = clock.getElapsedTime();
      currentProgress += (targetProgress - currentProgress) * 0.08;
      if (totalIndices > 0) {
        progTubeGeo.setDrawRange(0, Math.floor(totalIndices * Math.max(0.005, currentProgress)));
      }

      camera.position.x += (camTargetX - camera.position.x) * 0.055;
      camera.lookAt(camTargetX * 0.36, 0.2, 0);

      nodes.forEach((n, i) => {
        const isActive = i === activeIdx;
        const bob = prefersReduced ? 0 : Math.sin(t * 1.2 + i * 1.1) * 0.045;
        n.g.position.y = n.basePos.y + bob;

        const targetScale = isActive ? 1.24 : 0.94;
        n.orb.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        n.core.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        if (!prefersReduced) {
          n.ring1.rotation.z = t * (isActive ? 0.5 : 0.12);
          n.ring1.rotation.x = Math.sin(t * 0.55 + i) * 0.35;
          n.ring2.rotation.y = -t * (isActive ? 0.42 : 0.12);

          if (isActive) {
            if (i === 0) {
              n.micros.forEach((m, k) => {
                const cycle = 1 - ((t * 0.55 + k * 0.25) % 1);
                const r = 0.34 + cycle * 0.65;
                m.mesh.position.set(Math.cos(m.angle + t * 0.4) * r, Math.sin(m.angle + t * 0.4) * r * 0.55, Math.sin(m.angle) * 0.2);
              });
            } else if (i === 1) {
              n.micros.forEach((m, k) => {
                const a = t * 1.1 + m.angle;
                m.mesh.position.set(Math.cos(a) * 0.58, k % 2 === 0 ? Math.sin(a) * 0.18 : Math.sin(a) * 0.58, Math.sin(a) * 0.28);
              });
            } else if (i === 2) {
              const r = 0.42 + (Math.sin(t * 2.1) + 1) * 0.12;
              n.micros.forEach((m) => {
                const a = t * 1.4 + m.angle;
                m.mesh.position.set(Math.cos(a) * r, Math.sin(a) * r, Math.cos(a * 2) * 0.22);
              });
            } else if (i === 3) {
              n.micros.forEach((m) => {
                const a = t * 1.2 + m.angle;
                m.mesh.position.set(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0);
              });
              const p = (t * 0.7) % 1;
              n.pulseRing.scale.setScalar(1 + p * 0.9);
              n.pulseRing.material.opacity = (1 - p) * 0.52;
            } else {
              n.micros.forEach((m, k) => {
                const a = t * 1.3 + k * Math.PI;
                m.mesh.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.25, Math.sin(a) * 0.55);
                m.mat.opacity = k < 2 ? 0.95 : 0;
              });
              const p = (t * 0.55) % 1;
              n.pulseRing.scale.setScalar(1 + p * 1.25);
              n.pulseRing.material.opacity = (1 - p) * 0.5;
            }
          }
        }

        if (labelButtons[i]) {
          projVec.copy(n.g.position);
          projVec.y += 0.62;
          projVec.project(camera);
          const lx = (projVec.x * 0.5 + 0.5) * width;
          const ly = (-projVec.y * 0.5 + 0.5) * height;
          const nextTf = `translate(-50%, -50%) translate(${lx.toFixed(1)}px, ${ly.toFixed(1)}px)`;
          if (lastLabelTransform[i] !== nextTf) {
            lastLabelTransform[i] = nextTf;
            labelButtons[i].style.transform = nextTf;
          }
        }
      });

      if (connector) {
        activeProj.copy(nodes[activeIdx].g.position);
        activeProj.y -= 0.34;
        activeProj.project(camera);
        const cx = `${((activeProj.x * 0.5 + 0.5) * width).toFixed(1)}px`;
        const cy = `${((-activeProj.y * 0.5 + 0.5) * height).toFixed(1)}px`;
        if (lastConnX !== cx) {
          lastConnX = cx;
          connector.style.left = cx;
        }
        if (lastConnY !== cy) {
          lastConnY = cy;
          connector.style.top = cy;
        }
      }

      if (!prefersReduced) {
        pulses.forEach((p) => {
          const u = (t * p.speed + p.offset) % 1;
          spline.getPointAt(u, p.mesh.position);
          p.mesh.visible = u <= Math.max(0.18, currentProgress + 0.04);
        });
      }

      renderer.render(scene, camera);
      if (!prefersReduced && !isPaused()) rafId = requestAnimationFrame(animate);
    }
    animate();

    return {
      setStep,
      updateLocale,
      getActiveIndex() { return activeIdx; },
      next() { setStep((activeIdx + 1) % activeSteps.length); },
      prev() { setStep((activeIdx - 1 + activeSteps.length) % activeSteps.length); },
      setPaused(flag) {
        externalPaused = Boolean(flag);
        if (externalPaused && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!isPaused()) {
          scheduleNext();
        }
      },
      dispose() {
        disposed = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (io) io.disconnect();
        window.removeEventListener("resize", resize);
        canvas.removeEventListener("pointermove", onCanvasPointerMove);
        canvas.removeEventListener("click", onCanvasClick);
        document.removeEventListener("visibilitychange", onVisibility);
        if (overlay) overlay.innerHTML = "";
        renderer.dispose();
      },
      steps: PROCESS_STEPS,
    };
  }

  global.AkemisSignature3D = {
    initHarbourFlow3D,
    initDeliveryProcess3D,
    PROCESS_STEPS,
  };
})(window);
