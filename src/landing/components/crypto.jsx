import React, { useState } from "react";
import styles from "../landing.module.scss";
import googlePlay from "@/assets/images/crypto/google-play.svg";
import appStore from "@/assets/images/crypto/app-store.svg";
import avatars from "@/assets/images/crypto/avatars.png";
import classNames from "classnames";
import screen1 from "@/assets/images/crypto/screens/1.png";
import screen2 from "@/assets/images/crypto/screens/2.png";
import screen3 from "@/assets/images/crypto/screens/3.png";
import screen4 from "@/assets/images/crypto/screens/4.png";
import screen5 from "@/assets/images/crypto/screens/5.png";
import screen6 from "@/assets/images/crypto/screens/6.png";
import screen7 from "@/assets/images/crypto/screens/7.png";
import screen8 from "@/assets/images/crypto/screens/8.png";
import screen9 from "@/assets/images/crypto/screens/9.png";

import { triangleDown } from "../../base/SVG";
import FadeIn from "../../base/FadeIn";
import Slider from "react-slick";
const cryptoList = [
  {
    id: "1",
    title: "Home",
    text: "Get paid to explore. Save while you spend. And unlock a world of premium perks without lifting more than a finger. From cashback at brands you already shop to surveys that actually pay, Rewardio turns everyday actions into something valuable. Fast, simple, and built for people who don’t waste time.",
    screen: screen1,
  },
  {
    id: "2",
    title: "Rewards",
    text: "No more pointless points. With Rewardio, everything you earn brings you closer to the good life—think luxury hotel stays, international flights, VIP events, and once-in-a-lifetime experiences. Your time has value. We make sure you spend it on rewards worth remembering.",
    screen: screen2,
  },
  {
    id: "3",
    title: "Save",
    text: "Why pay full price when you don’t have to? Rewardio hooks you up with instant cashback, exclusive discounts, and offers from top brands you already use. Starbucks, Apple, Spotify, Walmart—it’s all here. Stack savings, earn points, and make every purchase work harder for you. ",
    screen: screen3,
  },
  {
    id: "4",
    title: "Surveys",
    text: "Surveys don’t have to suck. On Rewardio, they pay—and they pay well. Whether it’s Apple, Binance, or Starbucks, you’ll earn real money for every response. No fluff. No filler. Just fast, high-paying tasks from top brands. You’ve got 5 minutes? You’ve got cash coming your way.",
    screen: screen4,
  },
  {
    id: "5",
    title: "Engage",
    text: "Dive into new opportunities and earn points fast. Engage with brands, test new apps, sign up for services, watch videos, enter competitions, and explore exciting offers.",
    screen: screen5,
  },
  {
    id: "6",
    title: "Refer",
    text: "That’s it. No catch. Share Rewardio with friends, family—even that one guy you met once—and you both cash in. Every referral gets you points, and there’s no limit. The more you share, the more you earn. Simple, powerful, and built to grow fast—just like your balance.",
    screen: screen6,
  },
  {
    id: "7",
    title: "Compete",
    text: "It’s not just about earning—it’s about winning. Climb the weekly leaderboard by completing tasks, surveys, and offers. The top 3 scorers unlock exclusive bonuses, extra points, and serious bragging rights. Think you’ve got what it takes? There’s only one way to find out.",
    screen: screen7,
  },
  {
    id: "8",
    title: "Withdraw",
    text: "Your points, your rules. Withdraw instantly to PayPal, convert to crypto like Bitcoin, Ethereum, or Solana, grab gift cards, or stack up on RWRD. No delays, no games—just real value, in your hands, on your terms. Earning is easy. Withdrawing should be too.",
    screen: screen8,
  },
  {
    id: "9",
    title: "Earning",
    text: "Surveys, tasks, videos, games—everything you do on Rewardio stacks up real earnings, fast. No waiting, no nonsense. Watch your balance grow with every action, and cash out whenever you're ready. It’s not just a rewards app. It’s a pay-you-back-for-every-second app.",
    screen: screen9,
  },
];
export default function Crypto() {
  const [faq, setFaq] = useState("1");
  const settings = {
    dots: false,
    infinite: false,
    arrows: false,
    speed: 600,
    slidesToShow: 1.5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <section className={styles["crypto"]}>
      <div className="auto__container">
        <div className={styles["crypto__inner"]}>
          <div className={styles["cryptoContent"]}>
            <div className={styles["cryptoTop"]}>
              <h2>Crypto Rewards App</h2>
              <div className={styles["cryptoTop__row"]}>
                <div className={styles["cryptoTop__buttons"]}>
                  <a href="#">
                    <img src={googlePlay} alt="" />
                  </a>
                  <a href="#">
                    <img src={appStore} alt="" />
                  </a>
                </div>
                <div className={styles["cryptoTop__avatars"]}>
                  <span>
                    <img src={avatars} alt="" />
                  </span>
                  <p>632 downloads today</p>
                </div>
              </div>
            </div>
            <div className={styles["cryptoCol"]}>
              <div className={styles["cryptoCol__side"]}>
                <h6>FEATURES OF OUR REWARDS APP</h6>
              </div>
              <div className={styles["cryptoCol__list"]}>
                {cryptoList.map((item, index) => {
                  return (
                    <CryptoItem
                      {...item}
                      key={index}
                      setFaq={setFaq}
                      faq={faq}
                    />
                  );
                })}
              </div>
              <Slider {...settings} className={styles["cryptoCol__slider"]}>
                {cryptoList.map((item, index) => {
                  return <CryptoMob {...item} key={index} />;
                })}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const CryptoItem = (props, faq) => {
  return (
    <div className={styles["cryptoItem"]}>
      <div
        className={classNames(
          styles["cryptoItem__head"],
          props.faq === props.id && styles["active"]
        )}
        onClick={() => {
          if (props.faq !== props.id) {
            props.setFaq(props.id);
          } else {
            props.setFaq(props.id);
          }
        }}
      >
        <h5>
          <b>{props.id}</b>
          {props.title}
        </h5>
        <span className={props.faq === props.id ? styles["active"] : ""}>
          {triangleDown}
        </span>
      </div>
      {props.faq === props.id ? (
        <FadeIn className={styles["cryptoItem__body"]}>
          <p>{props.text}</p>
        </FadeIn>
      ) : (
        ""
      )}
      {props.faq === props.id ? (
        <FadeIn className={styles["cryptoItem__screen"]}>
          <img src={props.screen} alt="" />
        </FadeIn>
      ) : (
        ""
      )}
    </div>
  );
};
const CryptoMob = (props) => {
  return (
    <div className={styles["cryptoItem__wrapper"]}>
      <div className={styles["cryptoItem__screen"]}>
        <img src={props.screen} alt="" />
      </div>
      <div className={styles["cryptoItem"]}>
        <div
          className={classNames(
            styles["cryptoItem__head"],
             styles["active"]
          )}
          onClick={() => {
            if (props.faq !== props.id) {
              props.setFaq(props.id);
            } else {
              props.setFaq(props.id);
            }
          }}
        >
          <h5>
            <b>{props.id}</b>
            {props.title}
          </h5>
          <span className={ styles["active"]}>
            {triangleDown}
          </span>
        </div>
        <div className={styles["cryptoItem__body"]}>
          <p>{props.text}</p>
        </div>
      </div>
    </div>
  );
};
