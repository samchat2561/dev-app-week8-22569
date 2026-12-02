import { NavLink } from "react-router-dom";
const linkClass = ({ isActive }) => (isActive ? "active" : "");

export default function Navbar() {
    return (
        <nav>
            <NavLink to="/" className={linkClass}>
                หน้าแรก
            </NavLink>
            <NavLink to="/create" className={linkClass}>
                เขียนบทความ
            </NavLink>
            <NavLink to="/login" className={linkClass}>
                เข้าสู่ระบบ
            </NavLink>
        </nav>
    );
}
