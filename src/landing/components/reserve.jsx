import React from "react";
import styles from "../landing.module.scss";
import bitcoin from "@/assets/images/icons/bitcoin.svg";
import { arrowDiagonal, bankIcon, burnIcon, lockIcon } from "../../base/SVG";
const reserveList = [
  {
    id: "1",
    icon: burnIcon,
    list: [
      {
        id: "1",
        text: "Tiered Redemption Struction",
      },
      {
        id: "2",
        text: "Dynamic Reserve Ratio",
      },
      {
        id: "3",
        text: "Discount OTC Purchase",
      },
    ],
  },
  {
    id: "2",
    icon: bankIcon,
    list: [
      {
        id: "1",
        text: "Transparent Audit Mechanisms",
      },
      {
        id: "2",
        text: "Rebalancing Mechanisms",
      },
      {
        id: "3",
        text: "Buy-and-Hold Incentives",
      },
    ],
  },
  {
    id: "3",
    icon: lockIcon,
    list: [
      {
        id: "1",
        text: "Controlled Supply Mechanisms",
      },
      {
        id: "2",
        text: "Stability Reserve Fund",
      },
      {
        id: "3",
        text: "Token Burn Mechanisms",
      },
    ],
  },
];
export default function Reserve() {
  return (
    <section className={styles["reserve"]}>
      <div className="auto__container">
        <div className={styles["reserve__inner"]}>
          <div className={styles["reserveMain"]}>
            <div className={styles["reserveMain__inner"]}>
              <span>{bankIcon}</span>
              <div className={styles["reserveMain__logo"]}>
                <img src={bitcoin} alt="" />
              </div>
              <p>
                Every Rewardio Token is BACKED by Bitcoin. 4% of all sell
                transactions are used to buy Bitcoin at market rate, to be held
                securely in our multisig wallet.
              </p>
            </div>
          </div>
          <div className={styles["reserveContent"]}>
            <h2>The Bitcoin Reserve</h2>
            <div className={styles["reserveContent__row"]}>
              {reserveList.map((item, index) => {
                return <ReserveItem {...item} key={index} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const ReserveItem = (props) => {
  return (
    <div className={styles["reserveItem"]}>
      <div className={styles["reserveItem__icon"]}>{props.icon}</div>
      <ul>
        {props.list.map((item, index) => {
          return (
            <li {...item} key={index}>
              <span>{arrowDiagonal}</span>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
