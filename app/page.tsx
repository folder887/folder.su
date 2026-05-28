import dynamic from 'next/dynamic'

const ShaderCanvas = dynamic(() => import('@/components/ShaderCanvas'), { ssr: false })
const ServiceHub   = dynamic(() => import('@/components/ServiceHub'),   { ssr: false })

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <ShaderCanvas />
      <ServiceHub />
    </main>
  )
}
