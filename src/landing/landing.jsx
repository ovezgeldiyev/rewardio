import Crypto from "./components/crypto";
import Faq from "./components/faq";
import Hero from "./components/hero";
import Info from "./components/info";
import Reserve from "./components/reserve";
import Roadmap from "./components/roadmap";
import Sale from "./components/sale";
import Token from "./components/token";
import Trusted from "./components/trusted";

export default function Landing() {
  return (
    <>
      <div className="anchor" id="home"></div>
      <Hero />
      <Trusted />
      <div className="anchor" id="token"></div>
      <Token />
      <div className="anchor" id="app"></div>
      <Crypto />
      <div className="anchor" id="sale"></div>
      <Sale />
      <Reserve />
      <Info />
      <Roadmap />
      <Faq />
      <div className="anchor" id="contact"></div>
    </>
  );
}
