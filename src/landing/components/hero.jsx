import styles from "../landing.module.scss";
import bg from "@/assets/images/bg.png";
import solana from "@/assets/images/icons/solana.svg";
import ethereum from "@/assets/images/icons/ethereum.svg";
import bitcoin from "@/assets/images/icons/bitcoin.svg";
import redeemBg from "@/assets/images/redeem-bg.png";
import { arrowLeft } from "../../base/SVG";
export default function Hero() {
  return (
    <section className={styles["hero"]}>
      <div className={styles["hero__bg"]}>
        <img src={bg} alt="bg" />
      </div>
      <div className="auto__container ex">
        <div className={styles["hero__inner"]}>
          <a href="#token" className={styles["hero__inner-link"]}>
            <span>{arrowLeft}</span>
            SCROLL DOWN
          </a>
          <div className={styles["hero__inner-title"]}>
            <h1>
              Rewardio <br />
              <b>Airdrop + Presale</b>
            </h1>
            <p className="big">
              Your all-in-one rewards app. Save money, accomplish tasks and
              watch your earnings grow with our Bitcoin-backed cryptocurrency.
            </p>
            <a href="#" className="button primary">
              Apply Now
            </a>
          </div>
          <div className={styles["heroInfo"]}>
            <h5>AVAILABLE ON</h5>
            <div className={styles["heroInfo__row"]}>
              <span>
                <img src={solana} alt="" />
              </span>
              <b>+</b>
              <span>
                <img src={ethereum} alt="" />
              </span>
            </div>
          </div>
          <div className={styles["heroRedeem"]}>
            <h5>REDEEM FOR</h5>
            <a href="#" className={styles["heroRedeem__icon"]}>
              <img src={redeemBg} alt="" />
              <span>
                <img src={bitcoin} alt="" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
