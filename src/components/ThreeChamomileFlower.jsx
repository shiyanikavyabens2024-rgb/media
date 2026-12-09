import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ThreeChamomileFlower({ 
  className = "w-full h-full", 
  interactive = true,
  autoRotateSpeed = 0.006,
  bloomIntensity = 1.0,
  showParticles = true,
  scale = 1.0
}) {
  const mountRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    // 3. Renderer setup
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    // 4. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Golden warm center light
    const goldLight = new THREE.PointLight(0xF9B735, 3.5, 12);
    goldLight.position.set(0, 0.5, 2.5);
    scene.add(goldLight);

    // Brand Blue accent light
    const blueLight = new THREE.DirectionalLight(0x398EAA, 2.4);
    blueLight.position.set(-4, -3, 3);
    scene.add(blueLight);

    // Key soft white top-right light
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    // 5. Flower Group (Root)
    const flowerGroup = new THREE.Group();
    flowerGroup.scale.set(scale, scale, scale);
    scene.add(flowerGroup);

    // BRAND PALETTE MATERIALS
    // Soft Golden Yellow Center
    const centerMaterial = new THREE.MeshStandardMaterial({
      color: 0xF9B735,
      roughness: 0.28,
      metalness: 0.1,
      emissive: 0xF9B735,
      emissiveIntensity: 0.25,
    });

    // Warm Beige Petals
    const petalMaterial = new THREE.MeshStandardMaterial({
      color: 0xE6D2B1,
      roughness: 0.35,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    // Primary Brand Blue Leaves
    const leafMaterial = new THREE.MeshStandardMaterial({
      color: 0x398EAA,
      roughness: 0.3,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });

    // Inner flower container for local animations
    const innerFlower = new THREE.Group();
    flowerGroup.add(innerFlower);

    // A. Center Golden Sun/Dome
    const domeGeom = new THREE.SphereGeometry(0.72, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const centerDome = new THREE.Mesh(domeGeom, centerMaterial);
    centerDome.rotation.x = Math.PI * 0.5;
    centerDome.position.set(0, 0.75, 0.05);
    innerFlower.add(centerDome);

    // Center rim accent disc
    const discGeom = new THREE.CircleGeometry(0.72, 32);
    const centerBackDisc = new THREE.Mesh(discGeom, centerMaterial);
    centerBackDisc.position.set(0, 0.75, 0.04);
    innerFlower.add(centerBackDisc);

    // B. Procedural Petal Geometry (Tapered teardrop petal matching logo)
    const createPetalMesh = () => {
      const shape = new THREE.Shape();
      // Organic petal shape: starts narrow at base, widens gracefully, curves at tip
      shape.moveTo(0, 0);
      shape.bezierCurveTo(0.25, -0.4, 0.55, -1.0, 0.45, -1.6);
      shape.bezierCurveTo(0.35, -2.1, 0, -2.3, 0, -2.3);
      shape.bezierCurveTo(-0.35, -2.1, -0.45, -1.6, -0.45, -1.6);
      shape.bezierCurveTo(-0.55, -1.0, -0.25, -0.4, 0, 0);

      const extrudeSettings = {
        steps: 1,
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 4
      };

      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geometry.center();
      return new THREE.Mesh(geometry, petalMaterial);
    };

    // 5 Petals fanning downwards like the Chamomile logo
    const petalsList = [];
    // Angles matching the 5 petals in the official logo
    const petalAngles = [-42, -21, 0, 21, 42]; // in degrees
    const petalScales = [0.88, 0.96, 1.0, 0.96, 0.88];

    petalAngles.forEach((angleDeg, idx) => {
      const petal = createPetalMesh();
      const rad = (angleDeg * Math.PI) / 180;
      
      const s = petalScales[idx];
      petal.scale.set(s * 0.75, s * 0.78, s * 0.8);

      // Pivot position radiating from golden center
      petal.position.set(Math.sin(rad) * 0.45, 0.6 - Math.cos(rad) * 0.95, -0.05 + idx * 0.01);
      petal.rotation.z = rad;
      // Slight forward cup curve for 3D realism
      petal.rotation.x = 0.12 - Math.abs(angleDeg) * 0.002;
      petal.rotation.y = -rad * 0.25;

      petal.userData = {
        baseRotZ: rad,
        basePosY: 0.6 - Math.cos(rad) * 0.95,
        basePosX: Math.sin(rad) * 0.45,
        index: idx
      };

      innerFlower.add(petal);
      petalsList.push(petal);
    });

    // C. 2 Symmetrical Brand Blue Leaves at base (matching logo)
    const createLeafMesh = (isLeft) => {
      const shape = new THREE.Shape();
      // Gracefully curved leaf silhouette
      shape.moveTo(0, 0);
      shape.bezierCurveTo(0.6, 0.4, 1.3, 0.9, 1.8, 1.8);
      shape.bezierCurveTo(1.4, 1.9, 0.7, 1.6, 0.2, 0.8);
      shape.bezierCurveTo(0.05, 0.4, 0, 0.1, 0, 0);

      const extrudeSettings = {
        steps: 1,
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 4
      };

      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geometry.center();
      const leaf = new THREE.Mesh(geometry, leafMaterial);
      
      if (isLeft) {
        leaf.position.set(-0.95, -1.05, 0.15);
        leaf.rotation.z = 0.35;
        leaf.rotation.y = 0.25;
        leaf.rotation.x = -0.15;
        leaf.scale.set(0.9, 0.9, 0.9);
      } else {
        leaf.position.set(0.95, -1.05, 0.15);
        leaf.rotation.z = -0.35;
        leaf.rotation.y = -0.25;
        leaf.rotation.x = -0.15;
        leaf.scale.set(-0.9, 0.9, 0.9); // mirror
      }
      return leaf;
    };

    const leftLeaf = createLeafMesh(true);
    const rightLeaf = createLeafMesh(false);
    innerFlower.add(leftLeaf);
    innerFlower.add(rightLeaf);

    // D. Outer Subtle Emblem Halo Ring
    const ringGeom = new THREE.RingGeometry(2.3, 2.34, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xE6D2B1,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const haloRing = new THREE.Mesh(ringGeom, ringMat);
    haloRing.position.set(0, -0.1, -0.3);
    innerFlower.add(haloRing);

    // E. Floating Chamomile Pollen & Micro-Petals Particles
    let particleMesh = null;
    let particlePositions = [];
    let particleVelocities = [];

    if (showParticles) {
      const particleCount = 45;
      const pGeom = new THREE.BufferGeometry();
      const posArray = new Float32Array(particleCount * 3);
      const colorArray = new Float32Array(particleCount * 3);

      const colorGold = new THREE.Color(0xF9B735);
      const colorBeige = new THREE.Color(0xE6D2B1);
      const colorBlue = new THREE.Color(0x398EAA);

      for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const radius = 1.4 + Math.random() * 2.5;
        const x = Math.cos(theta) * radius;
        const y = Math.sin(theta) * radius + (Math.random() - 0.5) * 1.5;
        const z = (Math.random() - 0.5) * 3;

        posArray[i * 3] = x;
        posArray[i * 3 + 1] = y;
        posArray[i * 3 + 2] = z;

        particlePositions.push({ x, y, z, originalRadius: radius, angle: theta });
        particleVelocities.push({
          speed: 0.003 + Math.random() * 0.008,
          wobble: 0.5 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2
        });

        // Pick color between Gold, Beige, and Teal
        const rColor = Math.random();
        const c = rColor > 0.6 ? colorGold : (rColor > 0.3 ? colorBeige : colorBlue);
        colorArray[i * 3] = c.r;
        colorArray[i * 3 + 1] = c.g;
        colorArray[i * 3 + 2] = c.b;
      }

      pGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      pGeom.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

      // Circular particle texture
      const canvasP = document.createElement('canvas');
      canvasP.width = 32;
      canvasP.height = 32;
      const ctxP = canvasP.getContext('2d');
      const grad = ctxP.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.4, 'rgba(255,255,255,0.8)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctxP.fillStyle = grad;
      ctxP.fillRect(0, 0, 32, 32);
      const pTexture = new THREE.CanvasTexture(canvasP);

      const pMat = new THREE.PointsMaterial({
        size: 0.16,
        map: pTexture,
        transparent: true,
        opacity: 0.75,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      particleMesh = new THREE.Points(pGeom, pMat);
      scene.add(particleMesh);
    }

    // 6. Interactive Cursor / Mouse tracking
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let isMouseDown = false;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x * 0.75;
      mouse.targetY = y * 0.55;
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    const handleMouseDown = () => {
      isMouseDown = true;
      goldLight.intensity = 5.0;
    };

    const handleMouseUp = () => {
      isMouseDown = false;
      goldLight.intensity = 3.5;
    };

    if (interactive) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
    }

    // 7. Resize handling
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Base gentle floating and natural breathing
      const floatOffset = Math.sin(elapsedTime * 1.6) * 0.08;
      const breatheScale = 1.0 + Math.sin(elapsedTime * 2.2) * 0.02;
      innerFlower.position.y = floatOffset;

      // Flower rotation (auto + mouse response)
      flowerGroup.rotation.y += autoRotateSpeed;
      flowerGroup.rotation.y = THREE.MathUtils.lerp(flowerGroup.rotation.y, mouse.x * 0.6, 0.05);
      flowerGroup.rotation.x = THREE.MathUtils.lerp(flowerGroup.rotation.x, -mouse.y * 0.5 + Math.sin(elapsedTime * 0.8) * 0.05, 0.05);
      flowerGroup.rotation.z = Math.sin(elapsedTime * 1.1) * 0.03;

      // Interactive Petal Bloom response on Hover
      const bloomTarget = isHovered ? 1.08 : 1.0;
      petalsList.forEach((petal, i) => {
        const offset = Math.sin(elapsedTime * 2.0 + i) * 0.02;
        petal.scale.y = THREE.MathUtils.lerp(petal.scale.y, (petalScales[i] * 0.78 * bloomTarget) + offset, 0.08);
      });

      // Subtle Leaf swaying
      leftLeaf.rotation.z = 0.35 + Math.sin(elapsedTime * 1.8) * 0.04;
      rightLeaf.rotation.z = -0.35 - Math.cos(elapsedTime * 1.8) * 0.04;

      // Halo ring rotation
      haloRing.rotation.z += 0.003;

      // Update particle positions
      if (particleMesh) {
        const positions = particleMesh.geometry.attributes.position.array;
        for (let i = 0; i < particlePositions.length; i++) {
          const p = particlePositions[i];
          const v = particleVelocities[i];
          p.angle += v.speed;

          // gentle organic orbital drift
          positions[i * 3] = Math.cos(p.angle) * p.originalRadius;
          positions[i * 3 + 1] = Math.sin(p.angle) * p.originalRadius + Math.sin(elapsedTime * v.wobble + v.phase) * 0.2;
          positions[i * 3 + 2] = p.z + Math.cos(elapsedTime * v.speed * 2) * 0.3;
        }
        particleMesh.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mouseup', handleMouseUp);
      }
      try {
        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
          renderer.dispose();
        }
      } catch (err) {
        // ignore
      }
    };
  }, [interactive, autoRotateSpeed, bloomIntensity, showParticles, scale, isHovered]);

  // Graceful 2D/3D CSS SVG Fallback if WebGL isn't supported
  if (!webglSupported) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float-slow">
          <img 
            src="/chamomile-logo.png" 
            alt="Chamomile Media Logo Flower" 
            className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(57,142,170,0.3)] transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 rounded-full border border-brand-gold/30 animate-spin-slow"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={mountRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        title="Interactive 3D Chamomile Flower — Move cursor to rotate & interact"
      />
      
      {/* Subtle interaction tip badge */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-80 transition-opacity duration-300">
        <span className="text-[11px] font-medium tracking-wider uppercase text-brand-charcoal/60 bg-white/70 backdrop-blur-md px-3 py-1 rounded-full border border-brand-beige/50 shadow-sm">
          Drag & Hover to Interact
        </span>
      </div>
    </div>
  );
}
