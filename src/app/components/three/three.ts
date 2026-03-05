import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild
} from '@angular/core';

import * as THREE from 'three';

@Component({
  selector: 'app-three-background',
  templateUrl: './three.html',
  styleUrls: ['./three.css']
})
export class ThreeBackgroundComponent implements AfterViewInit {

  @ViewChild('canvas3d', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit(): void {
    this.initScene();
  }

  initScene(): void {

    const canvas = this.canvasRef.nativeElement;

    // ===== ESCENA =====
    const scene = new THREE.Scene();

    // ===== CÁMARA =====
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1100
    );

    camera.position.set(0, 0, 0.1);

    // ===== RENDERER =====
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // ===== CARGAR IMAGEN 360 =====
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    loader.load(
      'https://png.pngtree.com/background/20230519/original/pngtree-this-is-a-360-degree-virtual-tour-inside-of-a-building-picture-image_2666411.jpg',

      (texture) => {

        const geometry = new THREE.SphereGeometry(500, 60, 40);
        geometry.scale(-1, 1, 1); // invertir esfera

        const material = new THREE.MeshBasicMaterial({
          map: texture
        });

        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

      },

      undefined,

      (error) => {
        console.error('Error cargando textura 360:', error);
      }
    );

    // ===== CONTROL CON MOUSE =====
    let lon = 0;
    let lat = 0;

    let targetLon = 0;
    let targetLat = 0;

    document.addEventListener('mousemove', (event) => {

      targetLon = (event.clientX / window.innerWidth) * 360 - 180;
      targetLat = (event.clientY / window.innerHeight) * 180 - 90;

    });

    // ===== ANIMACIÓN =====
    const animate = () => {

      requestAnimationFrame(animate);

      // Suavizado
      lon += (targetLon - lon) * 0.05;
      lat += (targetLat - lat) * 0.05;

      lat = Math.max(-85, Math.min(85, lat));

      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);

      const x = 500 * Math.sin(phi) * Math.cos(theta);
      const y = 500 * Math.cos(phi);
      const z = 500 * Math.sin(phi) * Math.sin(theta);

      camera.lookAt(x, y, z);

      renderer.render(scene, camera);
    };

    animate();

    // ===== RESPONSIVE =====
    window.addEventListener('resize', () => {

      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(window.innerWidth, window.innerHeight);

    });

  }
}