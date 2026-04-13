/* ===== 3D CANVAS - INTERACTIVE ARCHITECTURAL GRID ===== */
import * as THREE from 'three';

export class Canvas3D {
  constructor(containerId) {
    this.containerId = containerId;
    this.container = null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.gridGroup = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetRotX = 0;
    this.targetRotY = 0;
    this.animationId = null;
    this.isActive = false;
  }

  init() {
    this.container = document.getElementById(this.containerId);
    if (!this.container) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x1A2530, 0.015);

    // Camera
    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    this.camera.position.set(0, 8, 20);
    this.camera.lookAt(0, 0, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x1A2530, 1);
    this.container.appendChild(this.renderer.domElement);

    // Create architectural grid
    this.createGrid();

    // Create floating particles
    this.createParticles();

    // Lighting
    this.createLighting();

    // Mouse tracking
    window.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    // Resize handler
    window.addEventListener('resize', () => this.onResize());

    // Start animation
    this.isActive = true;
    this.animate();
  }

  createGrid() {
    this.gridGroup = new THREE.Group();

    const copperColor = 0xC68B59;
    const lineColor = 0x3A4A5A;

    // Architectural wireframe grid floor
    const gridHelper = new THREE.GridHelper(40, 40, copperColor, lineColor);
    gridHelper.material.opacity = 0.3;
    gridHelper.material.transparent = true;
    this.gridGroup.add(gridHelper);

    // Wireframe architectural structures
    const structures = [
      { size: [3, 6, 3], pos: [-8, 3, -5] },
      { size: [4, 8, 2], pos: [6, 4, -8] },
      { size: [2, 4, 5], pos: [-3, 2, -12] },
      { size: [5, 3, 3], pos: [10, 1.5, -3] },
      { size: [2, 10, 2], pos: [-12, 5, -6] },
      { size: [3, 5, 4], pos: [3, 2.5, -15] },
    ];

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: copperColor,
      opacity: 0.4,
      transparent: true
    });

    structures.forEach(struct => {
      const geo = new THREE.BoxGeometry(...struct.size);
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, edgeMaterial);
      line.position.set(...struct.pos);
      this.gridGroup.add(line);
    });

    // Horizontal accent lines
    for (let i = 0; i < 5; i++) {
      const points = [
        new THREE.Vector3(-20, 0.01, -5 + i * 3),
        new THREE.Vector3(20, 0.01, -5 + i * 3)
      ];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color: copperColor,
        opacity: 0.15,
        transparent: true
      });
      const line = new THREE.Line(lineGeo, lineMat);
      this.gridGroup.add(line);
    }

    this.scene.add(this.gridGroup);
  }

  createParticles() {
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i]     = (Math.random() - 0.5) * 50;
      positions[i + 1] = Math.random() * 20;
      positions[i + 2] = (Math.random() - 0.5) * 50;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xC68B59,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });

    this.particles = new THREE.Points(geo, mat);
    this.scene.add(this.particles);
  }

  createLighting() {
    const ambient = new THREE.AmbientLight(0x1A2530, 0.5);
    this.scene.add(ambient);

    const point1 = new THREE.PointLight(0xC68B59, 1.5, 50);
    point1.position.set(10, 15, 10);
    this.scene.add(point1);

    const point2 = new THREE.PointLight(0x3A6A9A, 0.8, 40);
    point2.position.set(-10, 10, -5);
    this.scene.add(point2);
  }

  animate() {
    if (!this.isActive) return;

    this.animationId = requestAnimationFrame(() => this.animate());

    // Smooth rotation following mouse
    this.targetRotX = this.mouseY * 0.15;
    this.targetRotY = this.mouseX * 0.2;

    if (this.gridGroup) {
      this.gridGroup.rotation.x += (this.targetRotX - this.gridGroup.rotation.x) * 0.03;
      this.gridGroup.rotation.y += (this.targetRotY - this.gridGroup.rotation.y) * 0.03;
    }

    // Gentle particle drift
    if (this.particles) {
      this.particles.rotation.y += 0.0003;
    }

    this.renderer.render(this.scene, this.camera);
  }

  onResize() {
    if (!this.container || !this.camera || !this.renderer) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  destroy() {
    this.isActive = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.renderer && this.container) {
      this.container.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
    this.scene = null;
    this.camera = null;
    this.renderer = null;
  }
}
