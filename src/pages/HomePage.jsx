import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

function HomePage() {
  const steps = [
    {
      number: '01',
      title: 'Submit Requirements',
      description: 'Fill out our simple form with your project details, tech stack preferences, and timeline.'
    },
    {
      number: '02',
      title: 'Pay Advance',
      description: 'Confirm the scope and pay 50% advance to secure your project slot in our queue.'
    },
    {
      number: '03',
      title: 'We Build & Deploy',
      description: 'Our team develops your project with clean code, tests it thoroughly, and deploys it live.'
    },
    {
      number: '04',
      title: 'Get Deliverables',
      description: 'Receive source code, documentation, PPT, and 7-day support for any revisions needed.'
    }
  ];

  return (
    <>
      <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 relative overflow-hidden">
        <div className="max-w-4xl w-full text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              Build Your Final Year{' '}
              <span className="text-github-accent">Project</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-6 text-lg sm:text-xl text-github-text font-sans max-w-2xl mx-auto leading-relaxed"
          >
            Get a modern, deployed codebase with proper documentation. Fast, reliable, and professional.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/order">
              <button className="w-full sm:w-auto bg-github-accent text-black font-semibold rounded-md px-8 py-3 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-github-accent focus:ring-offset-2 focus:ring-offset-github-bg">
                Request Project
              </button>
            </Link>
            <Link to="/track">
              <button className="w-full sm:w-auto border border-github-border rounded-md px-8 py-3 text-github-text hover:bg-github-card hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-github-accent focus:ring-offset-2 focus:ring-offset-github-bg">
                Track Order
              </button>
            </Link>
          </motion.div>
        </div>

        <Canvas
          className="absolute top-10 right-0 w-[500px] h-[500px] hidden lg:block pointer-events-none"
          camera={{ position: [0, 0, 5], fov: 30 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
            <mesh>
              <icosahedronGeometry args={[1.5, 1]} />
              <MeshDistortMaterial
                color="#58a6ff"
                speed={2}
                distort={0.3}
                roughness={0.2}
                metalness={0.8}
                transparent
                opacity={0.4}
              />
            </mesh>
          </Float>
        </Canvas>
      </section>

      <section className="py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl text-center mt-24 mb-12 text-white"
        >
          How it works
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto px-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-github-card border border-github-border rounded-md p-6"
            >
              <span className="font-mono text-github-accent text-sm">{step.number}</span>
              <h3 className="font-heading text-lg text-white mt-2">{step.title}</h3>
              <p className="text-github-text text-sm mt-2">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;