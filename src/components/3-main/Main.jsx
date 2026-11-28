import { useState } from "react";
import "./main.css";
import { projects } from "./MyProjects";
import { motion, AnimatePresence } from "motion/react";

export default function Main() {
  const [currentActive, setCurrentActive] = useState("all");

  const projectsFiltred =
    currentActive === "all"
      ? projects
      : projects.filter((item) => item.category === currentActive);

  return (
    <main className="flex">
      <section className="left-section flex">
        <button
          className={currentActive == "all" ? "active" : ""}
          onClick={() => setCurrentActive("all")}
        >
          All Projects
        </button>
        <button
          className={currentActive == "html-css" ? "active" : ""}
          onClick={() => setCurrentActive("html-css")}
        >
          HTML & CSS
        </button>
        <button
          className={currentActive == "javascript" ? "active" : ""}
          onClick={() => setCurrentActive("javascript")}
        >
          JavaScript
        </button>
        <button
          className={currentActive == "react" ? "active" : ""}
          onClick={() => setCurrentActive("react")}
        >
          React
        </button>
        <button
          className={currentActive == "node-express" ? "active" : ""}
          onClick={() => setCurrentActive("node-express")}
        >
          Node & Express
        </button>
        <button
          className={currentActive == "angular" ? "active" : ""}
          onClick={() => setCurrentActive("angular")}
        >
          Angular
        </button>
      </section>

      <motion.section layout className="right-section flex">
        <AnimatePresence>
          {projectsFiltred.map((item) => (
            <article className="card border" key={item.title}>
              <img
                src={item.image}
                alt={`${item.title} preview`}
                width={266}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "./1.png";
                }}
              />
              <div className="box" style={{ width: "266px" }}>
                <h2 className="title">{item.title}</h2>
                <p className="sub-title">{item.description}</p>
                <div className="icons flex">
                  <div style={{ gap: "10px" }} className="flex">
                    {item.demo ? (
                      <a
                        className="icon-link"
                        href={item.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open the ${item.title} demo`}
                      ></a>
                    ) : (
                      <div className="icon-link"></div>
                    )}
                    <a
                      className="icon-github"
                      href={item.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open the ${item.title} source code`}
                    ></a>
                  </div>
                  {item.demo ? (
                    <a
                      className="more flex"
                      href={item.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      more
                      <span
                        style={{ alignSelf: "end" }}
                        className="icon-arrow_forward"
                      ></span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </AnimatePresence>
      </motion.section>
    </main>
  );
}
