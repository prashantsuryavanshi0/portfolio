import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

function Floating() {
  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
        <mesh position={[-1.2, 0.2, 0]}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial roughness={0.25} metalness={0.75} />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={1} floatIntensity={1.2}>
        <mesh position={[1.1, -0.15, -0.6]}>
          <torusKnotGeometry args={[0.55, 0.18, 140, 12]} />
          <meshStandardMaterial roughness={0.3} metalness={0.7} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} />
        <Environment preset="city" />
        <Floating />
      </Canvas>
    </div>
  );
}