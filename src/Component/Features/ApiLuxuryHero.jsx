// ApiLuxuryHero.jsx
import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls, Stage } from "@react-three/drei";

const ModelLoader = ({ url }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
};

const luxuryCars = [
  { name: "Lamborghini", modelApi: "https://api.example.com/3dmodels?search=lamborghini" },
  { name: "Ferrari", modelApi: "https://api.example.com/3dmodels?search=ferrari" },
  { name: "Porsche", modelApi: "https://api.example.com/3dmodels?search=porsche" },
  { name: "McLaren", modelApi: "https://api.example.com/3dmodels?search=mclaren" },
];

const ApiLuxuryHero = () => {
  const [selectedCar, setSelectedCar] = useState(luxuryCars[0]);
  const [modelUrl, setModelUrl] = useState(null);

  useEffect(() => {
    async function fetchModel() {
      const resp = await fetch(selectedCar.modelApi);
      const data = await resp.json();
      setModelUrl(data.model_urls.glb); // assuming API returns glb URL
    }
    fetchModel();
  }, [selectedCar]);

  return (
    <section className="w-full min-h-screen relative flex flex-col items-center justify-center bg-black text-white">
      {/* Brand Selector */}
      <div className="flex space-x-4 mb-6">
        {luxuryCars.map((car) => (
          <button
            key={car.name}
            onClick={() => setSelectedCar(car)}
            className={`px-4 py-2 rounded-full font-semibold ${
              selectedCar.name === car.name
                ? "bg-yellow-500 text-black"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            } transition-all`}
          >
            {car.name}
          </button>
        ))}
      </div>

      {/* 3D Model */}
      {modelUrl ? (
        <Canvas camera={{ position: [0, 1, 5], fov: 50 }} className="w-full h-[500px] md:h-[700px]">
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
          <Stage>
            <ModelLoader url={modelUrl} />
          </Stage>
          <OrbitControls enableZoom enablePan={false} />
        </Canvas>
      ) : (
        <div className="text-xl animate-pulse">Loading 3D model…</div>
      )}

      {/* Tagline */}
      <h1 className="mt-6 text-4xl md:text-6xl font-orbitron text-yellow-400 drop-shadow-[0_0_20px_rgba(255,255,0,0.8)]">
        Experience {selectedCar.name} Luxury
      </h1>
      <p className="mt-2 text-gray-300 max-w-2xl text-center">
        The ultimate fusion of design, speed, and technology. Command the road like never before.
      </p>
    </section>
  );
};

export default ApiLuxuryHero;
