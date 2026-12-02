import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";

export default function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = posts.find((p) => p.id === Number(id));
    if (!post) return <p>ไม่พบบทความ</p>;
    return (
        <div>
            <button onClick={() => navigate(-1)}>ย้อนกลับ</button>
            <h1>{post.title}</h1>
            <p>{post.content}</p>
        </div>
    );
}
