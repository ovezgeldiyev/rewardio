import React from "react";
import styles from "../landing.module.scss";  
import logo from "@/assets/images/logomark.svg";
import icon1 from "@/assets/images/token/1.png";
import icon2 from "@/assets/images/token/2.png";
import icon3 from "@/assets/images/token/3.png";

import { arrowDiagonal } from "../../base/SVG";
const tokenList = [
  {
    id: "1",
    title: "Tokenomics",
    icon: icon1,
    list: [
      {
        id: "1",
        text: "Total supply capped at 2.1 Billion",
      },
      {
        id: "2",
        text: "Sustainable vested release schedule",
      },
      {
        id: "3",
        text: "Buy + Sell tax to support growth",
      },
      {
        id: "4",
        text: "Available on Solana & Ethereum",
      },
      {
        id: "5",
        text: "Hyper deflationary token",
      },
    ],
  },
  {
    id: "2",
    title: "Use Cases",
    icon: icon2,
    list: [
      {
        id: "1",
        text: "Swap for experience & rewards",
      },
      {
        id: "2",
        text: "Spend at merchants & partners",
      },
      {
        id: "3",
        text: "Stake + Lock to secure network",
      },
      {
        id: "4",
        text: "Access special membership tiers",
      },
      {
        id: "5",
        text: "Hold for rewards & benefits.",
      },
    ],
  },
  {
    id: "3",
    title: "Value",
    icon: icon3,
    list: [
      {
        id: "1",
        text: "$1,000,000 Locked Liquidity ETH/SOL",
      },
      {
        id: "2",
        text: "Backed by Bitcoin strategic reserve",
      },
      {
        id: "3",
        text: "Real revenue generating business",
      },
      {
        id: "4",
        text: "4% of sell volume goes to BTC reserve",
      },
      {
        id: "5",
        text: "Burn directly for Bitcoin",
      },
    ],
  },
];
export default function Token() {
  return (
    <section className={styles["token"]}>
      <div className="auto__container">
        <div className={styles["token__inner"]}>
          <div className={styles["tokenTitle"]}>
            <h2>The Crypto Rewards Token</h2>
            <div className={styles["tokenTitle__icon"]}>
              <img src={logo} alt="" />
            </div>
          </div>
          <div className={styles["tokenRow"]}>
            {tokenList.map((item, index) => {
              return <TokenItem {...item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
const TokenItem = (props) => {
  return (
    <div className={styles["tokenItem"]}>
      <div className={styles["tokenItem__inner"]}>
        <h4>{props.title}</h4>
        <ul>
          {props.list.map((item, index) => {
            return (
              <li {...item} key={index}>
                <span>{arrowDiagonal}</span>
                <p className="sm">{item.text}</p>
              </li>
            );
          })}
        </ul>
        <div className={styles["tokenItem__foot"]}>
          <span>
            <img src={props.icon} alt="" />
          </span>
        </div>
      </div>
    </div>
  );
};
