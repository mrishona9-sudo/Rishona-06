import { StrictMode } from 'react';
import createRoot from "react-dom/client";
import App from "./App"
import{useState,useEffect} from "react";
import BlogDetails from "./BlogDetails";
import UpdateBlog from "./UpdateBlog";


function Home(){
  const [blogs,setBlogs]=useState([]);
  const [count,setCount]=useState(0);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => setBlogs(data.slice(0,10)));
  },[]);
  const sortBlogs=() => {
    const sortedBlogs = [...blogs].sort((a,b) =>
    a.title.localeCompare(b.title));
    setBlogs(sortedBlogs);
  };
  const updateBlog = (id) => {
    const updated = blogs.map((blog) =>
      blog.id===Number(id)
  ?{...blog,totle:"updated blog title"}
:blog);
setBlogs(updated);
  };
  return(
    <div>
      <h1>My Blog Scenerio</h1>
      <h2>Count:{count}</h2>
      <button onClick={() => setCount(count+1)}>Increment</button>
      <button onClick={sortBlogs}>sortBlogs</button>
      {blogs.map((blog) => (
        <div
        key={blog.id}
        style={{
          border:"2px solid black",
          margin:"20px",
          padding:"10px"
        }}
        >
          <h3>Main content:
            {blog.title}</h3>
          
          
          <a href="https://jsonplaceholder.typicode.com/comments">My blog Api</a>
         
    </div>
      ))}
      </div>
  );
}
export default Home;