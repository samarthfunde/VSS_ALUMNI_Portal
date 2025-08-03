// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import logo from "../assets/uploads/logo.png"
// import { baseUrl } from '../utils/globalurl';

// const About = () => {
//   const [system, setSystem] = useState([]);


//   useEffect(() => {
//     // axios.get('http://localhost:3000/auth/settings')
//     axios.get(`${baseUrl}auth/settings`)
//       .then((res) => {
//         setSystem(res.data);
//         console.log(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, []);


//   return (
//     <>
//  <header className="masthead">
//   <div className="container">
//     {/* <div className="row align-items-center justify-content-center">
//       <div className="col-lg-6 text-center">
//         <img src={logo} className='aboutlogo img-fluid' alt="logo" />
//       </div>
//     </div> */}
//     <div className="row mt-5  h-100 align-items-center justify-content-center text-center">
//       <div className="col-lg-10 align-self-end mb-4" style={{ background: "#0000002e", borderRadius: "10px", padding: "20px" }}>
//         <h2 className="text-uppercase text-white font-weight-bold">About Us</h2>
//         <hr className="divider my-4" />
//         <p className="text-white-75 text-light mb-5"> Welcome to VSS</p>
//       </div>
//     </div>
//   </div>
// </header>




//       {system.length > 0 && (
//         <section className="page-section">
//           <div className="container">
//             <h2 className='text-center'>{system[0].name}</h2>
//             <br />
//             <p dangerouslySetInnerHTML={{ __html: system[0].about_content }}></p>
//           </div>
//         </section>
//       )}
//     </>
//   )
// }

// export default About;




import axios from 'axios';
import React, { useEffect, useState } from 'react';
import logo from "../assets/uploads/logo.png";
import { baseUrl } from '../utils/globalurl';

const About = () => {
  const [system, setSystem] = useState([]);

  useEffect(() => {
    axios.get(`${baseUrl}auth/settings`)
      .then((res) => {
        setSystem(res.data);
      //  console.log(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <header className="masthead">
        <div className="container">
          <div className="row mt-5 h-100 align-items-center justify-content-center text-center">
            <div className="col-lg-10 align-self-end mb-4" style={{ background: "#0000002e", borderRadius: "10px", padding: "20px" }}>
              <h2 className="text-uppercase text-white font-weight-bold">About Us</h2>
              <hr className="divider my-4" />
              <p className="text-white-75 text-light mb-5">Welcome to VSS</p>
            </div>
          </div>
        </div>
      </header>

      <section className="page-section" style={{
        background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
        padding: '50px 0',
        borderTop: '1px solid rgba(0, 0, 0, 0.05)'
      }}>
        <div className="container">
          <h3 className="text-center mb-4" style={{
            color: '#333',
            fontWeight: '500',
            position: 'relative'
          }}>
            Alumni-VSS
          </h3>
          <div style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
            margin: '0 auto 30px',
            borderRadius: '2px'
          }}></div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div style={{
                background: 'white',
                borderRadius: '8px',
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
                padding: '30px',
                marginBottom: '30px',
                lineHeight: '1.8',
                color: '#555',
                fontSize: '1.05rem'
              }}>
                <p>
                  Vidyarthi Sahayyak Samiti (SAMITI) is a non-Government charitable organization set up in 1955 at Pune 
                  (Maharashtra state / India) by Dr. Achyutrao Apte and his colleagues and provides lodging, boarding facilities 
                  at a nominal cost to students (boys and girls) from economically weaker section of society coming to Pune to 
                  pursue higher education.
                </p>
                
                <p>
                  SAMITI also conducts various educational and other programmes aimed at personality development and character 
                  building for the benefit of the students.
                </p>
                
                <p>
                  Vidyarthi Sahayyak Samiti (Popularly knows as 'Samiti') is a public charitable trust located in Pune, 
                  Maharashtra state, India. Registration No : E 219 under section 50 A (3) of the Public Trusts Act 1950.
                </p>
              </div>
              
              {/* Vision and Motive Cards */}
              <div className="row mt-4">
                <div className="col-md-6 mb-4">
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
                    padding: '25px',
                    height: '100%',
                    borderTop: '4px solid #4776E6'
                  }}>
                    <h3 className="text-center mb-3" style={{color: '#333'}}>Our Vision</h3>
                    <div style={{
                      width: '40px',
                      height: '3px',
                      background: 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
                      margin: '0 auto 20px',
                      borderRadius: '2px'
                    }}></div>
                    <p style={{color: '#555', textAlign: 'center'}}>
                      Creating a supportive educational ecosystem where every student, regardless of economic background, 
                      can access quality education and develop into responsible citizens who contribute meaningfully to society.
                    </p>
                  </div>
                </div>
                <div className="col-md-6 mb-4">
                  <div style={{
                    background: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
                    padding: '25px',
                    height: '100%',
                    borderTop: '4px solid #8E54E9'
                  }}>
                    <h3 className="text-center mb-3" style={{color: '#333'}}>Our Motive</h3>
                    <div style={{
                      width: '40px',
                      height: '3px',
                      background: 'linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)',
                      margin: '0 auto 20px',
                      borderRadius: '2px'
                    }}></div>
                    <p style={{color: '#555', textAlign: 'center'}}>
                      To empower students through affordable accommodation, mentorship, and holistic development programs 
                      that build character, instill values, and prepare them for leadership roles in their communities and beyond.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
};

export default About;