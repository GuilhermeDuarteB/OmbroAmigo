import { Outlet } from "react-router";
import styles from "./PublicLayout.module.css";

export default function PublicLayout() {
  return (
    <div className={styles.page}>
      <main className={styles.content}>
        <Outlet />   {/* ← aqui aparece a página da rota atual */}
      </main>
      <footer className={styles.footer}>© Ombro Amigo</footer>
    </div>
  );
}