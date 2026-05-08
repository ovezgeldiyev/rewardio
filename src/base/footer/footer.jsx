import { instagram, mailIcon, telegram, twitter } from "../SVG";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logomark.svg";
import shape from "@/assets/images/square.png";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__shape"]}>
        <img src={shape} alt="" />
      </div>
      <div className="auto__container sm">
        <div className={styles["footer__inner"]}>
          <div className={styles["footerMain"]}>
            <div className={styles["footerMain__logo"]}>
              <img src={logo} alt="" />
            </div>
            <p>
              Sign up for our newsletter to receive the latest updates about
              Rewardio, and other valuable content.
            </p>
            <form className={styles["form"]}>
              <div className={styles["input"]}>
                <span>{mailIcon}</span>
                <input type="email" placeholder="Email" />
              </div>
              <button type="button">Subscribe to newsletter</button>
            </form>
          </div>
          <div className={styles["copy"]}>
            <p>© 2025 Copyright Rewardio</p>
            <div className={styles["social"]}>
              <a href="#">{twitter}</a>
              <a href="#">{instagram}</a>
              <a href="#">{telegram}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
