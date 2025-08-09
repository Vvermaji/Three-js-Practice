import * as THREE from 'three'
import { Wireframe } from 'three/examples/jsm/Addons.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import* as dat from 'lil-gui'

/**
 * Base
 */



//texture

const textureLoader = new THREE.TextureLoader()
const cubeTextureLoader = new THREE.CubeTextureLoader()

const doorColorTexture = textureLoader.load('/textures/door/color.jpg')
const doorAlphaTexture = textureLoader.load('/textures/door/alpha.jpg')
const doorAmbeintOcclusionTexture = textureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeightTexture = textureLoader.load('/textures/door/height.jpg')
const doorMetalnessTexture = textureLoader.load('/textures/door/metalness.jpg')
const doorNormalTexture = textureLoader.load('/textures/door/normal.jpg')
const doorRoughnessTexture = textureLoader.load('/textures/door/roughness.jpg')
const mapcapTexture = textureLoader.load('/textures/matcaps/1.png')
const mapcapTexture_1 = textureLoader.load('/textures/matcaps/2.png')
const gradiantTexture = textureLoader.load('/textures/gradients/5.jpg')
gradiantTexture.minFilter = THREE.NearestFilter
gradiantTexture.magFilter = THREE.NearestFilter
gradiantTexture.generateMipmaps = false

const environmentMapTexture  = cubeTextureLoader.load([
    '/textures/environmentMap/px.png',
    '/textures/environmentMap/nx.png',
    '/textures/environmentMap/py.png',
    '/textures/environmentMap/ny.png',
    '/textures/environmentMap/pz.png',
    '/textures/environmentMap/nz.png'
])

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

const material = new THREE.MeshStandardMaterial()
material.metalness = 0.7
material.roughness = 0.2
material.envMap = environmentMapTexture

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5,16,16),material
)
const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1,1),material
)
const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3,0.2,16,32),material
)
plane.position.x = -1.5
torus.position.x = 1.5
scene.add(sphere,plane,torus)

//gui
const gui = new dat.GUI()
gui.add(material , 'metalness').min(0).max(1).step(0.0001)
gui.add(material , 'roughness').min(0).max(1).step(0.0001)

// light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(2, 2, 2);
scene.add(directionalLight);


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()
    sphere.rotation.y = 0.5 * elapsedTime
    plane.rotation.y = 0.5 * elapsedTime
    torus.rotation.y = 0.5 * elapsedTime
    sphere.rotation.x = 0.5 * elapsedTime
    plane.rotation.x = 0.5 * elapsedTime
    torus.rotation.x = 0.5 * elapsedTime



    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()