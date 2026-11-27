import { NavLink } from "react-router";
import styles from "./Navbar.module.css"

export default function Navbar(){
     const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;
    return(
        <nav>
            <NavLink to="/" end className={linkClass}> Inicio</NavLink>
        </nav>
    )
}