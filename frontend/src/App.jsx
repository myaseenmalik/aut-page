import SingUP from './SingUP'
import Login from './login'
import Home from './home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SingUP />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
