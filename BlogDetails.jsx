import { useParams } from 
"react-router-dom";
function BlogDetails(){
    const { id } = useParams();
    return(
        <div>
            <h1>Blog Details</h1>
            <h2>Blog ID:{id}</h2>
        </div>
    );
}
export default BlogDetails; 