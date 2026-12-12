import { NavLink } from "react-router-dom";

function Header() {
    return (
        <header>
            <section className="left">
                <a
                    href="https://github.com/JexxyPL"
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                        className="portl"
                        src="https://avatars.githubusercontent.com/u/164803938"
                        alt="JexxyPL avatar"
                    />
                </a>
                <h1 id="nickname">JexxyPL</h1>
            </section>
            <section className="right">
                <nav translate="no" lang="zxx">
                    <NavLink
                        className="nag"
                        to="/">
                        About Me
                    </NavLink>
                    <NavLink
                        className="nag"
                        to="/projects">
                        Projects
                    </NavLink>
                </nav>
            </section>
        </header>
    );
}

export default Header;
