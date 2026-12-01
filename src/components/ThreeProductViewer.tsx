import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut, Sparkles, Box } from 'lucide-react';
import { Product } from '../types';

interface ThreeProductViewerProps {
  product: Product;
}

export const ThreeProductViewer: React.FC<ThreeProductViewerProps> = ({ product }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState(false);
  const [isRotating, setIsRotating] = useState(true);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const materialsRef = useRef<THREE.Material[]>([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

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

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 4.5);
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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio Lights
    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.2);
    keyLight.position.set(3, 4, 3);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd99a24, 1.8);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    // Master Product Group
    const productGroup = new THREE.Group();
    scene.add(productGroup);
    groupRef.current = productGroup;

    materialsRef.current = [];

    // Build procedural 3D model according to category
    if (product.category === 'soaps') {
      if (product.id.includes('akmm') || product.id.includes('signature')) {
        // Official AKMM Classic 3D Soap Box (150g)
        const boxGeo = new THREE.BoxGeometry(2.35, 1.45, 0.9, 8, 8, 8);

        // Front Face Texture
        const fCanvas = document.createElement('canvas');
        fCanvas.width = 1024;
        fCanvas.height = 640;
        const fCtx = fCanvas.getContext('2d');
        if (fCtx) {
          const grad = fCtx.createLinearGradient(0, 0, 0, 640);
          grad.addColorStop(0, '#98082B');
          grad.addColorStop(0.35, '#C70E44');
          grad.addColorStop(0.7, '#D41450');
          grad.addColorStop(0.85, '#B30D3E');
          fCtx.fillStyle = grad;
          fCtx.fillRect(0, 0, 1024, 640);

          // Gold wave
          fCtx.beginPath();
          fCtx.moveTo(0, 430);
          fCtx.bezierCurveTo(280, 520, 600, 390, 1024, 460);
          fCtx.lineTo(1024, 640);
          fCtx.lineTo(0, 640);
          fCtx.closePath();
          fCtx.fillStyle = '#D99A24';
          fCtx.fill();
          fCtx.lineWidth = 5;
          fCtx.strokeStyle = '#FFE89E';
          fCtx.stroke();

          // Lion crest (left)
          const cx = 250;
          const cy = 290;
          for (let i = 0; i < 40; i++) {
            const angle = (i / 40) * Math.PI * 2;
            const r1 = 100 + (i % 2 === 0 ? 25 : 12);
            fCtx.beginPath();
            fCtx.moveTo(cx + Math.cos(angle - 0.05) * 60, cy + Math.sin(angle - 0.05) * 60);
            fCtx.quadraticCurveTo(
              cx + Math.cos(angle) * r1,
              cy + Math.sin(angle) * r1,
              cx + Math.cos(angle + 0.05) * 60,
              cy + Math.sin(angle + 0.05) * 60
            );
            fCtx.fillStyle = '#FFD36A';
            fCtx.fill();
          }
          fCtx.beginPath();
          fCtx.arc(cx, cy, 66, 0, Math.PI * 2);
          fCtx.fillStyle = '#D99A24';
          fCtx.fill();

          // Typography (Right)
          fCtx.fillStyle = '#FFE599';
          fCtx.font = '900 86px serif';
          fCtx.fillText('AKMM', 530, 205);
          fCtx.font = 'italic 700 62px serif';
          fCtx.fillText('Classic', 580, 275);
          fCtx.strokeStyle = '#FFE89E';
          fCtx.lineWidth = 2;
          fCtx.beginPath();
          fCtx.moveTo(530, 312);
          fCtx.lineTo(940, 312);
          fCtx.stroke();
          fCtx.fillStyle = '#FFF7DC';
          fCtx.font = 'bold 24px sans-serif';
          fCtx.fillText('—  BATH SOAP  —', 590, 350);
          fCtx.font = '500 20px sans-serif';
          fCtx.fillText('Pure Care • Freshness • Luxury', 570, 390);
          fCtx.fillStyle = '#1C1917';
          fCtx.font = 'bold 34px sans-serif';
          fCtx.fillText('150 g', 70, 580);
        }
        const frontTex = new THREE.CanvasTexture(fCanvas);
        frontTex.colorSpace = THREE.SRGBColorSpace;

        // Back Face Texture
        const bCanvas = document.createElement('canvas');
        bCanvas.width = 1024;
        bCanvas.height = 640;
        const bCtx = bCanvas.getContext('2d');
        if (bCtx) {
          bCtx.fillStyle = '#C70E44';
          bCtx.fillRect(0, 0, 1024, 640);
          bCtx.textAlign = 'center';
          bCtx.fillStyle = '#FFEAA7';
          bCtx.font = 'italic bold 36px serif';
          bCtx.fillText('Pure Care... Freshness... Luxury...', 512, 110);
          bCtx.fillStyle = '#FFF8E7';
          bCtx.font = 'bold 24px sans-serif';
          bCtx.fillText('AKMM Classic Bath Soap cleanses gently,', 512, 180);
          bCtx.fillText('keeps your skin fresh and healthy.', 512, 220);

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
        const sCanvas = document.createElement('canvas');
        sCanvas.width = 512;
        sCanvas.height = 640;
        const sCtx = sCanvas.getContext('2d');
        if (sCtx) {
          sCtx.fillStyle = '#C70E44';
          sCtx.fillRect(0, 0, 512, 640);
          sCtx.save();
          sCtx.translate(256, 260);
          sCtx.rotate(-Math.PI / 2);
          sCtx.textAlign = 'center';
          sCtx.fillStyle = '#FFEAA7';
          sCtx.font = '900 46px serif';
          sCtx.fillText('AKMM CLASSIC', 0, 0);
          sCtx.restore();
        }
        const sideTex = new THREE.CanvasTexture(sCanvas);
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
          tCtx.font = '900 68px serif';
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
        boxMats.forEach((m) => materialsRef.current.push(m));
        const soapBoxMesh = new THREE.Mesh(boxGeo, boxMats);
        productGroup.add(soapBoxMesh);

      } else {
        // Standard Artisanal Botanical Soap Bar
        const soapGeo = new THREE.BoxGeometry(2.0, 1.25, 0.8, 12, 12, 12);
        
        // Procedural soap botanical marbling texture
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const baseColor = product.id.includes('sandalwood')
            ? '#9c2f1f'
            : product.id.includes('neem-tulsi')
            ? '#3E6B2C'
            : product.id.includes('turmeric')
            ? '#c98a1e'
            : product.id.includes('aloe')
            ? '#47A36A'
            : product.id.includes('royal-rose')
            ? '#C93B6B'
            : product.id.includes('damask-rose')
            ? '#B8D4C2'
            : product.id.includes('kuppaimeni')
            ? '#855336'
            : product.id.includes('charcoal')
            ? '#242426'
            : product.id.includes('avarampoo')
            ? '#D99E26'
            : '#e6ded3';

          ctx.fillStyle = baseColor;
          ctx.fillRect(0, 0, 256, 256);

          const fleckColorA = product.id.includes('charcoal')
            ? '#D99A24'
            : product.id.includes('aloe')
            ? '#D1FAE5'
            : product.id.includes('neem')
            ? '#1E3814'
            : '#f5d376';
          const fleckColorB = product.id.includes('rose')
            ? '#730F32'
            : product.id.includes('aloe')
            ? '#205936'
            : '#4a151b';

          for (let i = 0; i < 320; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? fleckColorA : fleckColorB;
            ctx.beginPath();
            ctx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        const soapTex = new THREE.CanvasTexture(canvas);
        soapTex.colorSpace = THREE.SRGBColorSpace;

        const soapMat = new THREE.MeshStandardMaterial({
          map: soapTex,
          roughness: product.id.includes('aloe') ? 0.35 : 0.7,
          metalness: 0.08,
        });
        materialsRef.current.push(soapMat);
        const soapMesh = new THREE.Mesh(soapGeo, soapMat);
        productGroup.add(soapMesh);

        // Gold Seal Stamp on Soap Face
        const sealGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.02, 32);
        const sealMat = new THREE.MeshStandardMaterial({
          color: 0xffd36a,
          metalness: 0.9,
          roughness: 0.18,
        });
        materialsRef.current.push(sealMat);
        const sealMesh = new THREE.Mesh(sealGeo, sealMat);
        sealMesh.position.set(0, 0, 0.41);
        sealMesh.rotation.x = Math.PI / 2;
        productGroup.add(sealMesh);

        // Kraft wrapper band
        const bandGeo = new THREE.BoxGeometry(2.02, 0.55, 0.82);
        const bandMat = new THREE.MeshStandardMaterial({
          color: 0xe8dac5,
          roughness: 0.9,
        });
        materialsRef.current.push(bandMat);
        const bandMesh = new THREE.Mesh(bandGeo, bandMat);
        productGroup.add(bandMesh);
      }

    } else if (product.category === 'oils') {
      // 3D Amber Essential Oil Dropper
      const bottleGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.8, 32);
      const amberMat = new THREE.MeshPhysicalMaterial({
        color: 0xd97706,
        roughness: 0.1,
        metalness: 0.05,
        transmission: isSoftwareGl ? 0 : 0.85,
        transparent: true,
        opacity: isSoftwareGl ? 0.75 : 0.9,
        ior: 1.52,
      });
      materialsRef.current.push(amberMat);
      const bottleMesh = new THREE.Mesh(bottleGeo, amberMat);
      bottleMesh.position.y = -0.3;
      productGroup.add(bottleMesh);

      const shoulderGeo = new THREE.ConeGeometry(0.65, 0.35, 32);
      const shoulderMesh = new THREE.Mesh(shoulderGeo, amberMat);
      shoulderMesh.position.y = 0.75;
      productGroup.add(shoulderMesh);

      const capGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.45, 32);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xffd36a,
        metalness: 0.95,
        roughness: 0.15,
      });
      materialsRef.current.push(capMat);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.y = 1.25;
      productGroup.add(capMesh);

      const bulbGeo = new THREE.SphereGeometry(0.26, 24, 24);
      const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
      materialsRef.current.push(bulbMat);
      const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
      bulbMesh.position.y = 1.6;
      bulbMesh.scale.set(0.9, 1.3, 0.9);
      productGroup.add(bulbMesh);

    } else {
      // 3D Eco Laundry Flask or Gift Chest
      const flaskBodyGeo = new THREE.CylinderGeometry(0.85, 0.9, 2.2, 32);
      const flaskMat = new THREE.MeshPhysicalMaterial({
        color: 0xb45309,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
      });
      materialsRef.current.push(flaskMat);
      const flaskMesh = new THREE.Mesh(flaskBodyGeo, flaskMat);
      flaskMesh.position.y = -0.2;
      productGroup.add(flaskMesh);

      const capGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.4, 32);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xd99a24,
        metalness: 0.9,
        roughness: 0.2,
      });
      materialsRef.current.push(capMat);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.y = 1.1;
      productGroup.add(capMesh);
    }

    // Shadow Plane
    const shadowGeo = new THREE.PlaneGeometry(3, 3);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    materialsRef.current.push(shadowMat);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.4;
    scene.add(shadowMesh);

    // Interactive Drag Controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0;
    let rotX = 0;

    const onDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevX = clientX;
      prevY = clientY;
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !productGroup) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const dX = clientX - prevX;
      const dY = clientY - prevY;

      rotY = dX * 0.01;
      rotX = dY * 0.01;
      productGroup.rotation.y += rotY;
      productGroup.rotation.x += rotX;

      prevX = clientX;
      prevY = clientY;
    };

    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onDown);
    dom.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Gentle hover float
      productGroup.position.y = Math.sin(elapsed * 2) * 0.05;

      if (!isDragging) {
        productGroup.rotation.y += rotY;
        productGroup.rotation.x += rotX;
        rotY *= 0.95;
        rotX *= 0.95;

        if (isRotating) {
          productGroup.rotation.y += delta * 0.8;
        }
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener('mousedown', onDown);
      dom.removeEventListener('touchstart', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);

      renderer.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          if (Array.isArray(o.material)) {
            o.material.forEach((m) => m.dispose());
          } else {
            o.material.dispose();
          }
        }
      });
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, [product, isRotating]);

  // Wireframe toggle effect
  useEffect(() => {
    materialsRef.current.forEach((m) => {
      if ('wireframe' in m) {
        (m as any).wireframe = wireframe;
      }
    });
  }, [wireframe]);

  const handleZoom = (direction: 'in' | 'out') => {
    if (!cameraRef.current) return;
    const cam = cameraRef.current;
    if (direction === 'in') {
      cam.position.z = Math.max(2.8, cam.position.z - 0.4);
    } else {
      cam.position.z = Math.min(6.5, cam.position.z + 0.4);
    }
  };

  const resetView = () => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0, 0, 0);
    }
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 0.5, 4.5);
    }
  };

  return (
    <div className="relative w-full aspect-square bg-radial from-[#FAF7F2] via-stone-100 to-stone-200 rounded-xl overflow-hidden border border-stone-300 shadow-inner flex flex-col justify-between">
      {/* 3D Status Pill */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <span className="bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded shadow-sm">
          Interactive 3D Inspector
        </span>
        <span className="text-[10px] text-stone-500 font-mono bg-white/80 px-2 py-0.5 rounded">
          Drag to Rotate
        </span>
      </div>

      {/* Three.js Canvas */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

      {/* Bottom Floating Control Dock */}
      <div className="absolute bottom-2 left-2 right-2 z-10 p-1.5 bg-white/90 backdrop-blur-md rounded-lg border border-stone-200 flex items-center justify-between gap-1 shadow-sm text-xs">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
              isRotating ? 'bg-[#D99A24] text-stone-950 font-bold' : 'bg-stone-100 text-stone-600'
            }`}
          >
            {isRotating ? 'Auto Rotate: ON' : 'Auto Rotate: OFF'}
          </button>
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
              wireframe ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'
            }`}
          >
            Wireframe
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => handleZoom('in')}
            className="p-1 text-stone-600 hover:text-stone-950 rounded hover:bg-stone-100"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleZoom('out')}
            className="p-1 text-stone-600 hover:text-stone-950 rounded hover:bg-stone-100"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetView}
            className="p-1 text-stone-600 hover:text-stone-950 rounded hover:bg-stone-100"
            title="Reset 3D Angle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
