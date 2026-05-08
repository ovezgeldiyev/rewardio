import React, { useState, useEffect } from "react";
import styles from "./timer.module.scss";

const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (!timeLeft[interval]) {
      return;
    }

    timerComponents.push(
      <span key={interval}>
        <b>{timeLeft[interval]}</b>
        {interval}{" "}
      </span>
    );
  });

  return (
    <div className={styles["timer"]}>
      {timerComponents.length ? (
        timerComponents
      ) : (
        <span className={styles["timer__success"]}>Pre-Sale has started!</span>
      )}
    </div>
  );
};
export default function Timer() {
  const preSaleDate = "2025-04-31T00:00:00";

  return <CountdownTimer targetDate={preSaleDate} />;
}
