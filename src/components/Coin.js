import "../css/Coin.css";

import React, { useState, useEffect } from "react";

import nickelHead from "../images/nickel-heads.png";
import nickelTail from "../images/nickel-tails.png";

function FlipCoin() {
  const [coin, setCoin] = useState(nickelHead);
  const [winMsg, setWinMsg] = useState("");
  const [loseMsg, setLoseMsg] = useState("");
  const [coinFaces, setCoinFaces] = useState([]);
  const [isFlipping, setIsFlipping] = useState(false);

  const [heads, setHeads] = useState(0);
  const [tails, setTails] = useState(0);

  useEffect(() => {
    setCoinFaces([nickelHead, nickelTail])
  }, []);

  const flipCoin = (userGuess) => {
    if (isFlipping) return;

    setIsFlipping(true);
    let flips = 0;

    const totalFlips = 10;

    setWinMsg("");
    setLoseMsg("");

    const flipInterval = setInterval(() => {
      const randomFlip = coinFaces[Math.floor(Math.random() * coinFaces.length)];

      setCoin(randomFlip);

      flips++

      if (flips >= totalFlips) {
        clearInterval(flipInterval);
        setIsFlipping(false);

        if (randomFlip === nickelHead) {
          setHeads(prev => prev + 1);
        } else {
          setTails(prev => prev + 1);
        }

      if ((randomFlip === nickelHead && userGuess === "Heads") ||
          (randomFlip === nickelTail && userGuess === "Tails") ){
          setWinMsg(`You chose ${userGuess}. You Win.`);
      } else {
        setLoseMsg(`You chose ${userGuess}. You Lose.`)
      }
    }

    }, 100)
  }

  return (
    <div className="container">

      <div className="coin-container">
        <img src={coin} alt="nickel" height="250" width="250" />
      </div>
      
      <div className="button-container">
        <button className="heads-btn" onClick={() => flipCoin("Heads")} disabled={isFlipping}>Heads</button>
        <button className="tails-btn" onClick={() => flipCoin("Tails")} disabled={isFlipping}>Tails</button>
      </div>

      <div className="counter-container">
        <p>
          Heads: {heads}<br />
          Tails: {tails}
        </p>
      </div>

      <div className="msg-container">
        {winMsg && !loseMsg && (
          <small className="win-msg">{winMsg}</small>
        )}
        {!winMsg && loseMsg && (
          <small className="win-msg">{loseMsg}</small>
        )}
      </div>

    </div>
  );
}

export default FlipCoin;
