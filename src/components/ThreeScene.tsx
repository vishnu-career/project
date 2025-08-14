import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const ThreeScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const birdRef = useRef<THREE.Group | null>(null);
  const wingsRef = useRef<THREE.Group | null>(null);
  const floatingObjectsRef = useRef<THREE.Group[]>([]);
  const animationRef = useRef<number | null>(null);
  const scrollRef = useRef<number>(0);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 5);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Create 3D Bird
    const createBird = () => {
      const bird = new THREE.Group();
      
      // Bird body
      const bodyGeometry = new THREE.SphereGeometry(1, 32, 32);
      const bodyMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x4f46e5,
        shininess: 100 
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.scale.set(0.6, 0.8, 1.2);
      body.castShadow = true;
      bird.add(body);

      // Bird head
      const headGeometry = new THREE.SphereGeometry(0.5, 32, 32);
      const headMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x6366f1,
        shininess: 100 
      });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.set(0, 0.6, 0.8);
      head.castShadow = true;
      bird.add(head);

      // Beak
      const beakGeometry = new THREE.ConeGeometry(0.1, 0.4, 8);
      const beakMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 });
      const beak = new THREE.Mesh(beakGeometry, beakMaterial);
      beak.position.set(0, 0.5, 1.2);
      beak.rotation.x = Math.PI / 2;
      bird.add(beak);

      // Eyes
      const eyeGeometry = new THREE.SphereGeometry(0.1, 16, 16);
      const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
      
      const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
      leftEye.position.set(-0.2, 0.7, 1.1);
      bird.add(leftEye);
      
      const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
      rightEye.position.set(0.2, 0.7, 1.1);
      bird.add(rightEye);

      // Wings
      const wings = new THREE.Group();
      
      const wingGeometry = new THREE.SphereGeometry(1, 32, 32);
      const wingMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x3730a3,
        transparent: true,
        opacity: 0.9 
      });
      
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
      leftWing.position.set(-0.8, 0, 0);
      leftWing.scale.set(0.3, 1.2, 0.1);
      leftWing.rotation.z = -0.3;
      wings.add(leftWing);
      
      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
      rightWing.position.set(0.8, 0, 0);
      rightWing.scale.set(0.3, 1.2, 0.1);
      rightWing.rotation.z = 0.3;
      wings.add(rightWing);
      
      bird.add(wings);
      wingsRef.current = wings;

      // Tail
      const tailGeometry = new THREE.ConeGeometry(0.2, 1, 8);
      const tailMaterial = new THREE.MeshPhongMaterial({ color: 0x312e81 });
      const tail = new THREE.Mesh(tailGeometry, tailMaterial);
      tail.position.set(0, 0, -1.5);
      tail.rotation.x = Math.PI / 2;
      bird.add(tail);

      return bird;
    };

    const bird = createBird();
    bird.position.set(2, 0, 0);
    bird.rotation.y = -Math.PI / 4;
    scene.add(bird);
    birdRef.current = bird;

    // Create floating 3D objects
    const createFloatingObjects = () => {
      const objects: THREE.Group[] = [];
      
      // Create various 3D shapes
      const shapes = [
        // Floating cubes
        () => {
          const geometry = new THREE.BoxGeometry(0.3, 0.3, 0.3);
          const material = new THREE.MeshPhongMaterial({ 
            color: 0x60a5fa,
            transparent: true,
            opacity: 0.7
          });
          return new THREE.Mesh(geometry, material);
        },
        // Floating spheres
        () => {
          const geometry = new THREE.SphereGeometry(0.2, 16, 16);
          const material = new THREE.MeshPhongMaterial({ 
            color: 0xa855f7,
            transparent: true,
            opacity: 0.6
          });
          return new THREE.Mesh(geometry, material);
        },
        // Floating pyramids
        () => {
          const geometry = new THREE.ConeGeometry(0.2, 0.4, 8);
          const material = new THREE.MeshPhongMaterial({ 
            color: 0xf59e0b,
            transparent: true,
            opacity: 0.8
          });
          return new THREE.Mesh(geometry, material);
        },
        // Floating toruses
        () => {
          const geometry = new THREE.TorusGeometry(0.2, 0.08, 8, 16);
          const material = new THREE.MeshPhongMaterial({ 
            color: 0x10b981,
            transparent: true,
            opacity: 0.7
          });
          return new THREE.Mesh(geometry, material);
        },
        // Floating octahedrons
        () => {
          const geometry = new THREE.OctahedronGeometry(0.25);
          const material = new THREE.MeshPhongMaterial({ 
            color: 0xef4444,
            transparent: true,
            opacity: 0.6
          });
          return new THREE.Mesh(geometry, material);
        }
      ];
      
      // Create 20 floating objects
      for (let i = 0; i < 20; i++) {
        const group = new THREE.Group();
        const shapeCreator = shapes[i % shapes.length];
        const mesh = shapeCreator();
        
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        group.add(mesh);
        
        // Random positioning
        group.position.set(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 10
        );
        
        // Random rotation
        group.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );
        
        // Store initial position and rotation for animation
        group.userData = {
          initialPosition: group.position.clone(),
          initialRotation: group.rotation.clone(),
          speed: 0.5 + Math.random() * 1.5,
          amplitude: 1 + Math.random() * 2,
          phase: Math.random() * Math.PI * 2
        };
        
        scene.add(group);
        objects.push(group);
      }
      
      return objects;
    };

    const floatingObjects = createFloatingObjects();
    floatingObjectsRef.current = floatingObjects;

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.016;
      
      if (birdRef.current && wingsRef.current) {
        const scroll = scrollRef.current;
        const sections = 4; // Number of sections
        const sectionProgress = (scroll % (1 / sections)) * sections;
        const currentSection = Math.floor(scroll * sections);
        
        // Base floating animation
        birdRef.current.position.y = Math.sin(time * 2) * 0.3;
        
        // Wing flapping
        const wingFlap = Math.sin(time * 8) * 0.5;
        wingsRef.current.rotation.y = wingFlap;
        
        // Section-specific animations
        switch (currentSection) {
          case 0: // Hero section
            birdRef.current.rotation.y = -Math.PI / 4 + Math.sin(time) * 0.2;
            birdRef.current.position.x = 2 + Math.cos(time * 0.5) * 0.5;
            break;
            
          case 1: // Features section
            birdRef.current.rotation.z = Math.sin(time * 1.5) * 0.3;
            birdRef.current.position.x = 1.5 + sectionProgress * 1.5;
            break;
            
          case 2: // Community section
            birdRef.current.rotation.y = -Math.PI / 2 + Math.sin(time * 2) * 0.4;
            birdRef.current.position.x = 3 - sectionProgress * 2;
            break;
            
          case 3: // Testimonials section
            birdRef.current.rotation.x = Math.sin(time * 1.2) * 0.2;
            birdRef.current.position.z = Math.sin(time) * 0.8;
            break;
        }
        
        // Smooth camera following
        const targetCameraY = -scroll * 2;
        camera.position.y += (targetCameraY - camera.position.y) * 0.1;
        
        // Dynamic bird scale based on scroll
        const scale = 1 + Math.sin(scroll * Math.PI * 2) * 0.2;
        birdRef.current.scale.setScalar(scale);
      }
      
      // Animate floating objects
      floatingObjectsRef.current.forEach((obj, index) => {
        const userData = obj.userData;
        const scrollOffset = scrollRef.current * 10;
        
        // Floating animation
        obj.position.y = userData.initialPosition.y + 
          Math.sin(time * userData.speed + userData.phase) * userData.amplitude + 
          scrollOffset;
        
        // Rotation animation
        obj.rotation.x = userData.initialRotation.x + time * 0.5;
        obj.rotation.y = userData.initialRotation.y + time * 0.3;
        obj.rotation.z = userData.initialRotation.z + time * 0.7;
        
        // Horizontal drift based on scroll
        obj.position.x = userData.initialPosition.x + 
          Math.sin(time * 0.2 + index) * 0.5 +
          Math.sin(scrollRef.current * Math.PI * 2 + index) * 2;
        
        // Depth movement
        obj.position.z = userData.initialPosition.z + 
          Math.cos(time * 0.3 + index) * 0.8;
        
        // Scale pulsing
        const pulseScale = 1 + Math.sin(time * 2 + index) * 0.1;
        obj.scale.setScalar(pulseScale);
        
        // Opacity changes based on distance from camera
        const distance = obj.position.distanceTo(camera.position);
        const opacity = Math.max(0.2, Math.min(0.8, 1 - distance / 15));
        
        obj.children.forEach(child => {
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhongMaterial) {
            child.material.opacity = opacity;
          }
        });
      });
      
      if (rendererRef.current && cameraRef.current) {
        rendererRef.current.render(scene, cameraRef.current);
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();

    // Handle scroll
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = scrollTop / documentHeight;
    };

    window.addEventListener('scroll', handleScroll);

    // Handle resize
    const handleResize = () => {
      if (cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = window.innerWidth / window.innerHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
      
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }} />;
};

export default ThreeScene;