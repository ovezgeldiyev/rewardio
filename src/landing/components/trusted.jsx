import styles from "../landing.module.scss";
import logo1 from "@/assets/images/trusted/1.svg";
import logo2 from "@/assets/images/trusted/2.svg";
import logo3 from "@/assets/images/trusted/3.svg";
import logo4 from "@/assets/images/trusted/4.svg";
import logo5 from "@/assets/images/trusted/5.svg";
import logo6 from "@/assets/images/trusted/6.svg";
import classNames from "classnames";

export default function Trusted() {
  return (
    <section className={styles["trusted"]}>
      <div className="auto__container big">
        <div className={styles["trusted__inner"]}>
          <h6>Trusted by</h6>
          <div className={styles["trusted__row"]}>
            <div className={classNames(styles["trustedItem"], styles["big"])}>
              <img src={logo1} alt="" />
            </div>
            <div className={classNames(styles["trustedItem"])}>
              <img src={logo2} alt="" />
            </div>
            <div className={classNames(styles["trustedItem"])}>
              <img src={logo3} alt="" />
            </div>
            <div className={classNames(styles["trustedItem"], styles["sm"])}>
              <img src={logo4} alt="" />
            </div>
            <div className={classNames(styles["trustedItem"], styles["ex"])}>
              <img src={logo5} alt="" />
            </div>
            <div className={classNames(styles["trustedItem"], styles["big"])}>
              <img src={logo6} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
