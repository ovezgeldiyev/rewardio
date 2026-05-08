import React from "react";
import styles from "../landing.module.scss";
import Timer from "../../base/timer/timer";
import bg from "@/assets/images/bg.png";
import chart from "@/assets/images/sale/chart.svg";
import solana from "@/assets/images/sale/solana.svg";
import ethereum from "@/assets/images/sale/ethereum.svg";
import { arrowDiagonal, copyIcon } from "../../base/SVG";
import ThinDonutChart from "../../base/donutChart";

export default function Sale() {
  // Addresses to copy
  const solanaAddress = "C16S8F84KN6gqEGRYLzXNCq5pQPr6vMNW";
  const ethereumAddress = "C16S8F84KN6gqEGRYLzXNCq5pQPr6vMNW";

  const copyToClipboard = (text) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        // You can replace this with a toast notification if you have one
        console.log("Address copied to clipboard!");

      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };
  return (
    <section className={styles["sale"]}>
      <div className={styles["sale__bg"]}>
        <img src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["sale__inner"]}>
          <div className={styles["sale__inner-title"]}>
            <h2 className="big">Pre-Sale starts in</h2>
            <Timer />
          </div>
          <div className={styles["saleContent"]}>
            <div className={styles["salePrice"]}>
              <div className={styles["salePrice__col"]}>
                <h5>Current Price</h5>
                <h3>$0.0001</h3>
              </div>
              <div className={styles["salePrice__col"]}>
                <h5> Price Bonus</h5>
                <h3>37%</h3>
              </div>
              <div className={styles["salePrice__col"]}>
                <h5>Next Price</h5>
                <h3>$0.001</h3>
              </div>
            </div>
            <div className={styles["saleMain"]}>
              <div className={styles["saleMain__col"]}>
                <h5>BTC Reserve</h5>
                <h3>70%</h3>
                <h5>Collateralized</h5>
              </div>
              <div className={styles["saleMain__chart"]}>
                <div className={styles["saleMain__info"]}>
                  <h4>1.14B</h4>
                  <p>RWRD Remaining</p>
                </div>
                <ThinDonutChart />
                {/* <img src={chart} alt="" /> */}
              </div>
              <div className={styles["saleMain__col"]}>
                <h5>Total Supply</h5>
                <h3>3B</h3>
                <h5>Max Supply</h5>
              </div>
            </div>
            <div className={styles["saleRow"]}>
              <div className={styles["saleItem"]}>
                <div className={styles["saleItem__head"]}>
                  <div className={styles["saleItem__logo"]}>
                    <img src={solana} alt="" />
                  </div>
                  <button type="button">
                    Send SOL here
                    <span>{arrowDiagonal}</span>
                  </button>
                </div>
                <div className={styles["saleItem__address"]}>
                  <p>{solanaAddress}</p>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(solanaAddress)}
                  >
                    {copyIcon}
                  </button>
                </div>
              </div>
              <div className={styles["saleItem"]}>
                <div className={styles["saleItem__head"]}>
                  <div className={styles["saleItem__logo"]}>
                    <img src={ethereum} alt="" />
                  </div>
                  <button type="button">
                    Send ETH here {/* Changed from SOL to ETH */}
                    <span>{arrowDiagonal}</span>
                  </button>
                </div>
                <div className={styles["saleItem__address"]}>
                  <p>{ethereumAddress}</p>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(ethereumAddress)}
                  >
                    {copyIcon}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
