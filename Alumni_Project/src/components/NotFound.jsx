// import React from 'react';
// import {useNavigate } from 'react-router-dom';

// const NotFound = () => {
//     // const location = useLocation();
//     const navigate = useNavigate();

//   return (
//     <div className="d-flex flex-column justify-content-center align-items-center vh-100">
//       <h1 className="display-1"><span role="img" aria-label="sad emoji">😢</span></h1>
//       <h2>Page Not Found</h2>
//      <br></br>
//       <button onClick={() => navigate(-1)} className="btn btn-primary d-block mx-auto">Head back</button>
//     </div>
//   )
// }

// export default NotFound;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();
    const [isAnimating, setIsAnimating] = useState(false);
    
    useEffect(() => {
        setIsAnimating(true);
    }, []);

    const handleNavigation = () => {
        setIsAnimating(false);
        setTimeout(() => {
            navigate(-1);
        }, 300);
    };

    // Updated container styles with proper spacing
    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh', // Reduced from 100vh to avoid overlapping
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e8eaec 100%)',
        padding: '30px',
        marginTop: '80px', // Add space after the header
       
        transition: 'opacity 0.5s ease',
        opacity: isAnimating ? '1' : '0',
    };

    // Card style with shadow and border radius
    const cardStyle = {
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        padding: '30px 50px',
        maxWidth: '500px',
        width: '90%',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(0, 0, 0, 0.05)',
    };

    // Card with subtle gradient border effect
    const cardBorderStyle = {
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        height: '4px',
        background: 'linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%)',
    };

    // 404 number style
    const errorNumberStyle = {
        fontSize: '60px',
        fontWeight: '800',
        margin: '10px 0',
        background: 'linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        display: 'inline-block',
    };

    // Emoji container with animation
    const emojiContainerStyle = {
        fontSize: '72px',
        marginBottom: '10px',
        display: 'flex',
        justifyContent: 'center',
        animation: 'pulse 2s infinite',
    };

    // Heading styles
    const headingStyle = {
        fontSize: '28px',
        fontWeight: '600',
        color: '#333',
        margin: '0 0 25px',
    };

    // Button styles with hover effect
    const [isHovered, setIsHovered] = useState(false);
    
    const buttonStyle = {
        background: isHovered 
            ? 'linear-gradient(90deg, #FF8E53 0%, #FF6B6B 100%)' 
            : 'linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        padding: '12px 36px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: isHovered 
            ? '0 8px 15px rgba(255, 107, 107, 0.3)' 
            : '0 5px 15px rgba(255, 107, 107, 0.2)',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    // Arrow back icon style
    const arrowStyle = {
        marginRight: '8px',
        fontSize: '18px',
        transition: 'transform 0.3s ease',
        transform: isHovered ? 'translateX(-3px)' : 'translateX(0)',
    };

    // Media query for responsive adjustments
    const mediaQueryStyle = `
        @media (max-width: 768px) {
            .error-card {
                padding: 30px 20px;
            }
            .error-number {
                font-size: 50px;
            }
            .emoji-container {
                font-size: 60px;
            }
            .heading {
                font-size: 24px;
            }
        }
        @media (max-width: 480px) {
            .error-card {
                padding: 25px 15px;
                width: 95%;
            }
            .error-number {
                font-size: 40px;
            }
            .emoji-container {
                font-size: 50px;
            }
            .error-container {
                padding: 20px 10px;
            }
        }
    `;

    return (
        <div style={containerStyle} className="error-container">
            <div style={cardStyle} className="error-card">
                <div style={cardBorderStyle}></div>
                <div style={errorNumberStyle} className="error-number">404</div>
                <div style={emojiContainerStyle} className="emoji-container">
                    <span role="img" aria-label="confused emoji" style={{
                        animation: 'swing 2s ease infinite',
                        display: 'inline-block',
                    }}>😕</span>
                </div>
                <h2 style={headingStyle} className="heading">Page Not Found</h2>
                <button 
                    onClick={handleNavigation} 
                    style={buttonStyle}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <span style={arrowStyle}>←</span> Go Back
                </button>
            </div>
            <style>
                {`
                    @keyframes swing {
                        0%, 100% { transform: rotate(-5deg); }
                        50% { transform: rotate(5deg); }
                    }
                    @keyframes pulse {
                        0% { opacity: 1; }
                        50% { opacity: 0.8; }
                        100% { opacity: 1; }
                    }
                    ${mediaQueryStyle}
                `}
            </style>
        </div>
    );
};

export default NotFound;