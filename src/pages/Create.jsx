import { useNavigate } from "react-router-dom";

export default function Create() {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("บันทึกบทความแล้ว (จำลอง)");
        navigate("/");
    };
    return (
        <form onSubmit={handleSubmit}>
            <h1>เขียนบทความ</h1>
            <input placeholder="หัวข้อบทความ" />
            <button type="submit">บันทึก</button>
        </form>
    );
}
