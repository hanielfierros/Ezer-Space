/* =============================================
   EBEN EZER AVIATION - ENTRY ANIMATION
   Photorealistic Earth (Three.js) + centered elegant small logo
   Max 4 seconds, high quality, smooth on mobile & desktop
   Adapted from reference Tierra_Fotorrealista_ThreeJS.html
   ============================================= */

(function() {
  const ENTRY_DURATION = 3950; // under 4s

  window.initEntryEarth = function() {
    const canvas = document.getElementById('earth-entry');
    const overlay = document.getElementById('entry-overlay');
    const logo = document.getElementById('entry-logo');
    if (!canvas || !overlay || typeof THREE === 'undefined') {
      // graceful fallback
      setTimeout(() => {
        if (overlay) overlay.classList.add('fade-out');
        setTimeout(() => overlay && overlay.remove(), 820);
      }, 1200);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      6000
    );
    camera.position.set(0, 18, 118);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    // Lights (photoreal NASA style)
    const ambient = new THREE.AmbientLight(0x555a66, 0.65);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 2.35);
    sun.position.set(180, 65, 140);
    scene.add(sun);

    // Dense elegant stars
    const starsGeo = new THREE.BufferGeometry();
    const verts = [];
    for (let i = 0; i < 18500; i++) {
      verts.push((Math.random() - 0.5) * 5800);
      verts.push((Math.random() - 0.5) * 5800);
      verts.push((Math.random() - 0.5) * 5800);
    }
    starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const stars = new THREE.Points(
      starsGeo,
      new THREE.PointsMaterial({ size: 1.35, color: 0xe8f4ff, transparent: true, opacity: 0.82 })
    );
    scene.add(stars);

    const loader = new THREE.TextureLoader();

    // High quality textures from stable threejs (photoreal)
    const earthMap = loader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
    const bumpMap  = loader.load('https://threejs.org/examples/textures/planets/earth_bump_2048.jpg');
    const specMap  = loader.load('https://threejs.org/examples/textures/planets/earth_specular_2048.jpg');
    const cloudsMap = loader.load('https://threejs.org/examples/textures/planets/earth_clouds_1024.png');

    // Earth
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(62, 96, 96),
      new THREE.MeshPhongMaterial({
        map: earthMap,
        bumpMap: bumpMap,
        bumpScale: 1.15,
        specularMap: specMap,
        specular: new THREE.Color(0x222222),
        shininess: 16
      })
    );
    scene.add(earth);

    // Clouds layer
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(63.3, 96, 96),
      new THREE.MeshLambertMaterial({
        map: cloudsMap,
        transparent: true,
        opacity: 0.78
      })
    );
    scene.add(clouds);

    // Thin atmospheric halo (NASA feel)
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(66.5, 96, 96),
      new THREE.MeshBasicMaterial({
        color: 0x66ccff,
        transparent: true,
        opacity: 0.065,
        side: THREE.BackSide
      })
    );
    scene.add(atmosphere);

    // Subtle slow rotation (photoreal, elegant)
    let startTime = Date.now();
    let finished = false;

    function animate() {
      if (finished) return;
      requestAnimationFrame(animate);

      const t = (Date.now() - startTime) / 1000;

      earth.rotation.y = t * 0.062;
      clouds.rotation.y = t * 0.083;
      atmosphere.rotation.y = t * 0.032;

      // very gentle bob for premium feel
      const bob = Math.sin(t * 0.7) * 0.7;
      camera.position.y = 18 + bob * 0.035;
      camera.lookAt(0, 6, 0);

      renderer.render(scene, camera);

      // Auto finish after ~4s with elegant fade
      if (t > (ENTRY_DURATION / 1000) && !finished) {
        finished = true;
        overlay.classList.add('fade-out');
        setTimeout(() => {
          overlay.remove();
          // Start main site subtle animations if needed
          if (window.startMainSiteAnimations) window.startMainSiteAnimations();
        }, 860);
      }
    }

    animate();

    // Resize handler (mobile/desktop fluid)
    function onResize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);

    // Small logo is already absolutely centered in HTML (eea-logo.png)
    // Optional: tiny interactive tilt on desktop only
    if (window.innerWidth > 820) {
      const rect = canvas.getBoundingClientRect();
      canvas.addEventListener('mousemove', (e) => {
        if (finished) return;
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;
        earth.rotation.y += cx * 0.0006;
        clouds.rotation.y += cx * 0.0007;
        camera.position.x = cx * 6;
        camera.lookAt(0, 6 + cy * 2, 0);
      });
      canvas.addEventListener('mouseleave', () => {
        if (finished) return;
        camera.position.x = 0;
        camera.position.y = 18;
        camera.lookAt(0, 6, 0);
      });
    }

    // Ensure clean on unload
    window.addEventListener('beforeunload', () => {
      window.removeEventListener('resize', onResize);
    });
  };
})();