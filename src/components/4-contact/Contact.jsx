import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import Lottie from "lottie-react";
import okAnimation from "../../../public/animations/Tick Market.json";
import contactUs from "../../../public/animations/mail.json";
import "./contact.css";

export default function Contact() {
  const [state, handleSubmit] = useForm("mgvgldvn");

  return (
    <section className="contact-us">
      <h1 className="title">
        <span className="icon-envelope"></span> Contact Us
      </h1>
      <p className="subtitle">
        Contact us for more information and get notified when I publish
        something new.
      </p>
      <div
        className="flex"
        style={{
          marginTop: "24px",
          justifyContent: "space-between",
        }}
      >
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">Email Address:</label>
            <input required type="email" name="email" id="email" />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex" style={{ marginTop: "24px" }}>
            <label htmlFor="message">Your message:</label>
            <textarea required name="message" id="message"></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>
          <button type="submit" className="submit" disabled={state.submitting}>
            {state.submitting ? "Submitting ..." : "Submit"}
          </button>

          {state.succeeded && (
            <p
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "16px",
                marginTop: "1.7rem",
                color: "green",
              }}
            >
              <Lottie
                animationData={okAnimation}
                style={{ height: "35px" }}
                loop={false}
              />
              Your message has been sent!
            </p>
          )}
        </form>
        <div className="animation">
          <Lottie
            animationData={contactUs}
            style={{ height: "350px", translate: " 0 -20px" }}
            loop={true}
          />
        </div>
      </div>
    </section>
  );
}
