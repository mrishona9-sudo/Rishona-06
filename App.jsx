import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home";
import BlogDetails from "./BlogDetails";
import UpdateBlog from "./UpdateBlog";
import "./index.css";

 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/blog/:id"
          element={<BlogDetails />}
        />

        <Route
          path="/update/:id"
          element={<UpdateBlog />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;