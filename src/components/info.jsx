export default function Info() {
    return(
    <>
    <div className="business-card">
       <img src="/linkedinedit.jpg" alt="image"/>
       <div className="basic-intro">
          <h1>Danish Rizwan</h1>
          <h2>Full Stack Developer</h2> 
       </div>
       <div className="buttons">
          <a href="mailto:danishrizwan621@gmail.com"> <button type="submit" name="Email" className="email"><img src="/email-svgrepo-com.svg" alt="Email" className="btn-icon"/><span>Email</span></button></a>
          <a href="https://www.linkedin.com/in/muhammaddanishrizwan/" target="_blank" rel="noopener noreferrer" className="linkedin-btn"> <button type="submit" name="Linkedin" className="linkedin"> <img src="/linkedin-svgrepo-com.svg" alt="Linkedin" className="btn-icon"/><span>LinkedIn</span></button> </a>
       </div>
       <div className="about-section">
          <h4>About</h4>
          <p>Full-stack developer skilled in React, JavaScript, and Django. Builds complete web applications from frontend UI to backend systems. CS50-trained with a passion for clean code and problem-solving.</p>
       </div>
        
       
     </div>
    </>
    )
}