import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stage } from "@react-three/drei";

const ModelLoader = ({ url }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
};

const ApiModelHero = () => {
  const [modelUrl, setModelUrl] = useState(null);

  useEffect(() => {
    async function fetchModel() {
      const resp = await fetch("https://api.example.com/3dmodels?search=lamborghini");
      const data = await resp.json();
      // assume data.model_urls.glb is URL to glb file
      setModelUrl(data.model_urls.glb);
    }
    fetchModel();
  }, []);

  if (!modelUrl) return <div>Loading 3D model…</div>;

  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      <Stage>
        <ModelLoader url={modelUrl} />
      </Stage>
      <OrbitControls enableZoom enablePan={false} />
    </Canvas>
  );
};

export default ApiModelHero;
