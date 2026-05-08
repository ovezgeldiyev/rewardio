import styles from "./header.module.scss";
import logo from "@/assets/images/logo.svg";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import classNames from "classnames";
import { arrowRight } from "../SVG";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  useEffect(() => {
    function scrollFunc() {
      if (window.scrollY >= 60) {
        setIsSticky(true);
      } else setIsSticky(false);
    }
    window.addEventListener("scroll", function () {
      scrollFunc();
    });
    return () => {
      window.removeEventListener("scroll", function () {
        scrollFunc();
      });
    };
  }, []);
  useEffect(() => {
    const windowScroll = () => {
      const links = document.querySelectorAll(".anchorLinks");
      const sections = document.querySelectorAll(".anchor");
      let index = sections.length;
      while (--index && window.scrollY + 100 < sections[index]?.offsetTop) {
        return;
      }
      links.forEach((link) => link.classList.remove("active"));
      links[index]?.classList.add("active");
    };
    windowScroll();
    window.addEventListener("scroll", windowScroll);
    return () => window.removeEventListener("scroll", windowScroll);
  }, []);
  return (
    <header
      className={classNames(
        styles["header"],
        isSticky && styles["sticky"],
        menu && styles["active"]
      )}
    >
      <div className="auto__container ex">
        <div className={styles["header__inner"]}>
          <Link href="/" className={styles["header__inner-logo"]}>
            <img src={logo} alt="" />
          </Link>
          <nav
            className={classNames(styles["nav"], menu && styles["active"])}
            onClick={close}
          >
            <div className={styles["nav__inner"]}>
              <div className={styles["nav__inner-links"]}>
                <li>
                  <a href="#token" className="anchorLinks">
                    Token
                  </a>
                </li>
                <li>
                  <a href="#sale" className="anchorLinks">
                    Pre-sale
                  </a>
                </li>
                <li>
                  <a href="#app" className="anchorLinks">
                    App
                  </a>
                </li>
                <li>
                  <a href="#contact" className="anchorLinks">
                    Contact
                  </a>
                </li>
              </div>
              <div className={styles["nav__inner-buttons"]}>
                <a href="#" className="button solid">
                  Whitepaper
                  <span>{arrowRight}</span>
                </a>
              </div>
            </div>
          </nav>
          <div className={styles["header__inner-buttons"]}>
            <a
              href="../../public/example.pdf"
              className="button solid"
              target="_blank"
            >
              Whitepaper
              <span>{arrowRight}</span>
            </a>
            <div
              className={classNames(styles["burger"], menu && styles["active"])}
              id="menuBtn"
              onClick={() => {
                setMenu(!menu);
              }}
            >
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
