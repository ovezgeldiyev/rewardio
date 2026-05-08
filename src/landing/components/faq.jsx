import React, { useState } from "react";
import styles from "../landing.module.scss";
import classNames from "classnames";
import { arrowLong } from "../../base/SVG";
import FadeIn from "../../base/FadeIn";
const faqList = [
  {
    id: "1",
    question: "What is Rewardio?",
    answer:
      "Rewardio is a mobile and browser-based rewards app that pays you for your time. Complete surveys, watch videos, play games, shop with cashback offers, and earn real points you can redeem for cash, crypto, or luxury rewards.",
  },
  {
    id: "2",
    question: "How do I earn points on Rewardio?",
    answer:
      "You earn points by completing tasks like surveys, offers, watching ads, and referring friends. The more you engage, the more you earn—users keep up to 90% of task revenue, one of the highest in the industry.",
  },
  {
    id: "3",
    question: "What can I redeem my points for?",
    answer:
      "Points can be redeemed for PayPal cash, Bitcoin, Ethereum, Solana, Amazon gift cards, or Rewardio’s own token (RWD). You can also unlock high-end rewards like hotels, flights, events, and exclusive experiences.",
  },
  {
    id: "4",
    question: "Is Rewardio legit?",
    answer:
      "Yes. Rewardio is backed by a Bitcoin reserve, with real-time value and transparent earnings. You see exactly what you’ve earned, and withdrawals are fast and flexible.",
  },
  {
    id: "5",
    question: "How much can I earn with Rewardio?",
    answer:
      "Earnings vary based on how active you are. Some surveys pay $5–$10 each, and referrals earn you 500 points ($50 value). Top users on our leaderboard earn hundreds per week.",
  },
  {
    id: "6",
    question: "How do withdrawals work?",
    answer:
      "Withdraw directly to PayPal, crypto wallets (BTC, ETH, SOL), gift cards, or receive RWD tokens. There’s no minimum withdrawal for verified users, and most payments are processed instantly.",
  },
  {
    id: "7",
    question: "Do I need crypto to use Rewardio?",
    answer:
      "No. Crypto is optional. Rewardio is built for everyone—whether you want to cash out in PayPal or explore Web3, it’s all available in one seamless interface.",
  },
  {
    id: "8",
    question: "Can I use Rewardio outside the US or UK?",
    answer:
      "Yes. Rewardio is available globally, though specific offers, tasks, and rewards may vary by country. We're constantly expanding our international network of partners.",
  },
  {
    id: "9",
    question: "Is there a referral program?",
    answer:
      "Yes—invite friends and earn 500 points for every sign-up. Your friend gets 500 too. There’s no limit to how many people you can refer, and your earnings scale fast.",
  },
  {
    id: "10",
    question: "What makes Rewardio different from other rewards apps?",
    answer:
      "Rewardio pays more, moves faster, and gives you real control. With high-paying offers, premium rewards, instant withdrawals, and a crypto-backed ecosystem, we’re setting a new standard for what a rewards platform should be.",
  },
];
export default function Faq() {
  const [faq, setFaq] = useState(null);
  return (
    <section className={styles["faq"]}>
      <div className="auto__container">
        <div className={styles["faq__inner"]}>
          <div className={styles["faq__inner-row"]}>
            <div className={styles["faq__inner-title"]}>
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className={styles["faq__inner-col"]}>
              {faqList.map((item, index) => {
                return (
                  <FaqItem {...item} key={index} setFaq={setFaq} faq={faq} />
                );
              })}
              <a href="#">
                See More Questions
                <span>{arrowLong}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const FaqItem = (props, faq) => {
  return (
    <div className={styles["faqItem"]}>
      <div
        className={classNames(
          styles["faqItem__head"],
          props.faq === props.id && styles["active"]
        )}
        onClick={() => {
          if (props.faq !== props.id) {
            props.setFaq(props.id);
          } else {
            props.setFaq(null);
          }
        }}
      >
        <span className={props.faq === props.id ? styles["active"] : ""}></span>
        <h5>{props.question}</h5>
      </div>
      {props.faq === props.id ? (
        <FadeIn className={styles["faqItem__body"]}>
          <p>{props.answer}</p>
        </FadeIn>
      ) : (
        ""
      )}
    </div>
  );
};
