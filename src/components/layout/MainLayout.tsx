import styles from "./MainLayout.module.css";
import Sidebar from "./Sidebar";
import PlayerBar from "../player/PlayerBar";

export default function MainLayout({
  children,
  player,
}: {
  children: React.ReactNode;
  player: React.ReactNode;
}) {
  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
  <Sidebar />
</div>
      <div className={styles.main}>{children}</div>
      <div className={styles.player}>{player}</div>
    </div>
  );
}