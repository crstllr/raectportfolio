import React from "react"
import "../components-styles/About.css"
function About() {
    return(
     <div class = "about">
        <h1 class = "heading"><span>ABOUT</span> ME</h1>

            <div class = "row">
                <div class = "info">
                    <h3><span>Name: </span>Crystller Ortiz</h3>
                    <h3><span>Section: </span>1CS-D</h3>
                    <h3><span>Gender: </span>Male</h3>
                    <h3><span>Age: </span>19</h3>
                    <h3><span>Program: </span>Bachelor of Science in Computer Science</h3>
                
                </div>
    
                <div class = "counter">
                    <div class = "box">
                        <h3>I was born at the Makati Lying-In Clinic</h3>
                        <span>Birthplace</span>
                       
                    </div>
    
                    <div class = "box">
                        <h3>Filipino</h3>
                        <span>Nationality</span>
                    </div>
    
                    <div class = "box">
                        <h3><ul>
                            <li>Cooking</li>
                            <li>Basic java</li>
                            <li>Basic HTML</li>
                            <li>Basic CSS</li>
                        </ul></h3>
                        <span>Skils</span>
                    </div>
    
                    <div class = "box">
                         <h3>August 06 2024</h3>
                         <span>Birthday</span>
                       
                    </div>
                </div>
            </div>
            </div>
    );
}

export default About;