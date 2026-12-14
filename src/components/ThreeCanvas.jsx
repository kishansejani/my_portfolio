import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './ThreeCanvas.css';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04050e, 0.015);
    const clock = new THREE.Clock();

    // --- Camera Setup ---
    const camera = new THREE.PerspectiveCamera(
      65,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    const currentCamPos = new THREE.Vector3(0, 0, 15);
    const currentLookTarget = new THREE.Vector3(0, 0, 0);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookTarget);

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- Create Swirling Cosmic Nebula Particles ---
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const colorViolet = new THREE.Color('#8c52ff');
    const colorCyan = new THREE.Color('#00f0ff');
    const colorMagenta = new THREE.Color('#ff2e93');

    for (let i = 0; i < particleCount; i++) {
      // Create spiral arms/galaxy distribution
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 25 + 2;
      const armOffset = (i % 3) * (2 * Math.PI / 3); // 3 spiral arms
      
      const spiralTheta = theta + radius * 0.15 + armOffset;

      positions[i * 3] = Math.cos(spiralTheta) * radius + (Math.random() - 0.5) * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8; // vertical spread
      positions[i * 3 + 2] = Math.sin(spiralTheta) * radius + (Math.random() - 0.5) * 2;

      // Color mix based on radius
      const mixRatio = radius / 27;
      let finalColor = colorViolet.clone();
      if (i % 3 === 0) {
        finalColor.lerp(colorCyan, mixRatio);
      } else if (i % 3 === 1) {
        finalColor.lerp(colorMagenta, mixRatio);
      } else {
        finalColor.lerp(new THREE.Color('#ff5e3a'), mixRatio);
      }

      colors[i * 3] = finalColor.r;
      colors[i * 3 + 1] = finalColor.g;
      colors[i * 3 + 2] = finalColor.b;

      scales[i] = Math.random() * 1.5 + 0.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    // Create points material with circular/glow look
    // Using a custom canvas-generated circular gradient texture for particles
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvas);
    };

    const material = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      map: createCircleTexture(),
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const nebula = new THREE.Points(geometry, material);
    scene.add(nebula);

    // --- Floating Grid Landscape (Floor Backdrop) ---
    // A subtle wireframe floor with deep blue/violet glow at the bottom
    const gridGeometry = new THREE.PlaneGeometry(80, 80, 40, 40);
    gridGeometry.rotateX(-Math.PI / 2);
    const originalPositions = gridGeometry.attributes.position.clone();
    
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x8c52ff,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    gridMesh.position.y = -6;
    scene.add(gridMesh);

    // --- Interactive Mouse Tracking ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    const handleMouseMove = (event) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- Scroll Mapping Flight Targets ---
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      targetScrollProgress = window.scrollY / maxScroll;
    };

    window.addEventListener('scroll', handleScroll);

    // --- Window Resize ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // --- Animation loop ---
    let animationFrameId;

    const animate = () => {
      const time = clock.getElapsedTime();

      // Lerp mouse positions for smooth tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Deform grid geometry
      const positionAttr = gridGeometry.attributes.position;
      const originalAttr = originalPositions;
      for (let i = 0; i < positionAttr.count; i++) {
        const x = originalAttr.getX(i);
        const z = originalAttr.getZ(i);
        const wave = Math.sin(x * 0.08 + time * 0.8) * Math.cos(z * 0.08 + time * 0.8) * 0.8;
        positionAttr.setY(i, originalAttr.getY(i) + wave);
      }
      positionAttr.needsUpdate = true;

      // Smoothly update scroll target progress (Lerp)
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.05;

      // Rotate nebula slowly
      nebula.rotation.y = time * 0.01 + mouse.x * 0.05;
      nebula.rotation.x = mouse.y * 0.05;

      // Define camera paths based on scrollProgress
      // Hero (0.0): Center close
      // About (0.3): Shift left and tilt
      // Projects (0.6): Shift right, pull back
      // Contact/Footer (1.0): Pull high up looking down
      const camTargets = [
        { progress: 0.0, cam: new THREE.Vector3(0, 0, 16), look: new THREE.Vector3(0, 0, 0) },
        { progress: 0.3, cam: new THREE.Vector3(-4, 2, 13), look: new THREE.Vector3(1, -0.5, 0) },
        { progress: 0.65, cam: new THREE.Vector3(4, -1, 12), look: new THREE.Vector3(-1, 0, 0) },
        { progress: 1.0, cam: new THREE.Vector3(0, 6, 11), look: new THREE.Vector3(0, -3, 0) }
      ];

      let targetCam = new THREE.Vector3();
      let targetLook = new THREE.Vector3();

      if (scrollProgress <= 0.3) {
        const t = scrollProgress / 0.3;
        targetCam.lerpVectors(camTargets[0].cam, camTargets[1].cam, t);
        targetLook.lerpVectors(camTargets[0].look, camTargets[1].look, t);
      } else if (scrollProgress <= 0.65) {
        const t = (scrollProgress - 0.3) / 0.35;
        targetCam.lerpVectors(camTargets[1].cam, camTargets[2].cam, t);
        targetLook.lerpVectors(camTargets[1].look, camTargets[2].look, t);
      } else {
        const t = (scrollProgress - 0.65) / 0.35;
        targetCam.lerpVectors(camTargets[2].cam, camTargets[3].cam, t);
        targetLook.lerpVectors(camTargets[2].look, camTargets[3].look, t);
      }

      // Add mouse drift to camera position
      targetCam.x += mouse.x * 1.5;
      targetCam.y -= mouse.y * 1.5;

      currentCamPos.lerp(targetCam, 0.05);
      currentLookTarget.lerp(targetLook, 0.05);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookTarget);

      // Dynamically color shifting the grid color based on scrollProgress
      gridMaterial.color.lerpColors(
        new THREE.Color('#8c52ff'), // Violet
        new THREE.Color('#00f0ff'), // Cyan
        scrollProgress
      );

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- Cleanup ---
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      geometry.dispose();
      material.dispose();
      gridGeometry.dispose();
      gridMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="three-canvas-container" ref={mountRef} />;
}
