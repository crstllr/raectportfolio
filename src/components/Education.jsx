import React from "react"
import "../components-styles/Education.css"
function Education() {
    return(
        <div class = "Education">
               <h1 class = "heading">MY <span>EDUCATION</span></h1>
    
            <div class = "box-container">
                <div class = "box">
                    <span>2010 - 2017</span>
                    <h3>Southville 1 Elementary School</h3>
                    <p>Such a great days when I'm a kid</p>
                </div>
    
                <div class = "box">
                    <span>2017 - 2021</span>
                    <h3>Southville 1 Integrated National High School</h3>
                    <p>Great year not until corona virus came</p>
                </div>
    
                <div class = "box">
                    <span>2021 - 2023</span>
                    <h3>Cabuyao Institute of Technology</h3>
                    <p>I met one of my classmates that help a lot</p>
                </div>
    
                <div class = "box">
                    <span>2023 - current</span>
                    <h3>University of Cabuyao(PNC)</h3>
                    <p>I thought my year will be chaos but when I known my classmaters as my friends it become little chaos</p>
                </div>
            </div>
        </div>
    );
}

export default Education;