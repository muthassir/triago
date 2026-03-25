import { BrowserRouter as Router, Routes, Route, Link, } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Import from './pages/Import'
import Export from './pages/Export'


function App() {

  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Navigation */}
       <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/importers" element={<Import />} />
          <Route path="/exporters" element={<Export />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
       <Footer />
      </div>
    </Router>
  )
}

export default App