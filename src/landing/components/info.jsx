import React from "react";
import styles from "../landing.module.scss";
import chart from "@/assets/images/piechart.svg";
import bg from "@/assets/images/info-bg.png";
import TokenomicsChart from "../../base/chart";
const infoList = [
  {
    id: "1",
    title: "Pre-Sale + Airdrop: 10%",
    text: "Early distribution to raise funds and engage the community.",
    color: "#FFADAD",
  },
  {
    id: "2",
    title: "Initial Locked Liquidity: 12%",
    text: "Locked liquidity added to Uniswap to ensure smooth trading and stability.",
    color: "#FFD6A5",
  },
  {
    id: "3",
    title: "Team and Founders: 6%",
    text: "Locked for 1 year, then vested linearly over 7 years to align incentives with long-term success.",
    color: "#FDFFB6",
  },
  {
    id: "4",
    title: "OTC Supply for Sales: 4%",
    text: "Limited daily release at a controlled discount to replenish the Bitcoin treasury and provide accessibility.",
    color: "#CAFFBF",
  },
  {
    id: "5",
    title: "Marketing: 20%",
    text: "Vested over 5 years to fund campaigns, partnerships, and community growth.",
    color: "#9BF6FF",
  },
  {
    id: "6",
    title: "Staking Rewards: 18%",
    text: "Distributed over 10 years to incentivize long-term token holding and ecosystem participation.",
    color: "#A0C4FF",
  },
  {
    id: "7",
    title: "Company Reserves: 14%",
    text: "Held for strategic initiatives, partnerships, or unforeseen needs.",
    color: "#BDB2FF",
  },
  {
    id: "8",
    title: "App Rewards: 16%",
    text: "Vested over 10 years to reward users for engagement and activity within the ecosystem.",
    color: "#FFC6FF",
  },
];
export default function Info() {
  return (
    <section className={styles["info"]}>
      <div className="auto__container">
        <div className={styles["info__inner"]}>
          <div className={styles["info__inner-title"]}>
            <h2>The Tokenomics</h2>
          </div>
          <div className={styles["info__inner-row"]}>
            <div className={styles["infoChart"]}>
              <TokenomicsChart />
            </div>
            <div className={styles["infoContent"]}>
              <div className={styles["infoContent__bg"]}>
                <img src={bg} alt="" />
              </div>
              {infoList.map((item, index) => {
                return <InfoItem {...item} key={index} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const InfoItem = (props) => {
  return (
    <div className={styles["infoItem"]}>
      <span style={{ backgroundColor: props.color }}>{props.id}</span>
      <h6>{props.title}</h6>
      <p>{props.text}</p>
    </div>
  );
};
