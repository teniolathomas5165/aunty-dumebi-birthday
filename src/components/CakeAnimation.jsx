
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const NUM_CANDLES = 5;

const candleColors = [
  0xd8b4fe,
  0xf5d0fe,
  0xfde68a,
  0xc4b5fd,
  0xffffff,
];

export default function CakeAnimation({ onDone }) {
  const mountRef = useRef(null);
  const sceneRef = useRef({});
  const [candles, setCandles] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const el = mountRef.current;
    const W = el.clientWidth;
    const H = el.clientHeight;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    el.appendChild(renderer.domElement);

    // SCENE AND CAMERA
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
    camera.position.set(0, 3.5, 8.5);
    camera.lookAt(0, 1.4, 0);

    // LIGHTING
    scene.add(new THREE.AmbientLight(0xf0e8ff, 1.1));

    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(5, 10, 6);
    sun.castShadow = true;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xc4afff, 0.9);
    fill.position.set(-4, 2, -3);
    scene.add(fill);

    const goldLight = new THREE.PointLight(0xffd88a, 1.2, 12);
    goldLight.position.set(2, 4, 4);
    scene.add(goldLight);

    // CAKE GROUP
    const cake = new THREE.Group();
    scene.add(cake);

    const cyl = (r, h, segs = 96) =>
      new THREE.CylinderGeometry(r, r, h, segs);

    const mat = (hex, rough = 0.3, metalness = 0.05) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: rough,
        metalness,
      });

    const goldMat = mat(0xd4af37, 0.22, 0.8);
    const paleGoldMat = mat(0xffe6a3, 0.25, 0.65);
    const pearlMat = mat(0xfff3fc, 0.18, 0.15);
    const lavenderMat = mat(0xe9d5ff, 0.24, 0.1);
    const whiteMat = mat(0xfffaff, 0.2, 0.05);

    // DECORATION HELPERS

    // Circular pearl borders
    const addPearlRing = (
      radius,
      y,
      count,
      size = 0.035,
      material = pearlMat
    ) => {
      const geometry = new THREE.SphereGeometry(size, 12, 10);

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;

        const pearl = new THREE.Mesh(geometry, material);

        pearl.position.set(
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius
        );

        cake.add(pearl);
      }
    };

    // Metallic circular bands
    const addGoldBand = (radius, y, thickness = 0.018) => {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(radius, thickness, 8, 100),
        goldMat
      );

      band.rotation.x = Math.PI / 2;
      band.position.y = y;
      cake.add(band);
    };

    // Small decorative flowers
    const addFlower = (x, y, z, scale = 1) => {
      const flower = new THREE.Group();

      const petalGeometry = new THREE.SphereGeometry(
        0.075 * scale,
        14,
        12
      );

      const petalMaterial = lavenderMat;

      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;

        const petal = new THREE.Mesh(
          petalGeometry,
          petalMaterial
        );

        petal.scale.set(1, 0.65, 0.45);

        petal.position.set(
          Math.cos(angle) * 0.075 * scale,
          Math.sin(angle) * 0.075 * scale,
          0
        );

        flower.add(petal);
      }

      const center = new THREE.Mesh(
        new THREE.SphereGeometry(0.045 * scale, 12, 10),
        paleGoldMat
      );

      center.position.z = 0.025;
      flower.add(center);

      flower.position.set(x, y, z);
      cake.add(flower);
    };

    // Small gold studs around the cake
    const addGoldStuds = (radius, y, count, size = 0.025) => {
      const geometry = new THREE.SphereGeometry(size, 10, 8);

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;

        const stud = new THREE.Mesh(geometry, goldMat);

        stud.position.set(
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius
        );

        cake.add(stud);
      }
    };

    // CAKE PLATE
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.3, 0.15, 96),
      mat(0xeee4ff, 0.18, 0.25)
    );

    plate.position.y = 0.075;
    plate.castShadow = true;
    plate.receiveShadow = true;
    cake.add(plate);

    // GOLD PLATE TRIM
    addGoldBand(2.34, 0.11, 0.025);
    addPearlRing(2.28, 0.16, 64, 0.025, paleGoldMat);

    // BOTTOM TIER - ROYAL PURPLE
    const botH = 1.1;
    const botR = 1.85;
    const botY = 0.15 + botH / 2;

    const bot = new THREE.Mesh(
      cyl(botR, botH),
      mat(0x7650a8, 0.28)
    );

    bot.position.y = botY;
    bot.castShadow = true;
    bot.receiveShadow = true;
    cake.add(bot);

    // Bottom tier frosting
    const fd1 = new THREE.Mesh(
      new THREE.CylinderGeometry(botR + 0.04, botR + 0.04, 0.07, 96),
      whiteMat
    );

    fd1.position.y = botY + botH / 2 + 0.035;
    cake.add(fd1);

    // Bottom tier gold borders
    addGoldBand(botR + 0.012, botY - botH / 2 + 0.12);
    addGoldBand(botR + 0.012, botY + botH / 2 - 0.12);

    // Bottom tier pearl decorations
    addPearlRing(botR + 0.015, botY - botH / 2 + 0.12, 72, 0.035);
    addPearlRing(botR + 0.015, botY + botH / 2 - 0.12, 72, 0.035);

    // Decorative gold studs
    addGoldStuds(botR + 0.018, botY, 48, 0.024);

    // MIDDLE TIER - DEEP LAVENDER
    const midH = 0.95;
    const midR = 1.3;
    const midY = botY + botH / 2 + 0.07 + midH / 2;

    const mid = new THREE.Mesh(
      cyl(midR, midH),
      mat(0x9875d0, 0.26)
    );

    mid.position.y = midY;
    mid.castShadow = true;
    mid.receiveShadow = true;
    cake.add(mid);

    const fd2 = new THREE.Mesh(
      new THREE.CylinderGeometry(midR + 0.04, midR + 0.04, 0.07, 96),
      whiteMat
    );

    fd2.position.y = midY + midH / 2 + 0.035;
    cake.add(fd2);

    // Middle tier gold borders and pearls
    addGoldBand(midR + 0.012, midY - midH / 2 + 0.12);
    addGoldBand(midR + 0.012, midY + midH / 2 - 0.12);

    addPearlRing(midR + 0.015, midY - midH / 2 + 0.12, 56, 0.032);
    addPearlRing(midR + 0.015, midY + midH / 2 - 0.12, 56, 0.032);

    // Middle tier gold studs
    addGoldStuds(midR + 0.018, midY, 36, 0.022);

    // TOP TIER - LIGHT LAVENDER
    const topH = 0.8;
    const topR = 0.82;
    const topY = midY + midH / 2 + 0.07 + topH / 2;

    const top = new THREE.Mesh(
      cyl(topR, topH),
      mat(0xc4a8f0, 0.24)
    );

    top.position.y = topY;
    top.castShadow = true;
    top.receiveShadow = true;
    cake.add(top);

    const fd3 = new THREE.Mesh(
      new THREE.CylinderGeometry(topR + 0.04, topR + 0.04, 0.07, 96),
      whiteMat
    );

    fd3.position.y = topY + topH / 2 + 0.035;
    cake.add(fd3);

    // Top tier gold borders and pearl trim
    addGoldBand(topR + 0.012, topY - topH / 2 + 0.1);
    addGoldBand(topR + 0.012, topY + topH / 2 - 0.1);

    addPearlRing(topR + 0.015, topY - topH / 2 + 0.1, 44, 0.028);
    addPearlRing(topR + 0.015, topY + topH / 2 - 0.1, 44, 0.028);

    // FLORAL DETAILS ON THE FRONT OF EACH TIER
    const botSurfaceZ = Math.sqrt(botR * botR - 0.35 * 0.35);
    const midSurfaceZ = Math.sqrt(midR * midR - 0.22 * 0.22);
    const topSurfaceZ = Math.sqrt(topR * topR - 0.12 * 0.12);

    // Bottom tier flowers
    addFlower(-0.48, botY + 0.05, botSurfaceZ + 0.015, 1.15);
    addFlower(0.48, botY + 0.05, botSurfaceZ + 0.015, 1.15);
    addFlower(0, botY - 0.25, botR + 0.015, 0.85);

    // Middle tier flowers
    addFlower(-0.3, midY + 0.05, midSurfaceZ + 0.015, 0.9);
    addFlower(0.3, midY + 0.05, midSurfaceZ + 0.015, 0.9);
    addFlower(0, midY - 0.23, midR + 0.015, 0.7);

    // Top tier flowers
    addFlower(-0.18, topY + 0.04, topSurfaceZ + 0.015, 0.65);
    addFlower(0.18, topY + 0.04, topSurfaceZ + 0.015, 0.65);

    // CREAM SWIRL
    const swirl = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.38, 32),
      whiteMat
    );

    swirl.position.y = topY + topH / 2 + 0.07 + 0.19;
    cake.add(swirl);

    // CREAM SWIRL GOLD DETAIL
    const swirlRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.15, 0.018, 8, 40),
      paleGoldMat
    );

    swirlRing.position.y = swirl.position.y - 0.1;
    swirlRing.rotation.x = Math.PI / 2;
    cake.add(swirlRing);

    // CANDLES
    const candleBaseY = topY + topH / 2 + 0.07 + 0.38 + 0.04;

    const flameObjs = [];
    const flameLights = [];

    const candleAngles = [0, 1.257, 2.513, 3.77, 5.027];

    candleAngles.forEach((angle, i) => {
      const cx = Math.cos(angle) * 0.5;
      const cz = Math.sin(angle) * 0.5;

      const cMat = new THREE.MeshStandardMaterial({
        color: candleColors[i],
        roughness: 0.25,
        metalness: 0.12,
      });

      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.38, 24),
        cMat
      );

      body.position.set(cx, candleBaseY + 0.19, cz);
      cake.add(body);

      // Gold candle base
      const candleRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.065, 0.012, 8, 24),
        goldMat
      );

      candleRing.rotation.x = Math.PI / 2;
      candleRing.position.set(cx, candleBaseY + 0.035, cz);
      cake.add(candleRing);

      // Wick
      const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.007, 0.007, 0.09, 8),
        mat(0x222222)
      );

      wick.position.set(cx, candleBaseY + 0.38 + 0.045, cz);
      cake.add(wick);

      // Flame group
      const fg = new THREE.Group();

      fg.position.set(cx, candleBaseY + 0.38 + 0.1, cz);
      fg.visible = false;

      const outerFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 16, 16),
        new THREE.MeshStandardMaterial({
          color: 0xffd700,
          emissive: 0xff8800,
          emissiveIntensity: 1.5,
          transparent: true,
          opacity: 0.92,
        })
      );

      outerFlame.scale.set(1, 1.7, 1);
      fg.add(outerFlame);

      const innerFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0xffff88,
          emissiveIntensity: 1,
          transparent: true,
          opacity: 0.85,
        })
      );

      innerFlame.position.y = 0.04;
      fg.add(innerFlame);

      cake.add(fg);
      flameObjs.push(fg);

      const pl = new THREE.PointLight(0xffa040, 0, 2.2);

      pl.position.set(cx, candleBaseY + 0.55, cz);
      cake.add(pl);
      flameLights.push(pl);
    });

    sceneRef.current._lightCandle = (i) => {
      if (!flameObjs[i]) return;

      flameObjs[i].visible = true;
      flameLights[i].intensity = 1.4;
    };

    // GROUND SHADOW
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 64),
      new THREE.MeshBasicMaterial({
        color: 0x9b7fd4,
        transparent: true,
        opacity: 0.12,
      })
    );

    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.01;
    scene.add(shadowDisc);

    // ANIMATION
    let t = 0;
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      t += 0.016;

      // Cake rotation
      cake.rotation.y += 0.007;

      // Gentle floating movement
      cake.position.y = Math.sin(t * 0.9) * 0.07;

      // Candle flame animation
      flameObjs.forEach((fg, i) => {
        if (!fg.visible) return;

        const f = 1 + Math.sin(t * 14 + i * 1.7) * 0.13;

        fg.scale.set(f * 0.85, f, f * 0.85);

        flameLights[i].intensity =
          1.4 + Math.sin(t * 11 + i) * 0.45;
      });

      renderer.render(scene, camera);
    };

    animate();

    // RESPONSIVE RESIZE
    const onResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);

      delete sceneRef.current._lightCandle;

      // Dispose Three.js resources
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      renderer.dispose();

      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  // LIGHT CANDLES ONE BY ONE
  useEffect(() => {
    const timeout = setTimeout(() => {
      let n = 0;

      const interval = setInterval(() => {
        sceneRef.current._lightCandle?.(n);

        n++;
        setCandles(n);

        if (n >= NUM_CANDLES) {
          clearInterval(interval);
        }
      }, 380);

      return () => clearInterval(interval);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  // FADE OUT AFTER ALL CANDLES ARE LIT
  useEffect(() => {
    if (candles < NUM_CANDLES) return;

    const timeout = setTimeout(() => {
      setLeaving(true);

      setTimeout(() => {
        onDone?.();
      }, 900);
    }, 1800);

    return () => clearTimeout(timeout);
  }, [candles, onDone]);

  return (
    <div
      style={{
        ...s.page,
        opacity: leaving ? 0 : 1,
        transition: leaving ? 'opacity 0.9s ease' : 'none',
      }}
    >
      <div style={s.orb1} />
      <div style={s.orb2} />
      <div style={s.orb3} />

      {sparks.map((sp, i) => (
        <span
          key={i}
          style={{
            ...s.spark,
            left: sp.x,
            top: sp.y,
            fontSize: sp.sz,
            animationDelay: sp.d + 's',
          }}
        >
          {sp.e}
        </span>
      ))}

      <div ref={mountRef} style={s.canvas} />

      <div style={s.dots}>
        {candleColors.map((col, i) => {
          const hex = '#' + col.toString(16).padStart(6, '0');

          return (
            <div
              key={i}
              style={{
                ...s.dotProg,
                background: candles > i ? hex : '#e8dffb',
                boxShadow: candles > i ? `0 0 10px ${hex}99` : 'none',
                transform: candles === i + 1 ? 'scale(1.5)' : 'scale(1)',
                transition: 'all 0.35s ease',
              }}
            />
          );
        })}
      </div>

      <style>{`
        @keyframes sparkFloat {
          0%,100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(14deg);
          }
        }
      `}</style>
    </div>
  );
}

const sparks = [
  { x: '7%', y: '14%', sz: 22, d: 0, e: '✦' },
  { x: '85%', y: '11%', sz: 18, d: 0.3, e: '✧' },
  { x: '4%', y: '65%', sz: 20, d: 0.6, e: '❀' },
  { x: '88%', y: '60%', sz: 16, d: 0.9, e: '✦' },
  { x: '18%', y: '82%', sz: 14, d: 0.4, e: '✧' },
  { x: '78%', y: '80%', sz: 18, d: 0.7, e: '❋' },
  { x: '48%', y: '7%', sz: 16, d: 0.2, e: '✦' },
];

const s = {
  page: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--gradient-hero)',
    zIndex: 50,
    overflow: 'hidden',
  },

  orb1: {
    position: 'absolute',
    top: '-10%',
    right: '-5%',
    width: 500,
    height: 500,
    borderRadius: '50%',
    background: 'radial-gradient(circle,rgba(196,175,240,0.5),transparent 65%)',
    pointerEvents: 'none',
  },

  orb2: {
    position: 'absolute',
    bottom: '-10%',
    left: '-8%',
    width: 550,
    height: 550,
    borderRadius: '50%',
    background: 'radial-gradient(circle,rgba(212,160,200,0.4),transparent 65%)',
    pointerEvents: 'none',
  },

  orb3: {
    position: 'absolute',
    top: '35%',
    left: '28%',
    width: 320,
    height: 320,
    borderRadius: '50%',
    background: 'radial-gradient(circle,rgba(155,127,212,0.2),transparent 70%)',
    pointerEvents: 'none',
  },

  spark: {
    position: 'absolute',
    userSelect: 'none',
    pointerEvents: 'none',
    animation: 'sparkFloat 3s ease-in-out infinite',
    color: '#d4af37',
    textShadow: '0 0 12px rgba(212,175,55,0.5)',
  },

  canvas: {
    width: '100%',
    maxWidth: 500,
    height: 420,
    position: 'relative',
    zIndex: 1,
  },

  dots: {
    display: 'flex',
    gap: 10,
    marginTop: 4,
    position: 'relative',
    zIndex: 10,
  },

  dotProg: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    transition: 'all 0.35s ease',
  },
};
