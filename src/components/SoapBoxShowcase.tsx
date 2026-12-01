import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Sparkles, RotateCw, ZoomIn, ZoomOut, ShoppingBag, 
  Check, CheckCircle2, ShieldCheck, Droplets, Heart, 
  MessageCircle, Layers, Box, Eye, Maximize2
} from 'lucide-react';
import { Product } from '../types';

interface SoapBoxShowcaseProps {
  onAddToCart: (product: Product, quantity: number, variantId?: string) => void;
  onOpenQuickView: (product: Product) => void;
  flagshipProduct: Product;
}

type BoxFace = 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom' | 'all';

export const SoapBoxShowcase: React.FC<SoapBoxShowcaseProps> = ({
  onAddToCart,
  onOpenQuickView,
  flagshipProduct
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedVariant, setSelectedVariant] = useState<'150g' | '75g'>('150g');
  const [boxState, setBoxState] = useState<'closed' | 'open'>('closed');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activeFace, setActiveFace] = useState<BoxFace>('front');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  // Three.js object references
  const boxMeshRef = useRef<THREE.Mesh | null>(null);
  const soapBarMeshRef = useRef<THREE.Mesh | null>(null);
  const masterGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  autoRotateRef.current = autoRotate;

  // Selected variant details
  const price = selectedVariant === '150g' ? 150 : 85;
  const originalPrice = selectedVariant === '150g' ? 180 : 100;
  const savings = originalPrice - price;

  // Helper to generate the 6 photorealistic textures for AKMM Classic Bath Soap Box
  const createBoxMaterials = (variant: '150g' | '75g') => {
    const is150g = variant === '150g';
    const wtText = is150g ? '150 g' : '75 g';

    // 1. FRONT FACE (Crimson pink to gold wave + Lion Crest + AKMM Classic text)
    const fCanvas = document.createElement('canvas');
    fCanvas.width = 1024;
    fCanvas.height = 640;
    const fCtx = fCanvas.getContext('2d');
    if (fCtx) {
      // Crimson Pink Gradient background
      const grad = fCtx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#98082B');
      grad.addColorStop(0.35, '#C70E44');
      grad.addColorStop(0.7, '#D41450');
      grad.addColorStop(0.85, '#B30D3E');
      fCtx.fillStyle = grad;
      fCtx.fillRect(0, 0, 1024, 640);

      // Gold wave ribbon at bottom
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

      // Second fine gold wave accent line
      fCtx.lineWidth = 5;
      fCtx.strokeStyle = '#FFE89E';
      fCtx.stroke();
      fCtx.restore();

      // LEFT: Golden Lion Insignia (Drawn high-fidelity)
      const cx = 250;
      const cy = 290;
      fCtx.save();
      // Outer radiant lion mane rays
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2;
        const r1 = 110 + (i % 2 === 0 ? 30 : 15);
        const r2 = 70;
        fCtx.beginPath();
        fCtx.moveTo(cx + Math.cos(angle - 0.05) * r2, cy + Math.sin(angle - 0.05) * r2);
        fCtx.quadraticCurveTo(
          cx + Math.cos(angle) * (r1 + 10),
          cy + Math.sin(angle) * (r1 + 10),
          cx + Math.cos(angle + 0.05) * r2,
          cy + Math.sin(angle + 0.05) * r2
        );
        const rayGrad = fCtx.createLinearGradient(cx, cy - 120, cx, cy + 120);
        rayGrad.addColorStop(0, '#FFE8A3');
        rayGrad.addColorStop(0.5, '#D99A24');
        rayGrad.addColorStop(1, '#945E0B');
        fCtx.fillStyle = rayGrad;
        fCtx.fill();
      }

      // Lion Face Shield
      fCtx.beginPath();
      fCtx.arc(cx, cy, 76, 0, Math.PI * 2);
      const shieldGrad = fCtx.createRadialGradient(cx, cy, 10, cx, cy, 76);
      shieldGrad.addColorStop(0, '#FFF2C6');
      shieldGrad.addColorStop(0.7, '#D99A24');
      shieldGrad.addColorStop(1, '#8C5605');
      fCtx.fillStyle = shieldGrad;
      fCtx.fill();
      fCtx.lineWidth = 5;
      fCtx.strokeStyle = '#FFEAA7';
      fCtx.stroke();

      // Lion Roaring Features
      fCtx.fillStyle = '#4A0C16';
      // Eyes
      fCtx.beginPath();
      fCtx.ellipse(cx - 26, cy - 18, 12, 6, -0.2, 0, Math.PI * 2);
      fCtx.ellipse(cx + 26, cy - 18, 12, 6, 0.2, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.fillStyle = '#FFEAA7';
      fCtx.beginPath();
      fCtx.arc(cx - 26, cy - 18, 3.5, 0, Math.PI * 2);
      fCtx.arc(cx + 26, cy - 18, 3.5, 0, Math.PI * 2);
      fCtx.fill();

      // Snout & Roaring Mouth
      fCtx.fillStyle = '#30050C';
      fCtx.beginPath();
      fCtx.ellipse(cx, cy + 24, 28, 22, 0, 0, Math.PI * 2);
      fCtx.fill();
      // Golden Tongue
      fCtx.fillStyle = '#E59D2C';
      fCtx.beginPath();
      fCtx.arc(cx, cy + 32, 14, 0, Math.PI);
      fCtx.fill();
      // Teeth
      fCtx.fillStyle = '#FFFDF0';
      fCtx.beginPath();
      fCtx.moveTo(cx - 16, cy + 10);
      fCtx.lineTo(cx - 12, cy + 20);
      fCtx.lineTo(cx - 8, cy + 10);
      fCtx.moveTo(cx + 8, cy + 10);
      fCtx.lineTo(cx + 12, cy + 20);
      fCtx.lineTo(cx + 16, cy + 10);
      fCtx.fill();

      // Arched "AKMM" above head
      fCtx.fillStyle = '#FFECA8';
      fCtx.font = 'bold 24px serif';
      fCtx.textAlign = 'center';
      fCtx.fillText('A  K  M  M', cx, cy - 100);

      // "Classic" scroll below chin
      fCtx.font = 'italic bold 28px serif';
      fCtx.fillStyle = '#FFECA8';
      fCtx.fillText('Classic', cx, cy + 96);
      fCtx.restore();

      // RIGHT: "AKMM Classic" Big Typography
      fCtx.save();
      fCtx.textAlign = 'left';

      // AKMM (Large Serif)
      const textGrad = fCtx.createLinearGradient(540, 130, 540, 230);
      textGrad.addColorStop(0, '#FFF5D6');
      textGrad.addColorStop(0.4, '#FFE599');
      textGrad.addColorStop(0.7, '#D99A24');
      textGrad.addColorStop(1, '#9C6208');
      fCtx.fillStyle = textGrad;
      fCtx.font = '900 96px "Cinzel", "Times New Roman", serif';
      fCtx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      fCtx.shadowBlur = 10;
      fCtx.shadowOffsetY = 4;
      fCtx.fillText('AKMM', 540, 210);

      // Classic (Italic Script)
      fCtx.font = 'italic 700 68px "Playfair Display", "Georgia", serif';
      fCtx.fillStyle = '#FFEBA6';
      fCtx.shadowBlur = 6;
      fCtx.fillText('Classic', 590, 280);

      // Subtitle separator line
      fCtx.shadowBlur = 0;
      fCtx.strokeStyle = '#FFE89E';
      fCtx.lineWidth = 2.5;
      fCtx.beginPath();
      fCtx.moveTo(540, 318);
      fCtx.lineTo(950, 318);
      fCtx.stroke();

      // BATH SOAP
      fCtx.fillStyle = '#FFF7DC';
      fCtx.font = 'bold 28px sans-serif';
      fCtx.letterSpacing = '4px';
      fCtx.fillText('—  BATH SOAP  —', 600, 355);

      // Pure Care • Freshness • Luxury
      fCtx.font = '500 22px sans-serif';
      fCtx.fillStyle = '#FFE699';
      fCtx.fillText('Pure Care • Freshness • Luxury', 590, 395);

      // Weight badge at bottom left
      fCtx.fillStyle = '#1C1917';
      fCtx.font = 'bold 36px sans-serif';
      fCtx.fillText(wtText, 70, 580);
      fCtx.restore();
    }
    const frontTex = new THREE.CanvasTexture(fCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;

    // 2. BACK FACE (Tagline, description & 3 Circular Benefit Badges)
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 1024;
    bCanvas.height = 640;
    const bCtx = bCanvas.getContext('2d');
    if (bCtx) {
      // Crimson Pink background
      const grad = bCtx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#98082B');
      grad.addColorStop(0.35, '#C70E44');
      grad.addColorStop(0.7, '#D41450');
      grad.addColorStop(0.85, '#B30D3E');
      bCtx.fillStyle = grad;
      bCtx.fillRect(0, 0, 1024, 640);

      // Gold wave at bottom
      bCtx.save();
      bCtx.beginPath();
      bCtx.moveTo(0, 480);
      bCtx.bezierCurveTo(340, 560, 680, 440, 1024, 500);
      bCtx.lineTo(1024, 640);
      bCtx.lineTo(0, 640);
      bCtx.closePath();
      const waveGrad = bCtx.createLinearGradient(0, 480, 1024, 640);
      waveGrad.addColorStop(0, '#D99A24');
      waveGrad.addColorStop(0.5, '#FFD36A');
      waveGrad.addColorStop(1, '#9C6208');
      bCtx.fillStyle = waveGrad;
      bCtx.fill();
      bCtx.restore();

      // Top Tagline in script
      bCtx.textAlign = 'center';
      bCtx.fillStyle = '#FFEAA7';
      bCtx.font = 'italic bold 38px "Playfair Display", serif';
      bCtx.fillText('Pure Care... Freshness... Luxury...', 512, 105);

      // Body Description
      bCtx.fillStyle = '#FFF8E7';
      bCtx.font = 'bold 24px sans-serif';
      bCtx.fillText('AKMM Classic Bath Soap', 512, 175);
      bCtx.font = 'normal 21px sans-serif';
      bCtx.fillText('cleanses gently, keeps your skin', 512, 215);
      bCtx.fillText('fresh and healthy.', 512, 250);

      // 3 Circular Golden Benefit Badges
      const badges = [
        { label: 'Skin Friendly', icon: 'leaf', x: 330 },
        { label: 'Moisturising', icon: 'drop', x: 512 },
        { label: 'Long Lasting Freshness', icon: 'star', x: 694 }
      ];

      badges.forEach((b) => {
        // Circle border
        bCtx.beginPath();
        bCtx.arc(b.x, 345, 34, 0, Math.PI * 2);
        bCtx.fillStyle = 'rgba(217, 154, 36, 0.25)';
        bCtx.fill();
        bCtx.lineWidth = 3;
        bCtx.strokeStyle = '#FFD36A';
        bCtx.stroke();

        // Icon inside
        bCtx.fillStyle = '#FFEAA7';
        if (b.icon === 'leaf') {
          bCtx.beginPath();
          bCtx.ellipse(b.x, 345, 16, 9, -0.6, 0, Math.PI * 2);
          bCtx.fill();
        } else if (b.icon === 'drop') {
          bCtx.beginPath();
          bCtx.arc(b.x, 350, 12, 0, Math.PI);
          bCtx.lineTo(b.x, 332);
          bCtx.closePath();
          bCtx.fill();
        } else {
          // 4-point sparkle star
          bCtx.beginPath();
          bCtx.moveTo(b.x, 328);
          bCtx.quadraticCurveTo(b.x, 345, b.x + 16, 345);
          bCtx.quadraticCurveTo(b.x, 345, b.x, 362);
          bCtx.quadraticCurveTo(b.x, 345, b.x - 16, 345);
          bCtx.quadraticCurveTo(b.x, 345, b.x, 328);
          bCtx.fill();
        }

        // Label below circle
        bCtx.font = 'bold 15px sans-serif';
        bCtx.fillStyle = '#FFECA8';
        if (b.label === 'Long Lasting Freshness') {
          bCtx.fillText('Long Lasting', b.x, 405);
          bCtx.fillText('Freshness', b.x, 424);
        } else {
          bCtx.fillText(b.label, b.x, 412);
        }
      });

      // Weight label at bottom left
      bCtx.textAlign = 'left';
      bCtx.fillStyle = '#1C1917';
      bCtx.font = 'bold 32px sans-serif';
      bCtx.fillText(wtText, 60, 580);
    }
    const backTex = new THREE.CanvasTexture(bCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;

    // 3 & 4. SIDE FACES (Left & Right with vertical AKMM Classic)
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 512;
    sCanvas.height = 640;
    const sCtx = sCanvas.getContext('2d');
    if (sCtx) {
      sCtx.fillStyle = '#C70E44';
      sCtx.fillRect(0, 0, 512, 640);

      // Gold bottom wave
      sCtx.beginPath();
      sCtx.moveTo(0, 500);
      sCtx.lineTo(512, 450);
      sCtx.lineTo(512, 640);
      sCtx.lineTo(0, 640);
      sCtx.closePath();
      sCtx.fillStyle = '#D99A24';
      sCtx.fill();

      // Vertical "AKMM Classic"
      sCtx.save();
      sCtx.translate(256, 260);
      sCtx.rotate(-Math.PI / 2);
      sCtx.textAlign = 'center';
      sCtx.fillStyle = '#FFEAA7';
      sCtx.font = '900 48px "Cinzel", serif';
      sCtx.fillText('AKMM CLASSIC', 0, -10);
      sCtx.font = 'italic bold 28px serif';
      sCtx.fillStyle = '#FFD36A';
      sCtx.fillText('Pure Care · Freshness · Luxury', 0, 32);
      sCtx.restore();
    }
    const sideTex = new THREE.CanvasTexture(sCanvas);
    sideTex.colorSpace = THREE.SRGBColorSpace;

    // 5. TOP FACE (Arched AKMM Classic on Crimson)
    const tCanvas = document.createElement('canvas');
    tCanvas.width = 1024;
    tCanvas.height = 512;
    const tCtx = tCanvas.getContext('2d');
    if (tCtx) {
      tCtx.fillStyle = '#C70E44';
      tCtx.fillRect(0, 0, 1024, 512);

      // Gold border pinstripe
      tCtx.lineWidth = 8;
      tCtx.strokeStyle = '#D99A24';
      tCtx.strokeRect(24, 24, 976, 464);

      tCtx.textAlign = 'center';
      tCtx.fillStyle = '#FFECA8';
      tCtx.font = '900 76px "Cinzel", serif';
      tCtx.fillText('AKMM', 512, 230);
      tCtx.font = 'italic bold 52px serif';
      tCtx.fillStyle = '#FFD36A';
      tCtx.fillText('Classic', 512, 310);
    }
    const topTex = new THREE.CanvasTexture(tCanvas);
    topTex.colorSpace = THREE.SRGBColorSpace;

    // 6. BOTTOM FACE (Ivory/Champagne with batch details & barcode)
    const btmCanvas = document.createElement('canvas');
    btmCanvas.width = 1024;
    btmCanvas.height = 512;
    const btmCtx = btmCanvas.getContext('2d');
    if (btmCtx) {
      btmCtx.fillStyle = '#FFFBF2';
      btmCtx.fillRect(0, 0, 1024, 512);

      // Gold border
      btmCtx.lineWidth = 4;
      btmCtx.strokeStyle = '#D99A24';
      btmCtx.strokeRect(20, 20, 984, 472);

      btmCtx.fillStyle = '#1C1917';
      btmCtx.font = 'bold 24px sans-serif';
      btmCtx.textAlign = 'left';
      btmCtx.fillText(`Net Wt. : ${wtText}`, 80, 110);
      btmCtx.fillText(`M.R.P. ₹ : ${is150g ? '150.00' : '85.00'} (Incl. of all taxes)`, 80, 170);
      btmCtx.font = 'normal 20px sans-serif';
      btmCtx.fillText('Batch No. : AKMM-TK26', 80, 230);
      btmCtx.fillText('Mfg. Date : Recent Fresh Batch', 80, 280);
      btmCtx.fillText('Exp. Date : 24 Months from Mfg.', 80, 330);
      btmCtx.fillText('Tenkasi, Tamil Nadu, India · Ph: 7558828671', 80, 390);

      // Barcode lines on right
      const bx = 680;
      btmCtx.fillStyle = '#111';
      for (let i = 0; i < 45; i++) {
        const w = (i % 3 === 0 ? 5 : i % 2 === 0 ? 3 : 2);
        btmCtx.fillRect(bx + i * 6, 120, w, 160);
      }
      btmCtx.font = '16px monospace';
      btmCtx.fillText('8 901235 657890', bx + 20, 310);

      // Green veg mark
      btmCtx.strokeStyle = '#15803d';
      btmCtx.lineWidth = 3;
      btmCtx.strokeRect(bx + 60, 345, 34, 34);
      btmCtx.beginPath();
      btmCtx.arc(bx + 77, 362, 9, 0, Math.PI * 2);
      btmCtx.fillStyle = '#15803d';
      btmCtx.fill();
    }
    const bottomTex = new THREE.CanvasTexture(btmCanvas);
    bottomTex.colorSpace = THREE.SRGBColorSpace;

    // Materials array in order: [+X, -X, +Y, -Y, +Z, -Z]
    return [
      new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.25, metalness: 0.15 }), // Right
      new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.25, metalness: 0.15 }), // Left
      new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.25, metalness: 0.15 }),  // Top
      new THREE.MeshStandardMaterial({ map: bottomTex, roughness: 0.45, metalness: 0.05 }), // Bottom
      new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.25, metalness: 0.2 }), // Front
      new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.25, metalness: 0.2 }),  // Back
    ];
  };

  // Initialize and manage Three.js scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 5.0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Warm Studio Lighting for Metallic Gold and Crimson Pink
    const ambientLight = new THREE.AmbientLight(0xfff6ea, 1.4);
    scene.add(ambientLight);

    const mainKey = new THREE.DirectionalLight(0xfff5df, 2.6);
    mainKey.position.set(4, 5, 5);
    scene.add(mainKey);

    const fillPink = new THREE.DirectionalLight(0xffd0da, 1.2);
    fillPink.position.set(-4, 2, 3);
    scene.add(fillPink);

    const goldRim = new THREE.DirectionalLight(0xffd36a, 2.0);
    goldRim.position.set(0, -3, -4);
    scene.add(goldRim);

    // Master Group for continuous rotation & floating
    const masterGroup = new THREE.Group();
    masterGroupRef.current = masterGroup;
    scene.add(masterGroup);

    // Initial Box Dimensions based on selected variant
    const boxW = selectedVariant === '150g' ? 2.5 : 2.0;
    const boxH = selectedVariant === '150g' ? 1.55 : 1.35;
    const boxD = selectedVariant === '150g' ? 0.95 : 0.85;

    // 1. SOAP BOX MESH
    const boxGeo = new THREE.BoxGeometry(boxW, boxH, boxD, 8, 8, 8);
    const boxMats = createBoxMaterials(selectedVariant);
    const boxMesh = new THREE.Mesh(boxGeo, boxMats);
    boxMeshRef.current = boxMesh;
    masterGroup.add(boxMesh);

    // 2. INNER UNWRAPPED SOAP BAR (revealed when boxState is 'open')
    const soapGroup = new THREE.Group();
    soapGroup.visible = boxState === 'open';
    soapBarMeshRef.current = soapGroup as unknown as THREE.Mesh;
    masterGroup.add(soapGroup);

    // Golden botanical soap bar
    const barGeo = new THREE.BoxGeometry(2.1, 1.25, 0.8, 16, 16, 16);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xdf9e38,
      roughness: 0.65,
      metalness: 0.1,
    });
    const barMesh = new THREE.Mesh(barGeo, barMat);
    soapGroup.add(barMesh);

    // Embossed gold lion seal on soap bar
    const sealGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.03, 32);
    const sealMat = new THREE.MeshStandardMaterial({
      color: 0xffd36a,
      metalness: 0.85,
      roughness: 0.25,
    });
    const sealMesh = new THREE.Mesh(sealGeo, sealMat);
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.position.z = 0.41;
    soapGroup.add(sealMesh);

    // Pointer Interaction (Drag to Orbit)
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
      rotVelX = 0;
      rotVelY = 0;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - prevMouseX;
      const deltaY = clientY - prevMouseY;
      prevMouseX = clientX;
      prevMouseY = clientY;

      masterGroup.rotation.y += deltaX * 0.008;
      masterGroup.rotation.x += deltaY * 0.008;
      rotVelY = deltaX * 0.008;
      rotVelX = deltaY * 0.008;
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

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Soft breathing float
      masterGroup.position.y = Math.sin(elapsed * 1.6) * 0.06;

      if (!isDragging) {
        masterGroup.rotation.y += rotVelY;
        masterGroup.rotation.x += rotVelX;
        rotVelY *= 0.94;
        rotVelX *= 0.94;

        if (autoRotateRef.current) {
          masterGroup.rotation.y += delta * 0.55;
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

      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, [selectedVariant]);

  // Update box vs open state
  useEffect(() => {
    if (boxMeshRef.current && soapBarMeshRef.current) {
      boxMeshRef.current.visible = boxState === 'closed';
      soapBarMeshRef.current.visible = boxState === 'open';
    }
  }, [boxState]);

  // Snap to specific face angle
  const handleSnapToFace = (face: BoxFace) => {
    setActiveFace(face);
    if (!masterGroupRef.current) return;
    const g = masterGroupRef.current;
    setAutoRotate(false);

    switch (face) {
      case 'front':
        g.rotation.set(0, 0, 0);
        break;
      case 'back':
        g.rotation.set(0, Math.PI, 0);
        break;
      case 'left':
        g.rotation.set(0, Math.PI / 2, 0);
        break;
      case 'right':
        g.rotation.set(0, -Math.PI / 2, 0);
        break;
      case 'top':
        g.rotation.set(Math.PI / 2, 0, 0);
        break;
      case 'bottom':
        g.rotation.set(-Math.PI / 2, 0, 0);
        break;
      case 'all':
        g.rotation.set(0.3, 0.6, 0);
        setAutoRotate(true);
        break;
    }
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (!cameraRef.current) return;
    const cam = cameraRef.current;
    if (direction === 'in') {
      cam.position.z = Math.max(3.2, cam.position.z - 0.5);
    } else {
      cam.position.z = Math.min(6.8, cam.position.z + 0.5);
    }
  };

  const handleAddToCartClick = () => {
    onAddToCart(flagshipProduct, quantity, selectedVariant);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2400);
  };

  return (
    <section id="official-box" className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF9] via-[#FFF5F8] to-[#FFFDF9] scroll-mt-20 border-b border-[#D99A24]/20 relative overflow-hidden">
      
      {/* Decorative ambient gold glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-br from-[#D41450]/10 via-[#FFD36A]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#D41450]/10 via-[#D99A24]/15 to-[#D41450]/10 border border-[#D99A24]/40 text-[#D41450] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>Official Packaging Architecture</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-stone-950 tracking-tight leading-tight">
            AKMM Classic Bath Soap
          </h2>

          <div className="flex items-center justify-center gap-3 text-sm sm:text-base font-semibold text-[#D41450]">
            <span>Pure Care</span>
            <span className="text-[#D99A24]">✦</span>
            <span>Freshness</span>
            <span className="text-[#D99A24]">✦</span>
            <span>Luxury</span>
          </div>

          <p className="text-sm sm:text-base text-stone-600 font-normal leading-relaxed">
            Experience our hallmark Ayurvedic bath soap in the signature royal crimson & gold luxury box. Cleanse gently, protect moisture, and enjoy long-lasting fresh aromatics every single day.
          </p>
        </div>

        {/* 2-Column Showcase: Left = 3D WebGL Studio, Right = Packaging Anatomy & Quick Order */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 3D Interactive WebGL Soap Box Studio (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="relative w-full aspect-square max-w-[540px] rounded-3xl overflow-hidden border-2 border-[#D99A24]/40 bg-gradient-to-b from-white via-[#FFF8FA] to-[#FFFBF0] shadow-[0_20px_60px_rgba(212,20,80,0.12)] flex flex-col justify-between">
              
              {/* Top Status Bar */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md">
                  <Box className="w-3.5 h-3.5 text-[#FFD36A]" />
                  <span>3D Physical Packaging</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-white/95 text-stone-800 text-[11px] font-bold font-mono px-2.5 py-1 rounded-full border border-[#D99A24]/40 shadow-xs">
                    {selectedVariant} · ₹{price}
                  </span>
                  <span className="bg-white/90 text-stone-600 text-[10px] font-medium px-2 py-1 rounded-full border border-stone-200 hidden sm:inline">
                    Drag to Orbit 360°
                  </span>
                </div>
              </div>

              {/* WebGL Canvas */}
              <div
                ref={mountRef}
                className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
                title="Click and drag to rotate the AKMM Classic soap box in 3D"
              />

              {/* Angle Preset Switchers (Front, Back, Side, Top, Bottom, 360) */}
              <div className="absolute top-16 right-4 z-20 flex flex-col gap-1.5 bg-white/90 p-1.5 rounded-2xl border border-[#D99A24]/30 backdrop-blur-sm shadow-md">
                <span className="text-[9px] font-bold text-stone-500 uppercase text-center px-1">Views</span>
                {(['front', 'back', 'left', 'top', 'bottom', 'all'] as BoxFace[]).map((face) => (
                  <button
                    key={face}
                    onClick={() => handleSnapToFace(face)}
                    className={`px-2 py-1 text-[10px] font-bold uppercase rounded-lg transition-all cursor-pointer ${
                      activeFace === face
                        ? 'bg-[#D41450] text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    {face === 'all' ? '360°' : face}
                  </button>
                ))}
              </div>

              {/* Bottom Control Dock */}
              <div className="absolute bottom-3 left-3 right-3 z-20 p-2.5 bg-white/95 border border-[#D99A24]/40 rounded-2xl backdrop-blur-md shadow-xl flex flex-wrap items-center justify-between gap-2">
                
                {/* Variant Switcher: 150g vs 75g */}
                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl">
                  <button
                    onClick={() => setSelectedVariant('150g')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      selectedVariant === '150g'
                        ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm'
                        : 'text-stone-700 hover:text-stone-950'
                    }`}
                  >
                    150g Luxury Box
                  </button>
                  <button
                    onClick={() => setSelectedVariant('75g')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      selectedVariant === '75g'
                        ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm'
                        : 'text-stone-700 hover:text-stone-950'
                    }`}
                  >
                    75g Travel Box
                  </button>
                </div>

                {/* Box vs Bar Preview */}
                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl">
                  <button
                    onClick={() => setBoxState('closed')}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      boxState === 'closed'
                        ? 'bg-stone-900 text-[#FFD36A]'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Box
                  </button>
                  <button
                    onClick={() => setBoxState('open')}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      boxState === 'open'
                        ? 'bg-stone-900 text-[#FFD36A]'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Inner Bar
                  </button>
                </div>

                {/* Spin & Zoom Controls */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      autoRotate
                        ? 'bg-[#D99A24] text-stone-950 border-[#FFD36A] font-bold'
                        : 'bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                    title={autoRotate ? 'Pause 3D auto spin' : 'Resume 3D auto spin'}
                  >
                    <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
                  </button>

                  <button
                    onClick={() => handleZoom('in')}
                    className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg border border-stone-200 transition-colors cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleZoom('out')}
                    className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg border border-stone-200 transition-colors cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

            {/* Quick caption under 3D box */}
            <p className="text-xs text-stone-500 mt-3 text-center">
              ✦ Exact physical box packaging rendered in real-time WebGL with PBR reflection
            </p>

          </div>

          {/* Right Column: Packaging Anatomy, Authentic Photograph & Order Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Real Packaging Photograph Preview Card */}
            <div className="p-4 bg-white rounded-2xl border-2 border-[#D99A24]/30 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#D41450] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D99A24]" />
                  Official Packaging Design Sheet
                </span>
                <button
                  onClick={() => onOpenQuickView(flagshipProduct)}
                  className="text-xs font-semibold text-stone-600 hover:text-[#D41450] flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect High-Res</span>
                </button>
              </div>

              {/* Image thumbnail with hover zoom */}
              <div 
                onClick={() => onOpenQuickView(flagshipProduct)}
                className="relative rounded-xl overflow-hidden border border-stone-200 group cursor-pointer aspect-video bg-stone-100"
              >
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-11-04_at_11.09.23_PM_8a08e52e.jpeg"
                  alt="AKMM Classic Bath Soap Packaging Layout (150g & 75g)"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/95 text-stone-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-[#D41450]" />
                    Click to View Full Blueprint
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[11px] text-stone-600 font-medium">
                <div className="p-2 rounded-lg bg-[#FFF9FA] border border-[#D41450]/15">
                  <span className="block font-bold text-[#D41450]">150g & 75g</span>
                  Dual Size Range
                </div>
                <div className="p-2 rounded-lg bg-[#FFFDF0] border border-[#D99A24]/20">
                  <span className="block font-bold text-[#D99A24]">6 Views</span>
                  Complete Layout
                </div>
                <div className="p-2 rounded-lg bg-[#FAF5EA] border border-[#FFD36A]/40">
                  <span className="block font-bold text-stone-800">360° Studio</span>
                  Fully Animated
                </div>
              </div>
            </div>

            {/* The 3 Core Benefits from the Box Packaging */}
            <div className="p-5 bg-white rounded-2xl border border-stone-200/90 shadow-sm space-y-3.5">
              <h4 className="font-cinzel text-sm font-bold text-stone-900 border-b border-stone-100 pb-2 flex items-center justify-between">
                <span>Core Packaging Guarantees</span>
                <span className="text-[11px] font-mono font-normal text-stone-500">Pure Care • Freshness • Luxury</span>
              </h4>

              <div className="space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#D41450]/10 rounded-xl text-[#D41450] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-900">Skin Friendly</h5>
                    <p className="text-xs text-stone-600 font-light leading-relaxed">
                      Hypoallergenic virgin vegetable oils gently cleanse without disrupting natural dermal pH.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#D99A24]/10 rounded-xl text-[#D99A24] shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-900">Moisturising</h5>
                    <p className="text-xs text-stone-600 font-light leading-relaxed">
                      Infused with natural botanical glycerin and coconut butter to lock in deep daily hydration.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#FFD36A]/30 rounded-xl text-amber-700 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-900">Long Lasting Freshness</h5>
                    <p className="text-xs text-stone-600 font-light leading-relaxed">
                      Sovereign floral-sandalwood aromatic essences linger gracefully all day long.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing & Direct Order Card */}
            <div className="p-5 bg-gradient-to-br from-[#FFF9FA] via-white to-[#FFFDF5] rounded-2xl border-2 border-[#D99A24] shadow-lg space-y-4">
              
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-stone-500 uppercase tracking-wider block font-medium">Selected Size Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold text-stone-950">₹{price}</span>
                    <span className="font-mono text-sm text-stone-400 line-through">₹{originalPrice}</span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Save ₹{savings}
                    </span>
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center gap-2 border border-stone-200 rounded-xl p-1 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-lg text-sm font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-xs font-bold w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-lg text-sm font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={handleAddToCartClick}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-md shadow-[#D41450]/20 hover:opacity-95 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#FFD36A]" />
                  <span>Add {quantity}x ({selectedVariant}) to Bag · ₹{price * quantity}</span>
                </button>

                <a
                  href={`https://wa.me/917558828671?text=Hello%20AKMM%20Classic!%20I%20would%20like%20to%20order%20${quantity}%20units%20of%20AKMM%20Classic%20Bath%20Soap%20(${selectedVariant}%20Box)%20from%20your%20Tenkasi%20workshop.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp Order (+91 7558828671)</span>
                </a>
              </div>

              {addedToast && (
                <div className="p-2.5 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 animate-fadeIn border border-emerald-200">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Added {quantity}x {selectedVariant} to your shopping bag!</span>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
