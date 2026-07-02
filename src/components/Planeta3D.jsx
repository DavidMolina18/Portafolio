import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, useGLTF } from '@react-three/drei';

const Model = () => {
  const { scene } = useGLTF('/planeta.glb'); 
  
  // Ajusta la escala (scale) o posición (position={[x,y,z]}) si tu modelo es muy grande o pequeño
  return <primitive object={scene} scale={2} position={[0, 0, 0]} />;
};

// 2. El Contenedor del Canvas
const Planeta3D = () => {
  return (
    <div style={{ width: '100%', height: '350px', cursor: 'grab' }}>
      {/* El Canvas es la "ventana" a nuestro mundo 3D */}
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        
        {/* Iluminación básica del espacio */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 10]} intensity={2}  /> {/* Luz morada neón */}
        <directionalLight position={[-10, -10, -10]} intensity={1} /> {/* Luz azul sutil */}

        {/* Suspense evita que la página colapse mientras pesa/carga el modelo 3D */}
        <Suspense fallback={null}>
          
          {/* Float crea la ilusión de gravedad cero y respiración */}
          <Float
            speed={2} // Velocidad de flotación
            rotationIntensity={0.5} // Qué tanto gira al flotar
            floatIntensity={1.5} // Qué tanto sube y baja
          >
            <Model />
          </Float>

        </Suspense>

        {/* Permite al usuario interactuar y girar al astronauta con el mouse */}
        <OrbitControls 
          enableZoom={false} // Evitamos que hagan scroll dentro del 3D y se pierdan
          autoRotate 
          autoRotateSpeed={0.5} // Gira muy lentamente por sí solo
        />
      </Canvas>
    </div>
  );
};

// Pre-cargamos el modelo para que aparezca instantáneamente
useGLTF.preload('/planeta.glb');

export default Planeta3D;