import { useEffect, useState } from "react";
import "./main.css";
import { projects } from "./MyProjects";
import { motion, AnimatePresence } from "framer-motion";

export default function Main() {
  const [currentActive, setCurrentActive] = useState("all");
  const [myProjects, setMyProjects] = useState(projects);

  const [projectsFiltred, setProjectsFiltred] = useState(myProjects);
  useEffect(() => {
    if (currentActive === "all") {
      setProjectsFiltred(myProjects);
    } else {
      setProjectsFiltred(
        myProjects.filter((item) => item.category === currentActive)
      );
    }
  }, [currentActive]);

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
          {projectsFiltred.map((item, index) => (
            <article className="card border" key={index}>
              <img src={item.image} alt="" width={266} />
              <div className="box" style={{ width: "266px" }}>
                <h2 className="title">{item.title}</h2>
                <p className="sub-title">{item.description}</p>
                <div className="icons flex">
                  <div style={{ gap: "10px" }} className="flex">
                    <div className="icon-link"></div>
                    <div className="icon-github"></div>
                  </div>
                  <a className="more flex" href="">
                    more
                    <span
                      style={{ alignSelf: "end" }}
                      className="icon-arrow_forward"
                    ></span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </AnimatePresence>
      </motion.section>
    </main>
  );
}
