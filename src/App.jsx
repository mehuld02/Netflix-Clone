import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Main from './components/Main'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import Swipper from './components/Swipper'
import Card from './components/Card'
import Email from './components/Email'
import SignIn from './components/Signin'

function App() {
  const [showSignIn, setShowSignIn] = useState(false)

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Main openSignIn={() => setShowSignIn(true)} />
              <Swipper />
              <Card />
              <FAQ />
              <Email />
              <Footer />
            </>
          }
        />
        <Route path="/signin" element={<SignIn />} />
      </Routes>

      {showSignIn && (
        <div className="modal-overlay">
          <div className="modal">
            <SignIn onClose={() => setShowSignIn(false)} />
          </div>
        </div>
      )}
    </Router>
  )
}

export default App
