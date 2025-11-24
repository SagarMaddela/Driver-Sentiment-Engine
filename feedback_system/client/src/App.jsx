
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from './pages/Homepage';
import AdminHome from './pages/AdminHome';
function App() {


  return (
    <>
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path='/home' element={<HomePage/>}/>
        <Route path ='/admin-home' element={<AdminHome/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
