// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const IsLogin = () => {
//     const navigate = useNavigate();

//     const handleLoginRedirect = () => {
//         navigate('/login', { state: { action: 'navtologin' } });
//     };

//     return (
//         <div className="d-flex flex-column justify-content-center align-items-center vh-100">
//             {/* Using a simple emoji */}
//             <h1 className="display-1">
//                 <span role="img" aria-label="sad emoji">😢</span>
//             </h1>
//             <h2>Please Sign In First</h2>
//             <p className="lead"></p>
//             <button onClick={handleLoginRedirect} className="btn btn-primary d-block mx-auto">
//                 Login
//             </button>
//         </div>
//     );
// };

// export default IsLogin;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const IsLogin = () => {
    const navigate = useNavigate();
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setIsAnimating(true);
    }, []);

    const handleLoginRedirect = () => {
        setIsAnimating(false);
        setTimeout(() => {
            navigate('/login', { state: { action: 'navtologin' } });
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
        padding: '40px 50px',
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
        background: 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
    };

    // Emoji container with animation
    const emojiContainerStyle = {
        fontSize: '72px',
        marginBottom: '15px',
        display: 'flex',
        justifyContent: 'center',
        animation: 'pulse 2s infinite',
    };

    // Heading styles
    const headingStyle = {
        fontSize: '28px',
        fontWeight: '600',
        color: '#333',
        margin: '10px 0 5px',
    };

    // Subtext styles
    const subtextStyle = {
        fontSize: '16px',
        color: '#666',
        lineHeight: '1.6',
        margin: '0 0 30px',
    };

    // Button styles with hover effect
    const [isHovered, setIsHovered] = useState(false);
    
    const buttonStyle = {
        background: isHovered 
            ? 'linear-gradient(90deg, #8E54E9 0%, #4776E6 100%)' 
            : 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        padding: '12px 36px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: isHovered 
            ? '0 8px 15px rgba(71, 118, 230, 0.3)' 
            : '0 5px 15px rgba(71, 118, 230, 0.2)',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
    };

    // Media query for responsive adjustments
    const mediaQueryStyle = `
        @media (max-width: 768px) {
            .login-card {
                padding: 30px 20px;
            }
            .emoji-container {
                font-size: 60px;
            }
            .heading {
                font-size: 24px;
            }
        }
        @media (max-width: 480px) {
            .login-card {
                padding: 25px 15px;
                width: 95%;
            }
            .emoji-container {
                font-size: 50px;
            }
            .login-container {
                padding: 20px 10px;
            }
        }
    `;

    return (
        <div style={containerStyle} className="login-container">
            <div style={cardStyle} className="login-card">
                <div style={cardBorderStyle}></div>
                <div style={emojiContainerStyle} className="emoji-container">
                    <span role="img" aria-label="sad emoji" style={{
                        animation: 'bounce 1.5s ease infinite',
                        display: 'inline-block',
                    }}>😢</span>
                </div>
                <h2 style={headingStyle} className="heading">Sign In Required</h2>
                <p style={subtextStyle}>
                    Please sign in to access this content. It only takes a moment!
                </p>
                <button 
                    onClick={handleLoginRedirect} 
                    style={buttonStyle}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    Sign In
                </button>
            </div>
            <style>
                {`
                    @keyframes bounce {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-15px); }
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

export default IsLogin;