import { Routes, Route, Link } from "react-router";
import DisplayData from "./DisplayData";
import AddNewData from "./AddNewData";
import EditData from "./EditData";

function App() {


  return (
    <><div className="container text-center">
      <Link to="/" className="btn btn-primary me-4">Display Data</Link>
      <Link to="/add" className="btn btn-secondary">Add New Data</Link>
      <Routes>
        <Route path="/" element={<DisplayData />} />
        <Route path="/add" element={<AddNewData />} />
         <Route path="/edit/:id" element={<EditData />} />
      </Routes>
      </div>
    </>
  )
}

export default App
