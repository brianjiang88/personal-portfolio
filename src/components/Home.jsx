import React from 'react';
import './Home.css';

import profPic from '../assets/main-tower-stairs-4.PNG';
import instaIcon from '../assets/insta-icon-2.png';
import linkedinIcon from '../assets/linkedin-icon.png';
import ytIcon from '../assets/youtube-icon.png';

function Home() {
    return (
        <>
        <main>
        <section id="about-me">
            <div className="profile-card">
            <div className="profile-pic">
                <img src={profPic}/>
                <p>Me in May 2025</p>
            </div>
            <div className="identity-text">
                <h1> Brian Jiang </h1>
                <p className="contact-email"> brianjiang@utexas.edu </p>
                <p className="contact-phone"> (817) 239-4096 </p>
            </div>
            </div>
        </section>

        {/* <div className="ticks"></div> */}
        {/* <section id="spacer"></section> */}

        <div className="Description">
            <p>
                I am pursuing an M.S. in Computer Science at <a href="https://www.utexas.edu/" target="_blank">UT Austin</a> through the 
                Integrated 5-Year BS/MS Program. My primary interests are in 
                Theoretical Computer Science and Machine Learning. 
            </p>
            
            <p>
                Outside of CS, I am passionate about taekwondo, working out, 
                cooking, playing piano, and listening to mandopop (listen to my recent favorite 
                song <a href="https://open.spotify.com/album/10nb20EI7ffUQHbh7ydVpD?si=yO3P6HGbSyGo_zLWUhzNlw" target="_blank">here!</a>).
            </p>

            <p>
                Before UT, I attended the Texas Academy of Mathematics and Science 
                (<a href="https://tams.unt.edu/index.html" target="_blank">TAMS</a>) at the 
                University of North Texas.
            </p>
            </div>

        <section id="socials">
            <div className="social-links">
            <a href="https://www.instagram.com/brian.bowei.jiang/" target="_blank">
                <img src={instaIcon}/>
            </a>
            <a href="https://www.linkedin.com/in/brianjiang88/" target="_blank">
                <img src={linkedinIcon}/>
            </a>
            <a href="https://www.youtube.com/@brianjiang2856" target="_blank">
                <img src={ytIcon}/>
            </a>
            </div>
        </section>
        </main>
        </>
    )
}

export default Home;


