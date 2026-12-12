import { useState, useEffect } from "react";
import { Github, Youtube, Gamepad2 } from "lucide-react";

const TypingText = ({ words, speed = 150, pause = 1000 }) => {
    const [text, setText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex % words.length];
        const timeout = setTimeout(
            () => {
                if (isDeleting) {
                    setText(currentWord.substring(0, text.length - 1));
                } else {
                    setText(currentWord.substring(0, text.length + 1));
                }
                if (!isDeleting && text === currentWord) {
                    setTimeout(() => setIsDeleting(true), pause);
                } else if (isDeleting && text === "") {
                    setIsDeleting(false);
                    setWordIndex(wordIndex + 1);
                }
            },
            isDeleting ? speed / 2 : speed,
        );
        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex, words, speed, pause]);

    return (
        <span>
            {text}
            <span className="cursor">|</span>
        </span>
    );
};

import Skills from "./Skills.jsx";

const about = [
    ["role", "I'm a young server administrator focused on managing and maintaining servers and networks."],
    ["study", "I study Computer and Electronics Technology, and write random scripts as a hobby."],
    ["likes", "I love Linux and open source. I enjoy programming, even though I'm still getting better at it."],
    ["note", "I'm still in school, so projects can take a while, but I always give them my best."],
];

const Prompt = ({ cmd }) => (
    <p className="prompt" translate="no">
        <b>jexxy@server</b>:~$ <span>{cmd}</span>
    </p>
);

function App() {
    return (
        <main className="page">
            <div className="hero">
                <div>
                    <h1 translate="no" lang="zxx">
                        I'm a<br />
                        <TypingText words={["Server Administrator", "Technician", "Linux guy"]} />
                    </h1>
                    <p className="lead">I look after servers and networks, and I'm still learning as I go.</p>
                    <section className="socials">
                            <a
                                href="https://github.com/JexxyPL"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="soc">
                                <Github className="soc-ikona" />
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://steamcommunity.com/id/JexxyPL/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="soc">
                                <Gamepad2 className="soc-ikona" />
                                <span>Steam</span>
                            </a>
                            <a
                                href="https://www.youtube.com/@JexxyPL"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="soc">
                                <Youtube className="soc-ikona" />
                                <span>YouTube</span>
                            </a>
                        </section>
                </div>
                <a className="profile" href="https://github.com/JexxyPL" target="_blank" rel="noopener noreferrer">
                    <span className="frame" />
                    <img className="avatar" src="https://avatars.githubusercontent.com/u/164803938" alt="JexxyPL GitHub avatar" />
                </a>
            </div>
            <section className="card terminal">
                <div className="bar" translate="no" aria-hidden="true">
                    <svg className="konsole" viewBox="0 0 16 16"><path d="M3 4l4 4-4 4M8 12h5" /></svg>
                    <span>~ : Fish - Kitty</span>
                    <svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" /></svg>
                    <svg viewBox="0 0 16 16"><path d="M4 10l4-4 4 4" /></svg>
                    <svg className="close" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" /><path d="M5 5l6 6M11 5l-6 6" /></svg>
                </div>
                <div className="body">
                    <Prompt cmd="cat about.txt" />
                    <dl>
                        {about.map(([key, value]) => (
                            <div key={key}>
                                <dt translate="no">{key}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <Skills />
        </main>
    );
}

export default App;
