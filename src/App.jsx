import Admissions from './components/Admissions'
import CbcOverview from './components/CbcOverview'
import Fees from './components/Fees'
import Footer from './components/Footer'
import GradeLevels from './components/GradeLevels'
import Header from './components/Header'
import Hero from './components/Hero'
import Testimonials from './components/Testimonials'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CbcOverview />
        <GradeLevels />
        <Admissions />
        <Fees />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
