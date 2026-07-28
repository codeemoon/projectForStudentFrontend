import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei';

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <sphereGeometry args={[1, 100, 100]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            speed={2}
            distort={0.4}
            transparent
            opacity={0.9}
            wireframe={false}
          />
        </mesh>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.3} />
    </Canvas>
  );
}