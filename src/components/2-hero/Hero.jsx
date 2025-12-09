import React from "react";
import "./hero.css";
import Lottie from "lottie-react";
import developer from "../../../public/animations/developer skills.json";

export default function Hero() {
  return (
    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar flex">
          <img src="./me.png" alt="" className="avatar" />
          <div className="icon-verified"></div>
        </div>
        <h1 className="title">Full Stack Developer | Web & Mobile</h1>
        <p className="sub-title">
          I am a full stack developer with a passion for creating beautiful and
          functional web and mobile applications.
        </p>
        <div className="all-icons flex">
          <div className="icon icon-twitter"></div>
          <div className="icon icon-instagram"></div>
          <div className="icon icon-github"></div>
          <div className="icon icon-linkedin"></div>
        </div>
      </div>
      <div className="right-section animation">
        <Lottie
          animationData={developer}
          loop={true}
          style={{ height: "300px" }}
        />
      </div>
    </section>
  );
}
