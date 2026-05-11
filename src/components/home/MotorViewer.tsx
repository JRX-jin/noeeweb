
import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Environment, ContactShadows, Float, PresentationControls } from '@react-three/drei';
import MotorModel from './MotorModel';
import { Maximize2, Minimize2, RotateCcw, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function LoadingPlaceholder() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm z-30">
      <Loader2 className="animate-spin text-noee-blue mb-4" size={32} />
      <span className="label-tech text-noee-slate-400">Initializing 3D Environment</span>
    </div>
  );
}

export default function MotorViewer() {
  return (
    <div className="relative w-full h-[400px] md:h-[550px] lg:h-[650px] bg-transparent group overflow-hidden">
      <Suspense fallback={<LoadingPlaceholder />}>
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 32 }}>
          {/* Enhanced lighting for dark matte surfaces */}
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={2} castShadow />
          <pointLight position={[-10, -5, -10]} intensity={0.5} color="#3b82f6" />
          <directionalLight position={[0, 5, 5]} intensity={1} />
          
          <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.5}>
            <MotorModel />
          </Float>

          <ContactShadows 
            resolution={1024} 
            scale={12} 
            position={[0, -2.8, 0]} 
            blur={2.5} 
            opacity={0.15} 
            far={10} 
            color="#000" 
          />
          
          <Environment preset="studio" />
        </Canvas>
      </Suspense>

      {/* Subtle branding label */}
      <div className="absolute top-12 right-12 text-[10px] uppercase tracking-[0.4em] text-noee-slate-400 font-bold border-r-2 border-noee-blue pr-6 py-1 select-none pointer-events-none">
        <span className="text-noee-slate-900">Propulsion Core</span><br />
        <span className="text-noee-blue opacity-60">High Density System</span>
      </div>
    </div>
  );
}
