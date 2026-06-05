import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";

function Spheres() {
  const group = useRef();

  useFrame(({ mouse }) => {
    group.current.rotation.y = mouse.x * 0.5;
    group.current.rotation.x = mouse.y * 0.5;
  });

  return (
    <group ref={group}>
      {Array.from({ length: 100 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.random() * 6 - 3,
            Math.random() * 6 - 3,
            Math.random() * 6 - 3,
          ]}
        >
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroBackground() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={1} />
      <Spheres />
      <Environment preset="sunset" />
    </Canvas>
  );
}