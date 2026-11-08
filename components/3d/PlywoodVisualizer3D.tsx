"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Layers, RotateCcw, Eye, Sparkles, ChevronDown, ChevronUp, ZoomIn } from "lucide-react";

// Pre-allocated math scratch objects outside animation loop (Zero GC directive)
const _vec3 = new THREE.Vector3();
const _targetCameraPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

export type FinishType = "bwp-marine" | "smoked-walnut" | "natural-teak" | "matte-graphite";

export interface PlywoodVisualizer3DProps {
  className?: string;
  initialFinish?: FinishType;
  showTitleBadge?: boolean;
}

export default function PlywoodVisualizer3D({
  className = "",
  initialFinish = "bwp-marine",
  showTitleBadge = true,
}: PlywoodVisualizer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explodedAmount, setExplodedAmount] = useState(0.2); // 0 (assembled) to 1 (full explosion)
  const [currentFinish, setCurrentFinish] = useState<FinishType>(initialFinish);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [activeCameraView, setActiveCameraView] = useState<"iso" | "exploded" | "top" | "macro">("iso");

  // Mutable refs to pass into Three.js render loop without remounting canvas
  const stateRef = useRef({
    exploded: 0.2,
    finish: initialFinish,
    activeCamera: "iso",
    cameraTransitioning: false,
  });

  // Keep stateRef in sync with React state
  useEffect(() => {
    stateRef.current.exploded = explodedAmount;
  }, [explodedAmount]);

  useEffect(() => {
    stateRef.current.finish = currentFinish;
  }, [currentFinish]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL Guard (Directive 2.1)
    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement("canvas");
      const gl = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
      if (!gl) return true;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : (gl as WebGLRenderingContext).RENDERER;
      const gpu = String((gl as WebGLRenderingContext).getParameter(param));
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x002f32); // Deep Teal theme matching prompt
    scene.fog = new THREE.FogExp2(0x002f32, 0.04);

    // Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.2, 3.2, 4.8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.05; // Prevent camera dipping below floor
    controls.minDistance = 2.0;
    controls.maxDistance = 10.0;
    controls.target.set(0, 0.7, 0);

    // Procedural Studio Environment Reflection (RoomEnvironment + PMREMGenerator)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio 3-Point Lighting Rig
    // 1. Warm Directional Key Light
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.8);
    keyLight.position.set(4, 6, 3);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.camera.left = -3;
      keyLight.shadow.camera.right = 3;
      keyLight.shadow.camera.top = 3;
      keyLight.shadow.camera.bottom = -3;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // 2. Cool Fill Light (Hemisphere)
    const hemiLight = new THREE.HemisphereLight(0xe8f4f8, 0x001f22, 1.2);
    hemiLight.position.set(0, 8, 0);
    scene.add(hemiLight);

    // 3. Subtle Warm Rim Light
    const rimLight = new THREE.DirectionalLight(0xd6b58c, 1.4);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Procedural Wood Grain Bump Texture (Zero external 404 dependencies)
    const createProceduralWoodTexture = (grainColor: string, bgColor: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = grainColor;
        ctx.globalAlpha = 0.18;
        for (let i = 0; i < 512; i += 3) {
          const wave = Math.sin(i * 0.05) * 8;
          ctx.fillRect(0, i + wave, 512, 1.5);
        }
        ctx.globalAlpha = 0.08;
        for (let i = 0; i < 40; i++) {
          const rx = Math.random() * 512;
          const ry = Math.random() * 512;
          ctx.beginPath();
          ctx.ellipse(rx, ry, 60, 8, Math.PI / 12, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return tex;
    };

    const woodTexLight = createProceduralWoodTexture("#a67c52", "#e2c7a3");
    const woodTexWalnut = createProceduralWoodTexture("#24140b", "#3d2314");
    const woodTexTeak = createProceduralWoodTexture("#744210", "#d69e2e");

    // Contact Grounding Plane (Directive 3.2: soft radial contact shadow)
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const shadowCtx = shadowCanvas.getContext("2d");
    if (shadowCtx) {
      const grad = shadowCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
      grad.addColorStop(0, "rgba(0, 0, 0, 0.65)");
      grad.addColorStop(0.5, "rgba(0, 0, 0, 0.25)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      shadowCtx.fillStyle = grad;
      shadowCtx.fillRect(0, 0, 256, 256);
    }
    const contactShadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 5),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.001; // flush with ground
    scene.add(shadowPlane);

    // Subtle Architectural Blueprint Grid Floor
    const gridHelper = new THREE.GridHelper(8, 16, 0xd6b58c, 0x003f40);
    gridHelper.position.y = 0.002;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.35;
    scene.add(gridHelper);

    // ==========================================
    // Composite 3–12 Part Procedural Model Group
    // ==========================================
    const assemblyGroup = new THREE.Group();
    assemblyGroup.position.set(0, 0, 0); // Bottom-center pivot
    scene.add(assemblyGroup);

    // Materials Library with distinct roughness/metalness differences (Directive 1.3 & 2.4)
    // 1. Core Alternate Hardwood Plies (Matte wood, roughness 0.75, metalness 0.05)
    const coreMatDark = new THREE.MeshStandardMaterial({
      color: 0x5a3a1a,
      roughness: 0.8,
      metalness: 0.02,
    });
    const coreMatLight = new THREE.MeshStandardMaterial({
      color: 0xd6b58c,
      roughness: 0.7,
      metalness: 0.05,
      map: woodTexLight,
    });

    // 2. High Pressure Surface Sheet (Dynamic by finish selection)
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 0xd6b58c,
      roughness: 0.35,
      metalness: 0.15,
      map: woodTexLight,
    });

    // 3. Polished Stainless Steel Hinge Arm & Screws (metalness: 0.92, roughness: 0.18)
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.92,
      roughness: 0.18,
    });

    // 4. Luxury Champagne Gold / Brass Handle & Beading (metalness: 0.95, roughness: 0.15)
    const brassGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd6b58c,
      metalness: 0.95,
      roughness: 0.15,
    });

    // 5. High Density Green Core HDHMR Indicator Layer (roughness 0.65, metalness 0.05)
    const greenCoreMat = new THREE.MeshStandardMaterial({
      color: 0x1c5e3b,
      roughness: 0.65,
      metalness: 0.05,
    });

    // 6. Black Anodized Soft-Close Hydraulic Damper Cylinder
    const blackMat = new THREE.MeshStandardMaterial({
      color: 0x1e2525,
      roughness: 0.45,
      metalness: 0.4,
    });

    // Parts Assembly (3-12 parts):
    // Part 1: Bottom Plywood Face Sheet (Primary Silhouette)
    const bottomFace = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 1.4), surfaceMat);
    bottomFace.castShadow = !isSoftwareGl;
    bottomFace.receiveShadow = !isSoftwareGl;
    assemblyGroup.add(bottomFace);

    // Part 2: Middle Alternate Core Plies Stack (Multi-layer veneer sandwich)
    const coreGroup = new THREE.Group();
    const plyLayerCount = 7;
    const plyHeight = 0.035;
    for (let i = 0; i < plyLayerCount; i++) {
      const layerMesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.38, plyHeight, 1.38),
        i % 2 === 0 ? coreMatDark : coreMatLight
      );
      layerMesh.position.y = (i - plyLayerCount / 2) * (plyHeight + 0.002);
      layerMesh.castShadow = !isSoftwareGl;
      coreGroup.add(layerMesh);
    }
    assemblyGroup.add(coreGroup);

    // Part 3: Moisture Resistant Green Core Barrier Film (Internal BWP Membrane)
    const moistureBarrier = new THREE.Mesh(new THREE.BoxGeometry(2.39, 0.015, 1.39), greenCoreMat);
    assemblyGroup.add(moistureBarrier);

    // Part 4: Top Architectural Veneer / Laminate Surface Sheet
    const topFace = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.4), surfaceMat);
    topFace.castShadow = !isSoftwareGl;
    assemblyGroup.add(topFace);

    // Part 5: Solid Wood Edge Banding Trim (Rehau / PVC strip, edge detail)
    const edgeTrim = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.28, 0.03), brassGoldMat);
    assemblyGroup.add(edgeTrim);

    // Part 6: Soft-Close Concealed Hinge Cup Mount
    const hingeGroup = new THREE.Group();
    const hingeCup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 24), steelMat);
    hingeCup.rotation.x = Math.PI / 2;
    hingeCup.position.set(0.6, 0.05, 0.45);
    hingeGroup.add(hingeCup);

    const hingeArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.16), steelMat);
    hingeArm.position.set(0.72, 0.1, 0.45);
    hingeGroup.add(hingeArm);

    // Part 7: Hydraulic Piston Damper on Hinge
    const damperPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.18, 16), blackMat);
    damperPiston.rotation.z = Math.PI / 2;
    damperPiston.position.set(0.72, 0.14, 0.45);
    hingeGroup.add(damperPiston);

    // Part 8: Precision Mount Screws (Instanced or grouped)
    const screwGeom = new THREE.CylinderGeometry(0.018, 0.018, 0.04, 12);
    const screw1 = new THREE.Mesh(screwGeom, steelMat);
    screw1.position.set(0.6, 0.11, 0.32);
    hingeGroup.add(screw1);
    const screw2 = new THREE.Mesh(screwGeom, steelMat);
    screw2.position.set(0.6, 0.11, 0.58);
    hingeGroup.add(screw2);

    assemblyGroup.add(hingeGroup);

    // Part 9: Architectural Brass Lever Handle (Accent Detail)
    const handleGroup = new THREE.Group();
    // Handle rod
    const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 16), brassGoldMat);
    handleBar.rotation.x = Math.PI / 2;
    handleBar.position.set(-0.7, 0.16, 0);
    handleGroup.add(handleBar);
    // Handle standoffs
    const standoff1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 16), brassGoldMat);
    standoff1.position.set(-0.7, 0.08, -0.22);
    handleGroup.add(standoff1);
    const standoff2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 16), brassGoldMat);
    standoff2.position.set(-0.7, 0.08, 0.22);
    handleGroup.add(standoff2);

    assemblyGroup.add(handleGroup);

    // Part 10: IS:710 Marine Certification Stamp Emblem (Accent Badge)
    const stampGeom = new THREE.CylinderGeometry(0.14, 0.14, 0.01, 24);
    const stampMat = new THREE.MeshStandardMaterial({
      color: 0x003f40,
      metalness: 0.6,
      roughness: 0.3,
    });
    const stampMesh = new THREE.Mesh(stampGeom, stampMat);
    stampMesh.position.set(0.4, 0.06, -0.3);
    assemblyGroup.add(stampMesh);

    // Position assembly grounded at bottom-center
    assemblyGroup.position.y = 0.5;

    // Apply Material Finish Handler
    const updateFinish = (finishKey: FinishType) => {
      if (finishKey === "bwp-marine") {
        surfaceMat.color.setHex(0xd6b58c);
        surfaceMat.map = woodTexLight;
        surfaceMat.roughness = 0.55;
        surfaceMat.metalness = 0.05;
      } else if (finishKey === "smoked-walnut") {
        surfaceMat.color.setHex(0x3d2314);
        surfaceMat.map = woodTexWalnut;
        surfaceMat.roughness = 0.4;
        surfaceMat.metalness = 0.08;
      } else if (finishKey === "natural-teak") {
        surfaceMat.color.setHex(0xd69e2e);
        surfaceMat.map = woodTexTeak;
        surfaceMat.roughness = 0.38;
        surfaceMat.metalness = 0.1;
      } else if (finishKey === "matte-graphite") {
        surfaceMat.color.setHex(0x1e2525);
        surfaceMat.map = null;
        surfaceMat.roughness = 0.25;
        surfaceMat.metalness = 0.2;
      }
      surfaceMat.needsUpdate = true;
    };

    updateFinish(stateRef.current.finish);

    // Animation Loop with Exponential Damping (Directive 2.3 & 4.2)
    let animationFrameId = 0;
    let lastTime = performance.now();
    let currentExploded = 0.2;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Smoothly damp exploded view separation (Directive 4.2)
      const targetExploded = stateRef.current.exploded;
      currentExploded += (targetExploded - currentExploded) * (1 - Math.exp(-9 * dt));

      // Update positions based on exploded factor:
      // Base bottom face
      bottomFace.position.y = -0.15 - currentExploded * 0.35;
      // Core plies
      coreGroup.position.y = 0;
      // Moisture barrier
      moistureBarrier.position.y = 0.16 + currentExploded * 0.18;
      // Top face
      topFace.position.y = 0.28 + currentExploded * 0.65;
      // Edge banding
      edgeTrim.position.z = 0.72 + currentExploded * 0.45;
      // Hinge group
      hingeGroup.position.y = 0.35 + currentExploded * 0.85;
      hingeGroup.position.x = currentExploded * 0.3;
      // Handle group
      handleGroup.position.y = 0.35 + currentExploded * 1.1;
      // Stamp emblem
      stampMesh.position.y = 0.32 + currentExploded * 0.7;

      // Update finish if changed
      if (surfaceMat.userData.current !== stateRef.current.finish) {
        updateFinish(stateRef.current.finish);
        surfaceMat.userData.current = stateRef.current.finish;
      }

      // Smooth camera transition if active
      if (stateRef.current.cameraTransitioning) {
        camera.position.lerp(_targetCameraPos, 1 - Math.exp(-6 * dt));
        controls.target.lerp(_targetLookAt, 1 - Math.exp(-6 * dt));
        if (camera.position.distanceTo(_targetCameraPos) < 0.05) {
          stateRef.current.cameraTransitioning = false;
        }
      }

      // OrbitControls update
      controls.update();

      // Render
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        // Paced software WebGL loop
        window.setTimeout(() => {
          animationFrameId = requestAnimationFrame(tick);
        }, 60);
      } else {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      woodTexLight.dispose();
      woodTexWalnut.dispose();
      woodTexTeak.dispose();
      contactShadowTex.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Camera preset transitions
  const setCameraView = (view: "iso" | "exploded" | "top" | "macro") => {
    setActiveCameraView(view);
    stateRef.current.activeCamera = view;
    stateRef.current.cameraTransitioning = true;

    if (view === "iso") {
      _targetCameraPos.set(4.2, 3.2, 4.8);
      _targetLookAt.set(0, 0.7, 0);
      setExplodedAmount(0.15);
    } else if (view === "exploded") {
      _targetCameraPos.set(4.8, 3.8, 3.8);
      _targetLookAt.set(0, 0.9, 0);
      setExplodedAmount(0.75);
    } else if (view === "top") {
      _targetCameraPos.set(0.01, 6.5, 0.1);
      _targetLookAt.set(0, 0.4, 0);
    } else if (view === "macro") {
      _targetCameraPos.set(1.4, 1.4, 1.8);
      _targetLookAt.set(0.6, 0.4, 0.4);
      setExplodedAmount(0.35);
    }
  };

  return (
    <div className={`relative w-full h-[540px] md:h-[620px] rounded-2xl overflow-hidden bg-[#002F32] border border-[#D6B58C]/30 shadow-2xl ${className}`}>
      {/* 3D Canvas Mounting Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Left Title & Technical Spec Badge (Directive 5.1: Minimal Title) */}
      {showTitleBadge && (
        <div className="absolute top-4 left-4 z-10 pointer-events-none select-none">
          <div className="flex items-center gap-2 bg-[#002F32]/90 border border-[#D6B58C]/40 px-3.5 py-1.5 rounded-full shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D6B58C]" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#D6B58C] uppercase">
              3D Plywood Joinery &amp; Material Studio
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#E2C7A3]/80 font-mono pl-1">
            Rotate: Drag • Zoom: Scroll • Exploded Layers
          </p>
        </div>
      )}

      {/* Top Right Reset View Button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() => setCameraView("iso")}
          aria-label="Reset Camera View"
          className="p-2.5 rounded-xl bg-[#002F32]/85 border border-[#D6B58C]/40 text-[#D6B58C] hover:bg-[#003F40] hover:text-[#F8F5EF] transition-all shadow-md active:scale-95 flex items-center gap-1.5 text-xs font-mono"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Directive 5.1 & 5.2: Pinned Bottom-Center, Zero Side Cards) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-[880px] pointer-events-auto">
        {/* Toggle Expand/Collapse Drawer Button */}
        <div className="flex justify-center -mb-px">
          <button
            onClick={() => setControlsCollapsed(!controlsCollapsed)}
            aria-label={controlsCollapsed ? "Show 3D Controls" : "Hide 3D Controls"}
            className="flex items-center gap-1.5 px-4 py-1 rounded-t-lg bg-[#002F32] border-t border-x border-[#D6B58C]/40 text-xs font-mono font-semibold text-[#D6B58C] hover:text-[#F8F5EF] hover:bg-[#003F40] transition-colors shadow-lg"
          >
            {controlsCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show 3D Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        </div>

        {/* Dock Surface (Solid/rgba surfaces - no backdrop-filter over WebGL to prevent stalls) */}
        {!controlsCollapsed && (
          <div className="bg-[#002F32] border border-[#D6B58C]/40 rounded-xl p-3 md:p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">
            {/* Exploded View Slider */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#D6B58C] whitespace-nowrap">
                <Layers className="w-3.5 h-3.5 text-[#E2C7A3]" />
                <span>Explode:</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explodedAmount}
                onChange={(e) => setExplodedAmount(parseFloat(e.target.value))}
                aria-label="Exploded View Separation"
                className="w-full md:w-36 h-2 bg-[#001F22] rounded-lg appearance-none cursor-pointer accent-[#D6B58C]"
              />
              <span className="text-xs font-mono text-[#E2C7A3] w-9 text-right">
                {Math.round(explodedAmount * 100)}%
              </span>
            </div>

            {/* Finish Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0">
              <span className="text-xs font-mono text-[#D6B58C] mr-1 hidden sm:inline">Finish:</span>
              {[
                { id: "bwp-marine" as FinishType, label: "BWP Marine Core", color: "#D6B58C" },
                { id: "smoked-walnut" as FinishType, label: "Smoked Walnut", color: "#3D2314" },
                { id: "natural-teak" as FinishType, label: "Burma Teak", color: "#D69E2E" },
                { id: "matte-graphite" as FinishType, label: "Matte Graphite", color: "#1E2525" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setCurrentFinish(f.id)}
                  aria-pressed={currentFinish === f.id}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    currentFinish === f.id
                      ? "bg-[#D6B58C] text-[#003F40] border-[#D6B58C] font-semibold"
                      : "bg-[#001F22] text-[#F8F5EF] border-[#D6B58C]/30 hover:border-[#D6B58C]"
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full border border-black/30" style={{ backgroundColor: f.color }} />
                  <span>{f.label}</span>
                </button>
              ))}
            </div>

            {/* Camera View Angle Buttons */}
            <div className="flex items-center gap-1">
              {[
                { id: "iso" as const, label: "Isometric", icon: Eye },
                { id: "exploded" as const, label: "Exploded", icon: Sparkles },
                { id: "top" as const, label: "Top", icon: ZoomIn },
                { id: "macro" as const, label: "Joinery", icon: Layers },
              ].map((c) => {
                const IconComponent = c.icon;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCameraView(c.id)}
                    aria-label={`Switch to ${c.label} camera view`}
                    className={`p-1.5 px-2 rounded-md text-xs font-mono flex items-center gap-1 transition-colors ${
                      activeCameraView === c.id
                        ? "bg-[#003F40] text-[#D6B58C] border border-[#D6B58C]"
                        : "text-[#E2C7A3] hover:text-[#F8F5EF] hover:bg-[#001F22]"
                    }`}
                  >
                    <IconComponent className="w-3 h-3" />
                    <span className="hidden lg:inline">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
