import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./pages/Home.jsx"
import Auth from "./pages/Auth.jsx"
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useToken from "./hooks/useToken.js";
import Navbar from "./components/Navbar.jsx";
import Modal from "./components/Modal.jsx";
import { useSelector } from "react-redux";

function App() {
  const [token] = useToken()
  console.log(token, "token")
 const { modal } = useSelector(state => state.modal);
  return (
    <div >
    <BrowserRouter>
    {token?.token && <Navbar/>}
    {modal &&  <Modal/>}
      <Routes>
          <Route
            path="/"
            element={!token?.token ? <Link to="/auth" /> : <Home />}
          />
        <Route path="/auth" element={<Auth/>}/>
       
        <Route/>
      </Routes>
    </BrowserRouter>
    <ToastContainer/>
    </div>
  );
}

export default App;
