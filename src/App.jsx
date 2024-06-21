
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Home from './home.jsx'
import A from './a'
import B from './b'
import C from './c'
import "react-quill/dist/quill.snow.css";
function App() {

  return (

      <div>
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/a" element={<A />} />
                <Route path="/b" element={<B />} />
                <Route path="/c" element={<C />} />
                <Route path="/c/:id" element={<C />} /> {/* 捕获所有其他路径 */}

            </Routes>
        </Router>
      </div>

  )
}

export default App
