import * as THREE from '../node_modules/three/build/three.module.js';
// document.querySelector('.home-button').addEventListener('click', () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
// });


const homeButton = document.querySelector('.home-button');
const earthSection = document.querySelector('.earth-section');

// Проверяем, что элементы существуют, чтобы избежать ошибок
if (homeButton && earthSection) {
    homeButton.addEventListener('click', () => {
        // Магия плавной прокрутки к конкретному элементу
        earthSection.scrollIntoView({
            behavior: 'smooth', // Плавная анимация
            block: 'center'     // Размещаем секцию ровно по центру экрана
        });
    });
}


document.body.style.height = '300vh';
document.body.style.margin = '0';
document.body.style.overflowX = 'hidden'; // Убираем горизонтальный скролл

const scene = new THREE.Scene();
const spaceTexture = new THREE.TextureLoader().load('images/space.jpg');
scene.background = spaceTexture;

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xffffff, 0);
let targetCameraZ = 0; // Начальная цель для камеры

document.body.appendChild(renderer.domElement);


const ambientlight = new THREE.AmbientLight(0xffffff, 2.5);
scene.add(ambientlight);


const PLUTONTexture = new THREE.TextureLoader().load('images/pluton.jpg');
const geometry= new THREE.SphereGeometry(1, 32, 32);
const material = new THREE.MeshStandardMaterial(
    {
        map: PLUTONTexture
    }
)
const cube = new THREE.Mesh(geometry, material);
cube.position.z = -2;
cube.position.y = 0;
cube.position.x = 0;
scene.add(cube);



const neptuneTexture = new THREE.TextureLoader().load('images/neptun.jpg');
const neptunegeometry= new THREE.SphereGeometry(1, 32, 32);
const neptunematerial = new THREE.MeshStandardMaterial(
    {
        map: neptuneTexture
    }
)
const neptune = new THREE.Mesh(neptunegeometry, neptunematerial);
neptune.position.z = -10;
neptune.position.y = 0;
neptune.position.x = 0;
scene.add(neptune);


//Уран

const uranTexture = new THREE.TextureLoader().load('images/uran.jpg');
const urangeometry= new THREE.SphereGeometry(1, 32, 32);
const uranmaterial = new THREE.MeshStandardMaterial(  
    {
        map: uranTexture
    }
)

const uran = new THREE.Mesh(urangeometry, uranmaterial);
uran.position.z = -18;
uran.position.y = 0;
uran.position.x = 0;
scene.add(uran);


 
//Сатурн
const saturnTextuer = new THREE.TextureLoader().load('images/saturn.jpg');
const saturnGeometry = new THREE.SphereGeometry(1,32,32);
const saturnMaterial = new THREE.MeshStandardMaterial(
    {
        map:saturnTextuer
    }
)

const saturn = new THREE.Mesh(saturnGeometry, saturnMaterial);
saturn.position.z = -26;
saturn.position.x = 0;
saturn.rotation.x = Math.PI / 0.1;
scene.add(saturn);

//Кольца сатурна
const ringsGeometry = new THREE.RingGeometry( 1.3, 2.5, 64 );
const ringsMaterial = new THREE.MeshBasicMaterial( { color: 0xcfb085, side: THREE.DoubleSide } );
const rings = new THREE.Mesh( ringsGeometry, ringsMaterial );
rings.rotation.x = Math.PI / 2.1;
saturn.add(rings);


//Юпитер
const upiterTexture = new THREE.TextureLoader().load('images/upiter.jpg');
const upiterGeometry = new THREE.SphereGeometry(1,32,32);
const upiterMaterial = new THREE.MeshStandardMaterial(
    {
        map:upiterTexture
    }
);
const upiter = new THREE.Mesh(upiterGeometry,upiterMaterial);
upiter.position.z = -34;
upiter.position.x = 0;
scene.add(upiter);

//Maрс
const marsTexture = new THREE.TextureLoader().load('images/mars.jpg');
const marsGeomertry = new THREE.SphereGeometry(1,32,32);
const marsMaterial  = new THREE.MeshStandardMaterial({
    map: marsTexture
});

const mars = new THREE.Mesh(marsGeomertry,marsMaterial);
mars.position.z = -42;
mars.position.x = 0;
scene.add(mars);

//Земля
const earthTexture = new THREE.TextureLoader().load('images/01-3.jpg');
const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial(
    { map: earthTexture }
);
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
earth.position.z = -50;
earth.position.x = 0;
scene.add(earth);

//Венера

const veneraTexture = new THREE.TextureLoader().load('images/venera.jpg');
const veneraGeometry = new THREE.SphereGeometry(1,32,32);
const veneraMaterial  = new THREE.MeshStandardMaterial({
    map: veneraTexture
});

const venera = new THREE.Mesh(veneraGeometry,veneraMaterial);
venera.position.z = -58;
venera.position.x = 0;
scene.add(venera);

//Меркурий
const mercuryTexture = new THREE.TextureLoader().load('images/mercuriy.jpg');
const mercuryGeometry = new THREE.SphereGeometry(1,32,32);
const mercuryMaterial  = new THREE.MeshStandardMaterial({
    map: mercuryTexture
});

const mercury = new THREE.Mesh(mercuryGeometry, mercuryMaterial);
mercury.position.z = -66;
mercury.position.x = 0;
scene.add(mercury);



//SUN
const sunTexture = new THREE.TextureLoader().load('images/sun.jpg');
const sunGeometry = new THREE.SphereGeometry(3, 64, 64);
const sunMaterial = new THREE.MeshBasicMaterial({
    map: sunTexture
});
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
sun.position.z = -80;
scene.add(sun);


// const sunLight = new THREE.PointLight(0xffffff, 6, 800); // 200 - дальность света
// sunLight.decay = 6; // Мягкое затухание (1 вместо 2)
// sunLight.position.copy(sun.position);
// scene.add(sunLight);

// // Создаем полупрозрачную сферу чуть большего радиуса для эффекта свечения
// const glowGeometry = new THREE.SphereGeometry(3.8, 64, 64); // Радиус 3.8 (Само Солнце имеет радиус 3)
// const glowMaterial = new THREE.MeshBasicMaterial({
//     color: 0xffaa00,       // Оранжево-желтый цвет
//     transparent: true,     // Делаем материал прозрачным
//     opacity: 0.5           // Прозрачность (можно менять от 0.1 до 0.5 для настройки эффекта)
// });

// const sunGlow = new THREE.Mesh(glowGeometry, glowMaterial);
// // Привязываем сияние к координатам Солнца
// sunGlow.position.copy(sun.position); 
// scene.add(sunGlow);

// Создаём текстуру свечения программно (радиальный градиент)
const glowTexture = createGlowTexture();

// Создаём спрайт (всегда повёрнут к камере)
const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xffaa00,
        transparent: true,
        blending: THREE.AdditiveBlending, // Магия! Цвета складываются, создавая яркое свечение
        depthWrite: false // Чтобы свечение не перекрывало другие объекты
    })
);

// Размер свечения (можно менять)
sunGlow.scale.set(50, 50, 1); // 20x20 единиц

// Привязываем к Солнцу
sunGlow.position.copy(sun.position);
scene.add(sunGlow);

// Функция создания текстуры свечения
function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Создаём радиальный градиент
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');     // Центр - белый
    gradient.addColorStop(0.2, 'rgba(255, 200, 100, 0.8)'); // Жёлтый
    gradient.addColorStop(0.4, 'rgba(255, 150, 50, 0.4)');  // Оранжевый
    gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');       // Прозрачный край
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}




function addStar(){
    const geometry = new THREE.SphereGeometry(0.2, 10, 10);
    const material = new THREE.MeshBasicMaterial({color: 0xffffff});
    const star = new THREE.Mesh(geometry, material);

    const [x,y,z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(290));

    star.position.set(x,y,z);
    scene.add(star);
}

Array(800).fill().forEach(addStar);


function animate() {
    requestAnimationFrame(animate);


    // Список всех планет
 
    earth.rotation.y += 0.001;
    earth.rotation.x += 0.01;
    earth.rotation.y += 0.01;


    cube.rotation.y += 0.01;
    cube.rotation.x += 0.01;


    neptune.rotation.y += 0.01;
    neptune.rotation.x += 0.01;

    // uran.rotation.y += 0.01;
    uran.rotation.x += 0.01;

     saturn.rotation.y += 0.01;
     //saturn.rotation.x += 0.01;

    upiter.rotation.y += 0.01;  

    mars.rotation.y += 0.01;

    venera.rotation.y += 0.01;

    mercury.rotation.y += 0.01;

    // Каждый кадр камера пролетает 5% расстояния до своей цели.
    // // Это полностью убирает рывки!
    camera.position.z += (targetCameraZ - camera.position.z) * 0.5;




    renderer.render(scene,camera);
}
 animate();


 document.body.onscroll = handleScroll;

 function handleScroll(){
    // Считаем, сколько процентов страницы мы прокрутили (значение будет от 0 до 1)
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);

    if(cube.rotation.y> 0 && cube.rotation.x > 0){
        cube.rotation.y -= 0.01;
        cube.rotation.x -= 0.01;
    }

    if(camera.position.z > -1.4){
         cube.rotation.y = 0;
         cube.rotation.x = 0;
         if(earth.position.x > -0.8){
            earth.position.x -= 0.02;
         }
         
    }else{
        earth.position.x = 0;
    }

    // Умножаем наш процент (0...1) на конечную точку (-75)
    targetCameraZ = scrollPercent * -72; 
 }
