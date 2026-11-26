// import { Routes, Route } from "react-router-dom";

// import MainLayout from "./layouts/MainLayout";
import { useState, useEffect } from "react";

// import Header from "./components/Header";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Projects from "./pages/Projects";
import "./index.css";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";

function App() {

    const [lang, setLang] = useState<"en" | "ko">("en");

    const toggleLanguage = () => {
        setLang((prev) => (prev === "en" ? "ko" : "en"));
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            document.documentElement.style.setProperty(
                "--mouse-x",
                `${e.clientX}px`
            );

            document.documentElement.style.setProperty(
                "--mouse-y",
                `${e.clientY}px`
            );
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div className="portfolio-layout">

            <div className="cursor-light" />

            <aside className="side-header  ">
                <div className="flexCol name_box">

                    {lang === "en" ? "ABOUT" : "소개"}
                    <h1 className="intel-one-mono name">
                        {lang === "en"
                            ? "Dowon Lee"
                            : "이 도원"}
                    </h1>
                    <h2 className="">
                        {lang === "en"
                            ? "Frontend Engineer"
                            : "프론트엔드 개발자"}
                    </h2>
                </div>

                <button
                    className="lang-toggle"
                    onClick={toggleLanguage}
                >
                    {lang === "en" ? "KOR" : "ENG"}
                </button>

                <nav>
                    <div className="flexType2 dash_box">
                        <span className="dash"></span>
                        <a href="#about" className="cat">ABOUT</a>
                    </div>
                    <div className="flexType2 dash_box">
                        <span className="dash"></span>
                        <a href="#experience" className="cat">EXPERIENCE</a>
                    </div>
                    <div className="flexType2 dash_box">
                        <span className="dash"></span>
                        <a href="#projects" className="cat">PROJECTS</a>

                    </div>
                </nav>
            </aside>

            <main className="content">

                {/*<div className="content_box">*/}
                {/*    <About />*/}
                {/*</div>*/}
                {/*<Experience />*/}
                {/*<Projects />*/}
                <About lang={lang} />
                <Experience lang={lang} />
                <Projects lang={lang} />
                {/*<section id="about">About1222</section>*/}
                {/*<section id="experience">Experience</section>*/}
                {/*<section id="projects">Projects</section>*/}
            </main>
        </div>
    );
}

export default App;