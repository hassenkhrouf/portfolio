import React, { useState } from "react";
import "./header.css";
import { useEffect } from "react";

export default function Header() {
  const [mode, setMode] = useState(
    localStorage.getItem("currentMode") || "dark"
  );
  const [showModal, setshowModal] = useState(false);
  useEffect(() => {
    document.body.className = mode;
  }, [mode]);
  return (
    <header className="flex">
      <button className="menu icon-menu" onClick={() => setshowModal(true)} />
      <div />
      <nav>
        <ul className="flex">
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/articles">Articles</a>
          </li>
          <li>
            <a href="/projects">Projects</a>
          </li>
          <li>
            <a href="/speaking">Speaking</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </nav>
      <button
        className="mode"
        onClick={() => {
          localStorage.setItem(
            "currentMode",
            mode === "dark" ? "light" : "dark"
          );
          setMode(localStorage.getItem("currentMode"));
        }}
      >
        <span className={mode === "dark" ? "icon-moon-o" : "icon-sun"}></span>
      </button>
      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <button
                className="icon-close"
                onClick={() => setshowModal(false)}
              />
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/articles">Articles</a>
            </li>
            <li>
              <a href="/projects">Projects</a>
            </li>
            <li>
              <a href="/speaking">Speaking</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
