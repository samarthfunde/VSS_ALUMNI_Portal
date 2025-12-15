// import React, { useEffect, useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import axios from "axios";
// import { ToastContainer, toast } from 'react-toastify';
// import { FiBook, FiUsers, FiClipboard, FiTool } from 'react-icons/fi';
// import { FaCalendar, FaTimes } from 'react-icons/fa';
// import { useAuth } from '../AuthContext';
// import { useTheme } from '../ThemeContext';
// import imgcs from "../assets/uploads/pd_img.png";
// import { baseUrl } from '../utils/globalurl';
// import ImageSlide from './Slide_Image';
// import { HiOutlineBriefcase } from 'react-icons/hi';
// // import head_cover from "../assets/uploads/head_cover.jpg";
// // import img3 from "../assets/uploads/gallery/img3.jpg"

// const Home = () => {
//     const { theme } = useTheme();
//     const { isLoggedIn, isAdmin } = useAuth();;
//     const [events, setEvents] = useState([]);
//     const location = useLocation();
//     const navigate = useNavigate();

//     useEffect(() => {
//         if (isLoggedIn) {
//             const user_name = localStorage.getItem("user_name");
//             if (location.state && location.state.action === 'homelogin') {
//                 // console.log("location my::",location);
//                 toast.success(`Welcome ${user_name}`);
//             }
//         }
//         if (location.state && location.state.action === 'homelogout') {
//             // console.log("location my::",location);
//             toast.info("Logout Success");
//         }
//         return () => {
//             location
//         }

//     }, [location.state]);

//     useEffect(() => {
//         axios.get(`${baseUrl}auth/up_events`)
//             .then((res) => {
//                 console.log(res.data);
//                 setEvents(res.data);
//             })
//             .catch((err) => console.log(err));
//     }, []);




//     const formatDate = (timestamp) => {
//         const options = {
//             month: 'long',
//             day: 'numeric',
//             year: 'numeric',
//             hour: 'numeric',
//             minute: 'numeric'
//         };
//         return new Date(timestamp).toLocaleDateString('en-US', options);
//     };

//     return (
//         <div>
//             <ToastContainer hideProgressBar="true" position="top-center" pauseOnHover="false" pauseOnFocusLoss="false" />
//             <header className="masthead" style={{ backgroundImage: `url(${imgcs})`, backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundSize: "cover", height: "100vh" }}>
//                 <div className="container h-100">
//                     <div className="row h-100 align-items-center justify-content-center">
//                         <div className="col-lg-8  text-center">
//                             <h1 className="text-white font-weight-bold display-3 mb-4"> Vidyarthi Sahayyak Samiti</h1>
//                             <p className="text-white-75 font-weight-light lead mb-5">Building Relations & Connecting People</p>
//                             {!isAdmin && (
//   <Link 
//     className="btn btn-xl" 
//     style={{ 
//       backgroundColor: "rgba(199, 21, 133, 0.5)", 
//       color: "white", 
//       transition: "0.3s" 
//     }} 
//     onMouseEnter={(e) => e.target.style.backgroundColor = "#C71585"}
//     onMouseLeave={(e) => e.target.style.backgroundColor = "rgba(199, 21, 133, 0.5)"}
//     to="about"
//   >
//     Watch More
//   </Link>
// )}

// {!isLoggedIn && (
//   <Link 
//     className="btn btn-xl ms-2" 
//     style={{ 
//       backgroundColor: "rgba(0, 0, 205, 0.5)", 
//       color: "white", 
//       transition: "0.3s" 
//     }} 
//     onMouseEnter={(e) => e.target.style.backgroundColor = "#0000CD"}
//     onMouseLeave={(e) => e.target.style.backgroundColor = "rgba(0, 0, 205, 0.5)"}
//     to="login"
//   >
//     Login
//   </Link>
// )}

//                             {isLoggedIn && isAdmin && <Link className="btn btn-primary btn-xl" to="dashboard">Admin Dashboard</Link>}
//                             {isLoggedIn && !isAdmin && <Link className="btn btn-info  ms-2   btn-xl" to="account">Profile</Link>}
//                         </div>
//                     </div>
//                 </div>
//             </header>
            
//             <ImageSlide/>

//             <section className={`page-section bg-${theme}`} id="alumni-benefits">
//                 <div className="container">
//                     <div className="text-center">
//                         <h2 className="section-heading text-uppercase">Alumni Benefits</h2>
//                         <h3 className=" card-title text-muted">As a member of the VSS alumni network, you have access to a variety of exclusive services and benefits.</h3>
//                     </div>
//                     <div className="row">
//                         <div className="col-lg-3 col-sm-6 mb-4">
//                             <div className="card h-100 benefit-card">
//                                 <div className="card-body text-center">
//                                     <FiClipboard size={40} className="mb-3 text-primary" />
//                                     <h4 className="card-title">Career Support</h4>
//                                     <p className="card-text">Get assistance with your career goals.</p>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="col-lg-3 col-sm-6 mb-4">
//                             <div className="card h-100 benefit-card">
//                                 <div className="card-body text-center">
//                                     <FiBook size={40} className="mb-3 text-primary" />
//                                     <h4 className="card-title">Mentorship & Guidance</h4>
//                                     <p className="card-text">Alumni can mentor students on career choices, industry trends, and higher studies.</p>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="col-lg-3 col-sm-6 mb-4">
//     <div className="card h-100 benefit-card">
//         <div className="card-body text-center">
//             <HiOutlineBriefcase size={40} className="mb-3 text-primary" />
//             <h4 className="card-title">Internships & Job Opportunities</h4>
//             <p className="card-text">Alumni working in companies often refer students for internships and jobs.</p>
//         </div>
//     </div>
// </div>
//                         <div className="col-lg-3 col-sm-6 mb-4">
//                             <div className="card h-100 benefit-card">
//                                 <div className="card-body text-center">
//                                     <FiUsers size={40} className="mb-3 text-primary  " />
//                                     <h4 className="card-title">Networking & Professional Contacts</h4>
//                                     <p className="card-text">Building such a network early helps in finding jobs, projects, or collaborations.</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             <section className={`py-4 bg-${theme}`} id="upcoming-events">
//                 <div className="container">
//                     <h2 className="section-heading text-center">Upcoming Events</h2>
//                     <hr className="divider my-4" />
//                     {events.length > 0 ? <>
//                         {events.map((e, index) => (
//                             <div className="card event-list" key={index} >
//                                 <div className='banner'>
//                                     <img src="" alt="" />
//                                 </div>
//                                 <div className="card-body">
//                                     <div className="row align-items-center justify-content-center text-center h-100">
//                                         <div className="">
//                                             <h3><b className="filter-txt">{e.title}</b></h3>
//                                             <div><small><p><b><FaCalendar className='me-1 ' />{formatDate(e.schedule)}</b></p></small></div>
//                                             <hr />
//                                             <p className="truncate filter-txt" dangerouslySetInnerHTML={{ __html: e.content }}></p>
//                                             <br />
//                                             <hr className="divider" style={{ maxWidth: "calc(80%)" }} />
//                                             <button className="btn btn-primary float-right read_more" onClick={() => navigate("events/view", { state: { action: "view", data: e } })}>Read More</button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>))}</> : <>
//                         <div className="d-flex flex-column justify-content-center align-items-center">
//                             <h4 className='text-info-emphasis'>No Upcoming Event Available</h4>
//                         </div>
//                     </>}
//                 </div>
//             </section>
            
//         </div>
//     )
// }

// export default Home;


import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import { FiBook, FiUsers, FiClipboard } from 'react-icons/fi';
import { FaCalendar } from 'react-icons/fa';
import { useAuth } from '../AuthContext';
import { useTheme } from '../ThemeContext';
import imgcs from "../assets/uploads/pd_img.png";
import { baseUrl } from '../utils/globalurl';
import ImageSlide from './Slide_Image';
import { HiOutlineBriefcase } from 'react-icons/hi';

const Home = () => {
    const { theme } = useTheme();
    const { isLoggedIn, isAdmin } = useAuth();
    const [events, setEvents] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoggedIn) {
            const user_name = localStorage.getItem("user_name");
            if (location.state && location.state.action === 'homelogin') {
                toast.success(`Welcome ${user_name}`);
            }
        }
        if (location.state && location.state.action === 'homelogout') {
            toast.info("Logout Success");
        }
    }, [location.state]);

    useEffect(() => {
        axios.get(`${baseUrl}auth/up_events`)
            .then((res) => setEvents(res.data))
            .catch((err) => console.log(err));
    }, []);

    const formatDate = (timestamp) => {
        const options = {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric'
        };
        return new Date(timestamp).toLocaleDateString('en-US', options);
    };

    const overlayStyle = {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        zIndex: 1,
    };

    const headerStyle = {
        position: 'relative',
        backgroundImage: `url(${imgcs})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "100vh",
        zIndex: 0,
    };

    const containerStyle = {
        position: 'relative',
        zIndex: 2,
    };

    const benefitCardStyle = {
        transition: 'transform 0.3s ease',
    };

    const benefitCardHoverStyle = {
        transform: 'translateY(-5px)',
    };

    const eventCardStyle = {
        borderLeft: '5px solid #007bff',
        backgroundColor: '#f8f9fa',
        padding: '1.5rem',
        borderRadius: '10px',
        marginBottom: '1.5rem'
    };

    const truncateStyle = {
        maxHeight: '100px',
        overflow: 'hidden'
    };

    return (
        <div>
            <ToastContainer hideProgressBar position="top-center" pauseOnHover={false} pauseOnFocusLoss={false} />

            <header style={headerStyle}>
                <div style={overlayStyle}></div>
                <div className="container h-100" style={containerStyle}>
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-8">
                            <h1 className="text-white font-weight-bold display-3 mb-4">Vidyarthi Sahayyak Samiti</h1>
                            <p className="text-white-75 font-weight-light lead mb-5">Building Relations & Connecting People</p>

                            {!isAdmin && (
                                <Link
                                    className="btn btn-xl me-2"
                                    style={{
                                        backgroundColor: "rgba(199, 21, 133, 0.5)",
                                        color: "white",
                                        transition: "0.3s"
                                    }}
                                    onMouseEnter={e => e.target.style.backgroundColor = "#C71585"}
                                    onMouseLeave={e => e.target.style.backgroundColor = "rgba(199, 21, 133, 0.5)"}
                                    to="about"
                                >
                                    Watch More
                                </Link>
                            )}

                            {!isLoggedIn && (
                                <Link
                                    className="btn btn-xl ms-2"
                                    style={{
                                        backgroundColor: "rgba(0, 0, 205, 0.5)",
                                        color: "white",
                                        transition: "0.3s"
                                    }}
                                    onMouseEnter={e => e.target.style.backgroundColor = "#0000CD"}
                                    onMouseLeave={e => e.target.style.backgroundColor = "rgba(0, 0, 205, 0.5)"}
                                    to="login"
                                >
                                    Login
                                </Link>
                            )}

                            {isLoggedIn && isAdmin && <Link className="btn btn-primary btn-xl ms-2" to="dashboard">Admin Dashboard</Link>}
                            {isLoggedIn && !isAdmin && <Link className="btn btn-info btn-xl ms-2" to="account">Profile</Link>}
                        </div>
                    </div>
                </div>
            </header>

            <ImageSlide />
<br/>
<br/>
<br/>
            <section className={`page-section bg-${theme}`} id="alumni-benefits">
                <div className="container">
                   <div className="text-center mb-5 pt-[100px">
                        
                        <h5 className="section-heading text-uppercase">Alumni Benefits</h5>
                         <hr className="divider my-6"/>
                        <br/>
                        <h6 className="text-muted">As a member of the VSS alumni network, enjoy a variety of exclusive services and benefits.</h6>
                    </div>
                    <div className="row">
                        {[
                            { icon: <FiClipboard size={40} className="text-primary mb-3" />, title: 'Career Support', desc: 'Get assistance with your career goals.' },
                            { icon: <FiBook size={40} className="text-primary mb-3" />, title: 'Mentorship & Guidance', desc: 'Alumni can mentor students on career choices and higher studies.' },
                            { icon: <HiOutlineBriefcase size={40} className="text-primary mb-3" />, title: 'Internships & Jobs', desc: 'Alumni often refer students for internships and jobs.' },
                            { icon: <FiUsers size={40} className="text-primary mb-3" />, title: 'Networking', desc: 'Build professional networks early for job and project opportunities.' }
                        ].map((item, idx) => (
                            <div className="col-lg-3 col-sm-6 mb-4" key={idx}>
                                <div
                                    className="card h-100 text-center"
                                    style={benefitCardStyle}
                                    onMouseEnter={e => e.currentTarget.style.transform = benefitCardHoverStyle.transform}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                                >
                                    <div className="card-body">
                                        {item.icon}
                                        <h4 className="card-title">{item.title}</h4>
                                        <p className="card-text">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`py-4 bg-${theme}`} id="upcoming-events">
                <div className="container">
                    <h2 className="section-heading text-center">Upcoming Events</h2>
                    <hr className="divider my-4" />
                    {events.length > 0 ? events.map((e, index) => (
                        <div className="card" style={eventCardStyle} key={index}>
                            <div className="card-body">
                                <h3><b>{e.title}</b></h3>
                                <p><b><FaCalendar className='me-1' /> {formatDate(e.schedule)}</b></p>
                                <p style={truncateStyle} dangerouslySetInnerHTML={{ __html: e.content }}></p>
                                <button
                                    className="btn btn-primary mt-2"
                                    onClick={() => navigate("events/view", { state: { action: "view", data: e } })}
                                >
                                    Read More
                                </button>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center mt-4">
                            <h4 className='text-info'>No Upcoming Events Available</h4>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
