import * as THREE from './libs/three.module.js';
import { OrbitControls } from './libs/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x3d2817);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.8, 4.5);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x3d2817);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableZoom = true;
controls.minDistance = 2;
controls.maxDistance = 10;
controls.target.set(0, 0, 0);
controls.update();

const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xdeb887, roughness: 0.75, metalness: 0.05 });
const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.85, metalness: 0.0 });
const ceilingMaterial = new THREE.MeshStandardMaterial({ color: 0xe8d4b0, roughness: 0.8, metalness: 0.0 });

const roomSize = 4;
const half = roomSize / 2;

const floor = new THREE.Mesh(new THREE.PlaneGeometry(roomSize, roomSize), floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -half;
scene.add(floor);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(roomSize, roomSize), ceilingMaterial);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.y = half;
scene.add(ceiling);

const backWall = new THREE.Mesh(new THREE.PlaneGeometry(roomSize, roomSize), wallMaterial);
backWall.position.z = -half;
scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(roomSize, roomSize), wallMaterial);
leftWall.position.x = -half;
leftWall.rotation.y = Math.PI / 2;
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(roomSize, roomSize), wallMaterial);
rightWall.position.x = half;
rightWall.rotation.y = -Math.PI / 2;
scene.add(rightWall);

// 벽에 그림 추가 (뒷벽)
const picture = new THREE.Mesh(
  new THREE.BoxGeometry(0.6, 0.5, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.6, metalness: 0.0 })
);
picture.position.set(-0.8, 0.8, -1.95);
scene.add(picture);

// 그림 안의 내용 (다른 색상)
const pictureContent = new THREE.Mesh(
  new THREE.BoxGeometry(0.5, 0.4, 0.04),
  new THREE.MeshStandardMaterial({ color: 0xdad5a3, roughness: 0.4, metalness: 0.0 })
);
pictureContent.position.set(-0.8, 0.8, -1.93);
scene.add(pictureContent);

// 앞면은 제거하여 내부가 노출되도록 합니다.

const bedMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.6, metalness: 0.1 });
const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 1.8), bedMaterial);
bedFrame.position.set(-1.2, -0.6, -0.5);
scene.add(bedFrame);

const bedsheet = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 1.6), new THREE.MeshStandardMaterial({ color: 0xf5deb3, roughness: 0.8, metalness: 0.0 }));
bedsheet.position.set(-1.2, -0.2, -0.5);
scene.add(bedsheet);

// 베개를 구 형태로 변경 (더 자연스러움)
const pillow = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xf0e68c, roughness: 0.7, metalness: 0.0 })
);
pillow.position.set(-1.2, 0.05, -0.8);
scene.add(pillow);

// 베개 2개 추가
const pillow2 = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 16, 16),
  new THREE.MeshStandardMaterial({ color: 0xffe4b5, roughness: 0.7, metalness: 0.0 })
);
pillow2.position.set(-1.0, 0.0, -0.75);
scene.add(pillow2);

const chairMaterial = new THREE.MeshStandardMaterial({ color: 0x8b6914, roughness: 0.65, metalness: 0.08 });
const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.4), chairMaterial);
chairSeat.position.set(1.0, -0.95, 0.2);
scene.add(chairSeat);

const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.08), chairMaterial);
chairBack.position.set(1.0, -0.55, -0.05);
scene.add(chairBack);

// 의자 다리 추가 (원통)
const chairLegGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.8, 12);
const chairLeg1 = new THREE.Mesh(chairLegGeometry, chairMaterial);
chairLeg1.position.set(0.8, -1.3, 0.05);
scene.add(chairLeg1);

const chairLeg2 = new THREE.Mesh(chairLegGeometry, chairMaterial);
chairLeg2.position.set(1.2, -1.3, 0.05);
scene.add(chairLeg2);

const chairLeg3 = new THREE.Mesh(chairLegGeometry, chairMaterial);
chairLeg3.position.set(0.8, -1.3, 0.35);
scene.add(chairLeg3);

const chairLeg4 = new THREE.Mesh(chairLegGeometry, chairMaterial);
chairLeg4.position.set(1.2, -1.3, 0.35);
scene.add(chairLeg4);

const tableMaterial = new THREE.MeshStandardMaterial({ color: 0xa0522d, roughness: 0.6, metalness: 0.1 });
const table = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.6), tableMaterial);
table.position.set(0.8, -0.8, 1.0);
scene.add(table);

// 테이블 다리를 원통으로 변경 (더 자연스러움)
const tableLegMaterial = new THREE.MeshStandardMaterial({ color: 0x654321, roughness: 0.7, metalness: 0.05 });
const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 16), tableLegMaterial);
tableLeg.position.set(0.8, -1.2, 1.0);
scene.add(tableLeg);

// 테이블 위 다양한 오브젝트 추가
const book = new THREE.Mesh(
  new THREE.BoxGeometry(0.15, 0.08, 0.2),
  new THREE.MeshStandardMaterial({ color: 0xcd5c5c, roughness: 0.4, metalness: 0.0 })
);
book.position.set(0.65, -0.65, 1.1);
book.rotation.z = 0.3;
scene.add(book);

// 유리잔 (원통으로 표현)
const glassGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.15, 16);
const glassMaterial = new THREE.MeshStandardMaterial({ color: 0x87ceeb, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.6 });
const glass = new THREE.Mesh(glassGeometry, glassMaterial);
glass.position.set(0.95, -0.68, 0.9);
scene.add(glass);

// 꽃병 (구로 표현, 폭을 좀 넓게)
const vase = new THREE.Mesh(
  new THREE.ConeGeometry(0.08, 0.2, 16),
  new THREE.MeshStandardMaterial({ color: 0xffe4b5, roughness: 0.5, metalness: 0.1 })
);
vase.position.set(1.0, -0.7, 1.1);
scene.add(vase);

const ambientLight = new THREE.AmbientLight(0xf4a460, 0.25);
scene.add(ambientLight);

const centerLight = new THREE.PointLight(0xffa500, 1.3, 10, 2);
centerLight.position.set(0, 1.6, 0);
scene.add(centerLight);

const centerLightBulb = new THREE.Mesh(
  new THREE.SphereGeometry(0.08, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffa500 })
);
centerLightBulb.position.copy(centerLight.position);
scene.add(centerLightBulb);

const spotLight = new THREE.SpotLight(0xffa500, 1.0, 12, Math.PI / 4, 0.3, 1);
spotLight.position.set(0, 3.5, 2.5);
spotLight.target.position.set(0, 0, 0);
scene.add(spotLight);
scene.add(spotLight.target);

const spotLight2 = new THREE.SpotLight(0xffd700, 0.6, 10, Math.PI / 5, 0.4, 1);
spotLight2.position.set(-1.8, 3.0, -1.5);
spotLight2.target.position.set(-1.2, -0.5, -0.5);
scene.add(spotLight2);
scene.add(spotLight2.target);

const roomEdges = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(roomSize, roomSize, roomSize)),
  new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.12, transparent: true })
);
scene.add(roomEdges);

window.addEventListener('resize', onResize);
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

function animate() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();
