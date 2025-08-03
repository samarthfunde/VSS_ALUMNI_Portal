// import React from "react";
// import '../styles/Footer.css';
// import { Link } from 'react-router-dom';
// import fb from '../assets/fb.png';
// import twitter from '../assets/twitter.png';
// import insta from '../assets/insta.png';
// import linkedin from '../assets/linkedin.png';
// import yt from '../assets/yt.png';

// const Footer = () => {
//   return (
//     <div className="footer">
//       <div className="sb_footer section_padding">

//         <div className="footer_links_centered">
//           <Link to="/"><p>Home</p></Link>
//           <Link to="/alumni"><p>Alumni</p></Link>
        
//           <Link to="/gallery"><p>Gallery</p></Link>
//           <Link to="/jobs"><p>Jobs</p></Link>
//           <Link to="/forums"><p>Forums</p></Link>
//           <Link to="/about"><p>About</p></Link>
//           <Link to="/mynetwork"><p>My Network</p></Link>

//           {/* <a
//     href="https://mvmsamiti.org/donation/"
//     className="donate-button"
//     onClick={() => window.location.href = "https://mvmsamiti.org/donation/"}
//   >
//     <p>Donate</p>
//   </a> */}
//         </div>

//         <div className="socialmedia_centered">
//           <a href="https://www.facebook.com/VidyarthiSahayakSamiti" target="_blank" rel="noopener noreferrer">
//             <img src={fb} alt="fb" />
//           </a>
         
//           <a href="https://x.com/i/flow/login?redirect_after_login=%2FSamitiOfficial" target="_blank" rel="noopener noreferrer">
//             <img src={twitter} alt="twitter" />
//           </a>
//           <a href="https://www.linkedin.com/company/vidyarthi-sahayyak-samiti-pune/" target="_blank" rel="noopener noreferrer">
//             <img src={linkedin} alt="linkedin" />
//           </a>
//           <a href="https://www.instagram.com/vidyarthi_sahayyak_samiti/" target="_blank" rel="noopener noreferrer">
//             <img src={insta} alt="insta" />
//           </a>
//           <a href="https://www.youtube.com/channel/UC2Eo8WW7qWz7ki2QyPR5NxA" target="_blank" rel="noopener noreferrer">
//             <img src={yt} alt="yt" />
//           </a>
          
//         </div>

//         <hr />

//         <div className="sb_footer-below centered_text">
//           <p>
//             Vidyarthi Sahayyak Samiti | @ 2025 All Rights Reserved | Developed By Students
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Footer;

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import fb from '../assets/fb.png';
import twitter from '../assets/twitter.png';
import insta from '../assets/insta.png';
import linkedin from '../assets/linkedin.png';
import yt from '../assets/yt.png';

const Footer = () => {
  // State for hover effects on navigation links
  const [hoveredLink, setHoveredLink] = useState(null);
  // State for hover effects on social media icons
  const [hoveredSocial, setHoveredSocial] = useState(null);
  // Get the navigate function and location from React Router
  const navigate = useNavigate();
  const location = useLocation();
  
  // Effect to ensure page always starts from top when location changes
  useEffect(() => {
    // Scroll to top immediately when the component mounts or location changes
    window.scrollTo(0, 0);
    
    // Add a more forceful scroll reset with a slight delay to ensure it works
    const scrollTimeout = setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });
    }, 50);
    
    return () => clearTimeout(scrollTimeout);
  }, [location.pathname]);

  // Container styles - removed marginTop to eliminate white space
  const footerContainerStyle = {
    background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
    borderTop: '1px solid rgba(0, 0, 0, 0.05)',
    width: '100%',
    padding: '0',
  };

  // Section padding - reduced padding to make footer shorter
  const sectionPaddingStyle = {
    padding: '25px 60px 15px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  // Footer links container - reduced spacing
  const footerLinksStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '20px',
  };

  // Base link style
  const linkBaseStyle = {
    color: '#555',
    fontSize: '14px',
    fontWeight: '500',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    padding: '4px 8px',
    borderRadius: '4px',
    cursor: 'pointer',
  };

  // Social media container - reduced spacing
  const socialMediaContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    margin: '20px 0',
  };

  // Base social icon style - reduced size
  const socialIconBaseStyle = {
    width: '36px',
    height: '36px',
    transition: 'all 0.3s ease',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
    background: 'white',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '7px',
  };

  // Social icon image style
  const socialIconImgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  };

  // Divider style
  const dividerStyle = {
    border: 'none',
    height: '1px',
    background: 'linear-gradient(90deg, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.03) 100%)',
    margin: '15px 0',
  };

  // Copyright text style
  const copyrightStyle = {
    textAlign: 'center',
    color: '#777',
    fontSize: '13px',
    padding: '8px 0 12px',
    fontWeight: '400',
  };

  // Get the current year
  const currentYear = new Date().getFullYear();
  
  // Function to handle smooth page transitions
  const handleLinkClick = (e, path) => {
    e.preventDefault(); // Prevent default navigation
    
    // First scroll to top immediately before any transition starts
    window.scrollTo(0, 0);
    
    // Add a fade-out effect
    document.body.style.opacity = '0.7';
    
    // Navigate programmatically
    navigate(path);
      
    // Fade back in and ensure we're at the top
    setTimeout(() => {
      // Ensure we're still at the top after navigation
      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });
      document.body.style.opacity = '1';
    }, 300);
  };

  return (
    <div style={footerContainerStyle}>
      <div style={sectionPaddingStyle}>
        <div style={footerLinksStyle}>
          {[
            { path: "/", label: "Home" },
            { path: "/alumni", label: "Alumni" },
            { path: "/gallery", label: "Gallery" },
            { path: "/jobs", label: "Jobs" },
            { path: "/forums", label: "Forums" },
            { path: "/about", label: "About" },
            { path: "/mynetwork", label: "My Network" },
          ].map((item, index) => (
            <a 
              key={index}
              onClick={(e) => handleLinkClick(e, item.path)}
              style={{
                ...linkBaseStyle,
                color: hoveredLink === index ? '#4776E6' : '#555',
                fontWeight: hoveredLink === index ? '600' : '500',
                background: hoveredLink === index ? 'rgba(71, 118, 230, 0.05)' : 'transparent',
                transform: hoveredLink === index ? 'translateY(-2px)' : 'translateY(0)',
              }}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div style={socialMediaContainerStyle}>
          {[
            { url: "https://www.facebook.com/VidyarthiSahayakSamiti", icon: fb, alt: "Facebook" },
            { url: "https://x.com/i/flow/login?redirect_after_login=%2FSamitiOfficial", icon: twitter, alt: "Twitter" },
            { url: "https://www.linkedin.com/company/vidyarthi-sahayyak-samiti-pune/", icon: linkedin, alt: "LinkedIn" },
            { url: "https://www.instagram.com/vidyarthi_sahayyak_samiti/", icon: insta, alt: "Instagram" },
            { url: "https://www.youtube.com/channel/UC2Eo8WW7qWz7ki2QyPR5NxA", icon: yt, alt: "YouTube" },
          ].map((social, index) => (
            <a 
              key={index}
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                ...socialIconBaseStyle,
                transform: hoveredSocial === index ? 'translateY(-5px)' : 'translateY(0)',
                boxShadow: hoveredSocial === index 
                  ? '0 8px 15px rgba(0, 0, 0, 0.1)' 
                  : '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              onMouseEnter={() => setHoveredSocial(index)}
              onMouseLeave={() => setHoveredSocial(null)}
            >
              <img 
                src={social.icon} 
                alt={social.alt} 
                style={socialIconImgStyle} 
              />
            </a>
          ))}
        </div>

        <hr style={dividerStyle} />

        <div style={copyrightStyle}>
          <p>
            Vidyarthi Sahayyak Samiti | © {currentYear} All Rights Reserved | Developed By Students
          </p>
          <div style={{
            width: '40px',
            height: '3px',
            background: 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
            margin: '12px auto',
            borderRadius: '2px',
          }}></div>
        </div>
      </div>
      
      {/* Add global styles for page transitions */}
      <style dangerouslySetInnerHTML={{
        __html: `
          body {
            transition: opacity 0.3s ease;
          }
          
          /* Apply consistent page transition for all routes */
          .page-content {
            animation: fadeIn 0.4s ease-out;
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          
          /* Force scroll position to top when navigation occurs */
          html, body {
            scroll-behavior: auto;
            overflow-x: hidden;
          }
          
          /* This helps ensure the page always scrolls from the top */
          #root {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
          }
        `
      }} />
    </div>
  );
};

export default Footer;