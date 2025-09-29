import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PointMaterial, Points } from '@react-three/drei'
import { motion } from 'framer-motion'

const NUM_POINTS = 300
const POINT_RADIUS = 1.6

function randomSpherePoint(radius: number) {
  const u = Math.random()
  const v = Math.random()
  const theta = 2 * Math.PI * u
  const phi = Math.acos(2 * v - 1)
  return [
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
  ]
}

const points = Array.from({ length: NUM_POINTS }, () => randomSpherePoint(POINT_RADIUS))

export const Hero3D: React.FC = () => {
  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[600px] md:min-h-[700px] rounded-3xl overflow-hidden"
      // warm-cream vertical gradient inspired by NanoBanana
      style={{
        background:
          'linear-gradient(180deg, rgba(255,250,240,0.98) 0%, rgba(255,247,234,0.98) 55%, rgba(255,244,217,0.98) 100%)',
      }}
    >
      {/* 3D canvas (transparent so the warm-cream background shows) */}
      <div className="absolute inset-0 z-10">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 65 }}
          gl={{ alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          {/* soft teal rim light to compliment banana accents */}
          <pointLight position={[5, 5, 5]} intensity={1.0} color="#00FFD8" />
          <Points limit={NUM_POINTS}>
            {points.map(([x, y, z], i) => (
              <PointMaterial
                key={i}
                // mostly neutral charcoal points, sprinkled banana + teal accents
                color={
                  i % 20 === 0 ? '#FFD400' : // banana accent (sparse)
                  i % 7 === 0 ? '#00FFD8' :   // teal accent (occasional)
                  '#374151'                   // charcoal neutral (majority)
                }
                size={0.11}
                sizeAttenuation
                transparent
                depthWrite={false}
                // position needs to be passed via child prop if using latest drei; keep it here
                position={[x, y, z]}
              />
            ))}
          </Points>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.8}
            // limit how far the user can rotate for consistent visual framing
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
          />
        </Canvas>
      </div>

      {/* Foreground content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold font-[Montserrat,Inter,sans-serif] mb-6 leading-tight">
            <span
              className="bg-clip-text text-transparent bg-gradient-to-r"
              style={{ backgroundImage: 'linear-gradient(90deg,#FFD400 0%, #FFB84D 40%, #00FFD8 100%)' }}
            >
              Transforming Data
            </span>
            <br />
            <span className="text-[#0f1724]">Into Insights</span>
          </h1>

          <p className="text-lg md:text-xl text-[#374151] mb-8 max-w-2xl mx-auto font-[Inter,sans-serif] leading-relaxed">
            Specializing in AI-driven analytics solutions that empower businesses to make data-informed
            decisions.
          </p>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href="#portfolio"
            className="inline-block px-8 py-4 bg-[#FFD400] text-[#0f1724] font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
            aria-label="Explore my work"
          >
            Explore My Work
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
