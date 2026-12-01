import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw, Sparkles, Layers, ZoomIn, ZoomOut, Check } from 'lucide-react';

type ModelType = 'lion' | 'soap' | 'oil';

export const ThreeHeroShowcase: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeModel, setActiveModel] = useState<ModelType>('soap');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // References for scene state
  const sceneRef = useRef<THREE.Scene | null>(null);
  const modelsGroupRef = useRef<THREE.Group | null>(null);
  const lionGroupRef = useRef<THREE.Group | null>(null);
  const soapGroupRef = useRef<THREE.Group | null>(null);
  const oilGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef(true);
  const activeModelRef = useRef<ModelType>('soap');

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    activeModelRef.current = activeModel;
    if (lionGroupRef.current) lionGroupRef.current.visible = activeModel === 'lion';
    if (soapGroupRef.current) soapGroupRef.current.visible = activeModel === 'soap';
    if (oilGroupRef.current) oilGroupRef.current.visible = activeModel === 'oil';
  }, [activeModel]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 5.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Studio Environment Lighting via RoomEnvironment (Mandatory PBR reflection)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 3-Point Studio Lights for Radiant Light Studio
    const keyLight = new THREE.DirectionalLight(0xfff8f0, 2.8); // Warm radiant key light
    keyLight.position.set(4, 5, 4);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd41450, 1.4); // Crimson pink fill
    fillLight.position.set(-4, 1, 2);
    scene.add(fillLight);

    const goldRim = new THREE.DirectionalLight(0xffd36a, 2.2); // Champagne gold rim
    goldRim.position.set(0, 4, -3);
    scene.add(goldRim);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xfff6ea, 1.0);
    scene.add(hemiLight);

    // Master container for models
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);
    modelsGroupRef.current = masterGroup;

    // Contact shadow plane directly beneath objects
    const shadowGeo = new THREE.PlaneGeometry(3.5, 3.5);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(80, 20, 30, 0.28)');
      grad.addColorStop(0.5, 'rgba(120, 50, 60, 0.12)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.5;
    scene.add(shadowMesh);

    // ==========================================
    // 1. MODEL: ROYAL GOLDEN LION MEDALLION
    // ==========================================
    const lionGroup = new THREE.Group();
    lionGroupRef.current = lionGroup;
    masterGroup.add(lionGroup);

    // Gold material
    const royalGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd99a24,
      metalness: 0.95,
      roughness: 0.16,
    });

    const champagneGoldMat = new THREE.MeshStandardMaterial({
      color: 0xffd36a,
      metalness: 0.96,
      roughness: 0.1,
    });

    const crimsonEnamelMat = new THREE.MeshPhysicalMaterial({
      color: 0xd41450, // Crimson Pink
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    // Medallion coin core
    const coinCoreGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.18, 64);
    const coinCore = new THREE.Mesh(coinCoreGeo, royalGoldMat);
    coinCore.rotation.x = Math.PI / 2;
    lionGroup.add(coinCore);

    // Beveled outer rim
    const outerRimGeo = new THREE.TorusGeometry(1.45, 0.08, 24, 64);
    const outerRim = new THREE.Mesh(outerRimGeo, champagneGoldMat);
    lionGroup.add(outerRim);

    // Crimson enamel decorative inner band
    const enamelBandGeo = new THREE.RingGeometry(1.15, 1.38, 64);
    const enamelBandFront = new THREE.Mesh(enamelBandGeo, crimsonEnamelMat);
    enamelBandFront.position.z = 0.095;
    lionGroup.add(enamelBandFront);

    const enamelBandBack = new THREE.Mesh(enamelBandGeo, crimsonEnamelMat);
    enamelBandBack.position.z = -0.095;
    enamelBandBack.rotation.y = Math.PI;
    lionGroup.add(enamelBandBack);

    // Front Face Canvas Texture with the Golden Lion Emblem & AKMM CLASSIC
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      '/assets/aistudio/WhatsApp_Image_2026-11-01_at_12.15.54_PM__1__1e372144.jpeg',
      (logoTex) => {
        logoTex.colorSpace = THREE.SRGBColorSpace;
        logoTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const faceGeo = new THREE.CircleGeometry(1.14, 64);
        const faceMat = new THREE.MeshStandardMaterial({
          map: logoTex,
          metalness: 0.6,
          roughness: 0.25,
        });

        const frontFace = new THREE.Mesh(faceGeo, faceMat);
        frontFace.position.z = 0.096;
        lionGroup.add(frontFace);

        const backFace = new THREE.Mesh(faceGeo, faceMat);
        backFace.position.z = -0.096;
        backFace.rotation.y = Math.PI;
        lionGroup.add(backFace);
      }
    );

    // Decorative beaded studs around the gold rim (Instanced)
    const studCount = 36;
    const studGeo = new THREE.SphereGeometry(0.035, 16, 16);
    const studInst = new THREE.InstancedMesh(studGeo, champagneGoldMat, studCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < studCount; i++) {
      const angle = (i / studCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 1.45, Math.sin(angle) * 1.45, 0.07);
      dummy.updateMatrix();
      studInst.setMatrixAt(i, dummy.matrix);
    }
    studInst.instanceMatrix.needsUpdate = true;
    lionGroup.add(studInst);

    // ==========================================
    // 2. MODEL: OFFICIAL AKMM CLASSIC SOAP BOX (150g)
    // ==========================================
    const soapGroup = new THREE.Group();
    soapGroup.visible = activeModelRef.current === 'soap';
    soapGroupRef.current = soapGroup;
    masterGroup.add(soapGroup);

    // Box dimensions: 2.35 x 1.45 x 0.9 (proportional to 150g flagship box)
    const boxGeo = new THREE.BoxGeometry(2.35, 1.45, 0.9, 8, 8, 8);

    // Canvas texture generator for Front face
    const fCanvas = document.createElement('canvas');
    fCanvas.width = 1024;
    fCanvas.height = 640;
    const fCtx = fCanvas.getContext('2d');
    if (fCtx) {
      // Crimson Pink gradient
      const grad = fCtx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#98082B');
      grad.addColorStop(0.35, '#C70E44');
      grad.addColorStop(0.7, '#D41450');
      grad.addColorStop(0.85, '#B30D3E');
      fCtx.fillStyle = grad;
      fCtx.fillRect(0, 0, 1024, 640);

      // Gold wave at bottom
      fCtx.save();
      fCtx.beginPath();
      fCtx.moveTo(0, 430);
      fCtx.bezierCurveTo(280, 520, 600, 390, 1024, 460);
      fCtx.lineTo(1024, 640);
      fCtx.lineTo(0, 640);
      fCtx.closePath();
      const waveGrad = fCtx.createLinearGradient(0, 420, 1024, 640);
      waveGrad.addColorStop(0, '#D99A24');
      waveGrad.addColorStop(0.35, '#FFD36A');
      waveGrad.addColorStop(0.7, '#D99A24');
      waveGrad.addColorStop(1, '#B37A15');
      fCtx.fillStyle = waveGrad;
      fCtx.fill();
      fCtx.lineWidth = 5;
      fCtx.strokeStyle = '#FFE89E';
      fCtx.stroke();
      fCtx.restore();

      // Lion emblem (left)
      const cx = 250;
      const cy = 290;
      fCtx.save();
      for (let i = 0; i < 44; i++) {
        const angle = (i / 44) * Math.PI * 2;
        const r1 = 110 + (i % 2 === 0 ? 28 : 14);
        fCtx.beginPath();
        fCtx.moveTo(cx + Math.cos(angle - 0.05) * 65, cy + Math.sin(angle - 0.05) * 65);
        fCtx.quadraticCurveTo(
          cx + Math.cos(angle) * r1,
          cy + Math.sin(angle) * r1,
          cx + Math.cos(angle + 0.05) * 65,
          cy + Math.sin(angle + 0.05) * 65
        );
        fCtx.fillStyle = '#FFD36A';
        fCtx.fill();
      }
      fCtx.beginPath();
      fCtx.arc(cx, cy, 70, 0, Math.PI * 2);
      fCtx.fillStyle = '#D99A24';
      fCtx.fill();
      fCtx.lineWidth = 4;
      fCtx.strokeStyle = '#FFEAA7';
      fCtx.stroke();

      // Lion Roar
      fCtx.fillStyle = '#3B0811';
      fCtx.beginPath();
      fCtx.ellipse(cx, cy + 22, 24, 18, 0, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.fillStyle = '#FFEAA7';
      fCtx.font = 'bold 22px serif';
      fCtx.textAlign = 'center';
      fCtx.fillText('AKMM', cx, cy - 90);
      fCtx.font = 'italic bold 24px serif';
      fCtx.fillText('Classic', cx, cy + 86);
      fCtx.restore();

      // Typography (Right)
      fCtx.textAlign = 'left';
      fCtx.fillStyle = '#FFE599';
      fCtx.font = '900 90px "Cinzel", serif';
      fCtx.fillText('AKMM', 530, 205);
      fCtx.font = 'italic 700 64px "Playfair Display", serif';
      fCtx.fillText('Classic', 580, 275);

      fCtx.strokeStyle = '#FFE89E';
      fCtx.lineWidth = 2.5;
      fCtx.beginPath();
      fCtx.moveTo(530, 312);
      fCtx.lineTo(950, 312);
      fCtx.stroke();

      fCtx.fillStyle = '#FFF7DC';
      fCtx.font = 'bold 26px sans-serif';
      fCtx.fillText('—  BATH SOAP  —', 590, 350);
      fCtx.font = '500 22px sans-serif';
      fCtx.fillText('Pure Care • Freshness • Luxury', 570, 390);

      // Weight
      fCtx.fillStyle = '#1C1917';
      fCtx.font = 'bold 36px sans-serif';
      fCtx.fillText('150 g', 70, 580);
    }
    const frontTex = new THREE.CanvasTexture(fCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;

    // Back Texture
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 1024;
    bCanvas.height = 640;
    const bCtx = bCanvas.getContext('2d');
    if (bCtx) {
      bCtx.fillStyle = '#C70E44';
      bCtx.fillRect(0, 0, 1024, 640);

      // Gold wave
      bCtx.beginPath();
      bCtx.moveTo(0, 480);
      bCtx.lineTo(1024, 440);
      bCtx.lineTo(1024, 640);
      bCtx.lineTo(0, 640);
      bCtx.closePath();
      bCtx.fillStyle = '#D99A24';
      bCtx.fill();

      bCtx.textAlign = 'center';
      bCtx.fillStyle = '#FFEAA7';
      bCtx.font = 'italic bold 36px serif';
      bCtx.fillText('Pure Care... Freshness... Luxury...', 512, 110);
      bCtx.fillStyle = '#FFF8E7';
      bCtx.font = 'bold 24px sans-serif';
      bCtx.fillText('AKMM Classic Bath Soap cleanses gently,', 512, 180);
      bCtx.fillText('keeps your skin fresh and healthy.', 512, 220);

      // Badges
      const badges = ['Skin Friendly', 'Moisturising', 'Long Lasting Freshness'];
      badges.forEach((bg, idx) => {
        const bx = 310 + idx * 200;
        bCtx.beginPath();
        bCtx.arc(bx, 330, 32, 0, Math.PI * 2);
        bCtx.strokeStyle = '#FFD36A';
        bCtx.lineWidth = 3;
        bCtx.stroke();
        bCtx.font = 'bold 16px sans-serif';
        bCtx.fillStyle = '#FFECA8';
        bCtx.fillText(bg, bx, 395);
      });
      bCtx.textAlign = 'left';
      bCtx.fillStyle = '#1C1917';
      bCtx.font = 'bold 32px sans-serif';
      bCtx.fillText('150 g', 60, 580);
    }
    const backTex = new THREE.CanvasTexture(bCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;

    // Side & Top Textures
    const sideCanvas = document.createElement('canvas');
    sideCanvas.width = 512;
    sideCanvas.height = 640;
    const sideCtx = sideCanvas.getContext('2d');
    if (sideCtx) {
      sideCtx.fillStyle = '#C70E44';
      sideCtx.fillRect(0, 0, 512, 640);
      sideCtx.save();
      sideCtx.translate(256, 260);
      sideCtx.rotate(-Math.PI / 2);
      sideCtx.textAlign = 'center';
      sideCtx.fillStyle = '#FFEAA7';
      sideCtx.font = '900 46px "Cinzel", serif';
      sideCtx.fillText('AKMM CLASSIC', 0, 0);
      sideCtx.restore();
    }
    const sideTex = new THREE.CanvasTexture(sideCanvas);
    sideTex.colorSpace = THREE.SRGBColorSpace;

    const tCanvas = document.createElement('canvas');
    tCanvas.width = 1024;
    tCanvas.height = 512;
    const tCtx = tCanvas.getContext('2d');
    if (tCtx) {
      tCtx.fillStyle = '#C70E44';
      tCtx.fillRect(0, 0, 1024, 512);
      tCtx.lineWidth = 8;
      tCtx.strokeStyle = '#D99A24';
      tCtx.strokeRect(20, 20, 984, 472);
      tCtx.textAlign = 'center';
      tCtx.fillStyle = '#FFECA8';
      tCtx.font = '900 68px "Cinzel", serif';
      tCtx.fillText('AKMM CLASSIC', 512, 280);
    }
    const topTex = new THREE.CanvasTexture(tCanvas);
    topTex.colorSpace = THREE.SRGBColorSpace;

    const btmCanvas = document.createElement('canvas');
    btmCanvas.width = 1024;
    btmCanvas.height = 512;
    const btmCtx = btmCanvas.getContext('2d');
    if (btmCtx) {
      btmCtx.fillStyle = '#FFFBF2';
      btmCtx.fillRect(0, 0, 1024, 512);
      btmCtx.fillStyle = '#1C1917';
      btmCtx.font = 'bold 24px sans-serif';
      btmCtx.fillText('Net Wt. : 150 g  ·  M.R.P. ₹ 150.00', 80, 130);
      btmCtx.font = 'normal 20px sans-serif';
      btmCtx.fillText('AKMM Classic, Vallam Main Rd, Tenkasi', 80, 200);
      btmCtx.fillText('Batch No: AKMM-TK26  ·  Exp: 24 Mo', 80, 260);
    }
    const bottomTex = new THREE.CanvasTexture(btmCanvas);
    bottomTex.colorSpace = THREE.SRGBColorSpace;

    const boxMats = [
      new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.25, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.25, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.25, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ map: bottomTex, roughness: 0.45, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.25, metalness: 0.2 }),
      new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.25, metalness: 0.2 }),
    ];
    const soapBoxMesh = new THREE.Mesh(boxGeo, boxMats);
    soapGroup.add(soapBoxMesh);

    // ==========================================
    // 3. MODEL: AMBER ESSENTIAL OIL DROPPER BOTTLE
    // ==========================================
    const oilGroup = new THREE.Group();
    oilGroup.visible = false;
    oilGroupRef.current = oilGroup;
    masterGroup.add(oilGroup);

    // Bottle Glass Body (amber)
    const bottleBodyGeo = new THREE.CylinderGeometry(0.7, 0.7, 1.8, 32);
    const amberGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      roughness: 0.1,
      metalness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.75 : 0.92,
      ior: 1.5,
    });
    const bottleBody = new THREE.Mesh(bottleBodyGeo, amberGlassMat);
    bottleBody.position.y = -0.3;
    oilGroup.add(bottleBody);

    // Bottle shoulder & neck
    const shoulderGeo = new THREE.ConeGeometry(0.7, 0.4, 32, 1, true);
    const shoulderMesh = new THREE.Mesh(shoulderGeo, amberGlassMat);
    shoulderMesh.position.y = 0.75;
    oilGroup.add(shoulderMesh);

    const neckGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.35, 32);
    const neckMesh = new THREE.Mesh(neckGeo, amberGlassMat);
    neckMesh.position.y = 1.05;
    oilGroup.add(neckMesh);

    // Metallic Gold Dropper Collar Cap
    const capGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.45, 32);
    const capMesh = new THREE.Mesh(capGeo, champagneGoldMat);
    capMesh.position.y = 1.35;
    oilGroup.add(capMesh);

    // White Rubber Squeeze Bulb
    const bulbGeo = new THREE.SphereGeometry(0.28, 24, 24);
    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfafaf9,
      roughness: 0.8,
    });
    const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
    bulbMesh.position.y = 1.7;
    bulbMesh.scale.set(0.9, 1.25, 0.9);
    oilGroup.add(bulbMesh);

    // Minimalist Bottle Label
    const labelGeo = new THREE.CylinderGeometry(0.705, 0.705, 1.1, 32, 1, true, 0, Math.PI * 1.5);
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 512;
    labelCanvas.height = 256;
    const lCtx = labelCanvas.getContext('2d');
    if (lCtx) {
      lCtx.fillStyle = '#FFFBF5';
      lCtx.fillRect(0, 0, 512, 256);
      lCtx.strokeStyle = '#D99A24';
      lCtx.lineWidth = 6;
      lCtx.strokeRect(16, 16, 480, 224);

      lCtx.fillStyle = '#D41450';
      lCtx.font = 'bold 36px serif';
      lCtx.textAlign = 'center';
      lCtx.fillText('AKMM CLASSIC', 256, 80);

      lCtx.fillStyle = '#1C1917';
      lCtx.font = 'bold 26px sans-serif';
      lCtx.fillText('NILGIRI EUCALYPTUS', 256, 130);

      lCtx.fillStyle = '#78716C';
      lCtx.font = '18px sans-serif';
      lCtx.fillText('100% Pure Steam Distilled · 30ml', 256, 175);
    }
    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    const labelMat = new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.6,
      side: THREE.DoubleSide,
    });
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.3;
    labelMesh.rotation.y = Math.PI * 0.25;
    oilGroup.add(labelMesh);

    // ==========================================
    // INTERACTION & ANIMATION LOOP
    // ==========================================
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let rotVelX = 0;
    let rotVelY = 0;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevMouseX = clientX;
      prevMouseY = clientY;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !masterGroup) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - prevMouseX;
      const deltaY = clientY - prevMouseY;

      rotVelY = deltaX * 0.008;
      rotVelX = deltaY * 0.008;

      masterGroup.rotation.y += rotVelY;
      masterGroup.rotation.x += rotVelX;

      prevMouseX = clientX;
      prevMouseY = clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onPointerDown);
    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchend', onPointerUp);

    // Resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        const newHeight = entry.contentRect.height;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation frame
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Gentle floating bob
      masterGroup.position.y = Math.sin(elapsed * 1.5) * 0.08;

      // Inertial damping on manual drag
      if (!isDragging) {
        masterGroup.rotation.y += rotVelY;
        masterGroup.rotation.x += rotVelX;
        rotVelY *= 0.94;
        rotVelX *= 0.94;

        // Auto spin when enabled
        if (autoRotateRef.current) {
          masterGroup.rotation.y += delta * 0.6;
        }
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      domElement.removeEventListener('mousedown', onPointerDown);
      domElement.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchend', onPointerUp);

      // Clean disposal
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, []);

  const handleZoom = (direction: 'in' | 'out') => {
    if (!cameraRef.current) return;
    const cam = cameraRef.current;
    if (direction === 'in') {
      cam.position.z = Math.max(3.2, cam.position.z - 0.5);
    } else {
      cam.position.z = Math.min(7.5, cam.position.z + 0.5);
    }
  };

  return (
    <div 
      className="relative w-full aspect-square max-w-[460px] mx-auto rounded-3xl overflow-hidden border-2 border-[#D99A24]/40 bg-gradient-to-b from-white via-[#FFF8FA] to-[#FFFBF0] shadow-[0_20px_50px_rgba(212,20,80,0.12)] flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Header Floating Badge */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#FFD36A]" />
          <span>Interactive 3D Studio</span>
        </div>
        <div className="text-[10px] text-stone-700 bg-white/90 px-2.5 py-1 rounded-full border border-[#D99A24]/30 shadow-xs font-mono font-medium">
          Drag to Rotate 360°
        </div>
      </div>

      {/* 3D WebGL Canvas Mount (100% Unobstructed Center) */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Unified Bottom Control Dock (Light Theme Ergonomic Dock) */}
      <div className="absolute bottom-3 left-3 right-3 z-20 p-2 bg-white/95 border border-[#D99A24]/35 rounded-2xl backdrop-blur-md shadow-xl flex items-center justify-between gap-2">
        
        {/* Model Switcher Tabs */}
        <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveModel('lion')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeModel === 'lion'
                ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            Golden Crest
          </button>
          <button
            onClick={() => setActiveModel('soap')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeModel === 'soap'
                ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            AKMM Soap Box
          </button>
          <button
            onClick={() => setActiveModel('oil')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeModel === 'oil'
                ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm'
                : 'text-stone-700 hover:text-stone-950'
            }`}
          >
            Aroma Dropper
          </button>
        </div>

        {/* Orbit & Zoom Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              autoRotate
                ? 'bg-[#D99A24] text-stone-950 border-[#FFD36A] font-bold'
                : 'bg-stone-100 text-stone-700 border-stone-200 hover:text-stone-950'
            }`}
            title={autoRotate ? 'Pause 3D rotation' : 'Start 3D auto rotation'}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => handleZoom('in')}
            className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-950 rounded-lg border border-stone-200 transition-colors cursor-pointer"
            title="Zoom in 3D"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => handleZoom('out')}
            className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-950 rounded-lg border border-stone-200 transition-colors cursor-pointer"
            title="Zoom out 3D"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};
