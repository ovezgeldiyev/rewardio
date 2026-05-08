import React from "react";
import styles from "../landing.module.scss";
import icon1 from "@/assets/images/roadmap/1.png";
import icon2 from "@/assets/images/roadmap/2.png";
import icon3 from "@/assets/images/roadmap/3.png";
import icon4 from "@/assets/images/roadmap/4.png";
import line from "@/assets/images/roadmap/line.png";
import bg1 from "@/assets/images/roadmap/bg-1.png";
import bg2 from "@/assets/images/roadmap/bg-2.png";
import bg3 from "@/assets/images/roadmap/bg-3.png";
import bg4 from "@/assets/images/roadmap/bg-4.png";
import { arrowDiagonal } from "../../base/SVG";

const roadmapList = [
  {
    id: "1",
    icon: icon1,
    bg: bg1,
    title: "Phase 1: Token & Core Infrastructure",
    list: [
      {
        id: "1",
        text: "RWRD Token Launch (Ethereum + Solana)",
      },
      {
        id: "2",
        text: "DApp Deployment (Staking, Liquidity, Bitcoin Reserve Transparency)",
      },
      {
        id: "3",
        text: "Bitcoin Reserve Activation, 4% Sell Tax Funding Begins",
      },
      {
        id: "4",
        text: "On-Chain Earning Integration (DEX Trials, Liquidity Provision, Staking)",
      },
      {
        id: "5",
        text: "Merchant & Brand Partnerships (100+ Initial Businesses)",
      },
      {
        id: "6",
        text: "Reward Mechanism Deployment (Surveys, Tasks, Reviews)",
      },
    ],
  },
  {
    id: "2",
    icon: icon2,
    bg: bg2,
    title: "Phase 2: App Development & Expansion",
    list: [
      {
        id: "1",
        text: "iOS & Android App Development & Launch",
      },
      {
        id: "2",
        text: "AI-Driven Discount & Cashback Matching",
      },
      {
        id: "3",
        text: "Merchant Network Expansion (500+ Partners)",
      },
      {
        id: "4",
        text: "Receipt Scanning for Rewards",
      },
      {
        id: "5",
        text: "Browser Extension for Auto Cashback & Deals",
      },
      {
        id: "6",
        text: "Marketing & User Growth Initiatives",
      },
      {
        id: "7",
        text: "Luxury & High-Value Redemption Options (Watches, Gold, Exclusive Experiences)",
      },
    ],
  },
  {
    id: "3",
    icon: icon3,
    bg: bg3,
    title: "Phase 3: Payment & Utility Scaling",
    list: [
      {
        id: "1",
        text: "Bitcoin Reserve Scaling (70%+ Collateralization Target)",
      },
      {
        id: "2",
        text: "RWRD Integration with Major Payment Gateways",
      },
      {
        id: "3",
        text: "Cross-Chain Expansion & Interoperability",
      },
      {
        id: "4",
        text: "Direct Advertising Hub for Brands",
      },
      {
        id: "5",
        text: "Influencer & Partnership Growth",
      },
      {
        id: "6",
        text: "Rewardio Premium Membership (Tiered Cashback, VIP Rewards)",
      },
    ],
  },
  {
    id: "4",
    icon: icon4,
    bg: bg4,
    title: "Phase 4: Global Expansion & Sponsorships",
    list: [
      {
        id: "1",
        text: "Bitcoin Reserve 200%+ Collateralization & DeFi Deployments",
      },
      {
        id: "2",
        text: "Major Brand & Event Sponsorships (Sports, Esports, High-Visibility Partnerships)",
      },
      {
        id: "3",
        text: "Tokenized Loyalty Infrastructure for Partner Businesses",
      },
      {
        id: "4",
        text: "Ongoing Platform Upgrades & AI-Driven Innovations",
      },
    ],
  },
];
export default function Roadmap() {
  return (
    <section className={styles["roadmap"]}>
      <div className="auto__container">
        <div className={styles["roadmap__inner"]}>
          <div className={styles["roadmap__inner-title"]}>
            <h2>The Roadmap</h2>
          </div>
          <div className={styles["roadmap__inner-row"]}>
            {roadmapList.map((item, index) => {
              return <RoadmapItem {...item} key={index} />;
            })}
            <div className={styles["roadmap__inner-line"]}>
              <img src={line} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const RoadmapItem = (props) => {
  return (
    <div className={styles["roadmapItem__wrapper"]}>
      <div className={styles["roadmapItem__bg"]}>
        <img src={props.bg} alt="" />
      </div>
      <div className={styles["roadmapItem"]}>
        <div className={styles["roadmapItem__inner"]}>
          <div className={styles["roadmapItem__icon"]}>
            <img src={props.icon} alt="" />
          </div>
          <h3 className="sm">{props.title}</h3>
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
        </div>
      </div>
    </div>
  );
};
