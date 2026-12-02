import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function Home() {
    return (
        <div>
            <h1>บทความทั้งหมด</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <Link to={`/post/${post.id}`}>{post.title}</Link>
                </div>
            ))}
        </div>
    );
}
