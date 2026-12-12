import cpplogo from "./assets/cpp.png";
import cisco from "./assets/cisco.png";
import jslogo from "./assets/js.png";
import linuxlogo from "./assets/linux.png";
import htmllogo from "./assets/html.png";
import csslogo from "./assets/css.png";

const umiejetnosci = [
    {
        id: "html",
        logo: htmllogo,
        nazwa: "HTML",
        poziom: "Professional",
        procent: 90,
        link: "https://www.codecademy.com/learn/learn-html",
    },
    {
        id: "css",
        logo: csslogo,
        nazwa: "CSS",
        poziom: "Expert",
        procent: 75,
        link: "https://www.codecademy.com/learn/learn-css",
    },
    {
        id: "js",
        logo: jslogo,
        nazwa: "JavaScript",
        poziom: "Intermediate",
        procent: 52,
        link: "https://www.codecademy.com/learn/introduction-to-javascript",
    },
    {
        id: "linux",
        logo: linuxlogo,
        nazwa: "Linux Server Administration",
        poziom: "Advanced",
        procent: 70,
        link: "https://training.linuxfoundation.org/training/introduction-to-linux/",
    },
    {
        id: "cpp",
        logo: cpplogo,
        nazwa: "C++",
        poziom: "Intermediate",
        procent: 40,
        link: "https://www.codecademy.com/learn/learn-c-plus-plus",
    },
    {
        id: "cs",
        logo: cisco,
        nazwa: "Cisco Networking",
        poziom: "Advanced",
        procent: 64,
        link: "https://www.netacad.com/catalogs/learn",
    },
];

function Skills() {
    return (
        <section className="skills">
            <h2>My skills</h2>
            <p className="prompt" translate="no"><b>jexxy@server</b>:~$ <span>ls ~/skills</span></p>
            <section className="umiejetnosci-siatka" translate="no" lang="zxx">
                {umiejetnosci.map(
                    ({ id, logo, nazwa, poziom, procent, link }) => (
                        <a
                            key={id}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card skill">
                            <div className="skill-naglowek">
                                <img className="lang" src={logo} alt={nazwa} />
                                <h3>{nazwa}</h3>
                                <span className="skill-poziom-tekst">
                                    {poziom}
                                </span>
                            </div>
                            <div className="progressbar">
                                <div style={{ width: `${procent}%` }} />
                            </div>
                        </a>
                    ),
                )}
            </section>
        </section>
    );
}

export default Skills;
