// src/components/CarViewer.jsx
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stage, OrbitControls, useGLTF } from "@react-three/drei";
import ErrorBoundary from "./ErrorBoundary";

function CarModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.4} position={[0, -1, 0]} />;
}

export default function CarViewer({ modelUrl }) {
  if (!modelUrl) return <div className="text-yellow-400 text-center">No model URL available</div>;

  return (
    <div className="w-full h-[55vh] md:h-[70vh] mt-10 rounded-2xl overflow-hidden shadow-2xl">
      <ErrorBoundary>
        <Suspense fallback={<div className="animate-pulse text-gray-400">Loading 3D model…</div>}>
          <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            <Stage adjustCamera={false}>
              <CarModel url={modelUrl} />
            </Stage>
            <OrbitControls enablePan={false} autoRotate autoRotateSpeed={2.0} />
          </Canvas>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
