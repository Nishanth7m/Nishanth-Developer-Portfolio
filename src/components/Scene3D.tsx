
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Text3D, Center } from "@react-three/drei";
import { motion } from "framer-motion-3d";

const FloatingGeometry = () => {
  return (
    <Float speed={1} rotationIntensity={1} floatIntensity={0.5}>
      <mesh position={[0, 0, 0]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          transparent
          opacity={0.8}
          wireframe
        />
      </mesh>
    </Float>
  );
};

const Scene3D = () => {
  return (
    <div className="w-full h-96 md:h-screen/2">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <FloatingGeometry />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
