import { Routes, Route } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import ViewTours from "./pages/ViewTours";
import AddTour from "./pages/AddTour";
import DeleteTour from "./pages/DeleteTour";
import UpdateTour from "./pages/UpdateTour";


const App = () => {
  return (
    <>
      <h1>Travel Tours App</h1>
      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/viewtours" element={<ViewTours />} />
        <Route path="/addtour" element={<AddTour />} />
        <Route path="/deletetour" element={<DeleteTour />} />
        <Route path="/updatetour" element={<UpdateTour />} />

      </Routes>

      <Footer />
    </>
  )
}

export default App
