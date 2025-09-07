import React from "react";

export const Header = () => {
    return (
        <header style={{backgroundColor : "red" , padding : '10px'}}>
            <h1>Aravindan</h1>
            <p>Full-Stack Developer | MERN | React Native</p>

            <nav>
                <ul>
                    <li><a href="#about">About</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
};
