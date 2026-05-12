import React, { useEffect, useState } from "react";
import "./Hero.css";

const Hero = () => {
  const changeStateValue = [
    "We Buy Good Products",
    "We Sell Good products",
    "And We Sell All products",
  ];
  const [changeState, setChangeState] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setChangeState((prev) => (prev + 1) % changeStateValue.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <main className="Hero">
      <article className="heroWrapper">
        <section className="heroLeft">
          <div className="heroDiv">
            <h5>{changeStateValue[changeState]}</h5>
            <p>
              Start shopping from the <br />
              finest selection of fresh products
            </p>
          </div>
        </section>
        <section className="heroRight">
          <img
            src="src/assets/smiling-young-gardener-afro-american-guy-wearing-gardening-hat-holding-vegetable-basket-with-pumpkin-isolated-blue-wall.png"
            alt="Smilling dude"
          />
        </section>
      </article>
    </main>
  );
};

export default Hero;
