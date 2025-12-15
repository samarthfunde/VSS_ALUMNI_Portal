import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import defaultavatar from "../assets/uploads/defaultavatar.jpg";
import checkTick from "../assets/check_tick.png";
import crossIcon from "../assets/cross_icon.png";
import { baseUrl } from '../utils/globalurl';
import { useAuth } from '../AuthContext';

const AlumniList = () => {
    const [alumniList, setAlumniList] = useState([]);
    const [filteredAlumni, setFilteredAlumni] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedAlumni, setSelectedAlumni] = useState(null);
    const [connectionStatuses, setConnectionStatuses] = useState({});
    const { isAdmin, isAlumnus, isStudent } = useAuth();
    const currentUserId = localStorage.getItem("user_id"); 
    const [isVerifiedAlumni, setIsVerifiedAlumni] = useState(false); 

    useEffect(() => {
        if (isAlumnus && currentUserId) {
            axios.get(`${baseUrl}auth/check-alumni-verified/${currentUserId}`)
                .then(res => setIsVerifiedAlumni(res.data))
                .catch(() => setIsVerifiedAlumni(false)); 
        }
    }, [isAlumnus, currentUserId]);

    useEffect(() => {
        axios.get(`${baseUrl}auth/alumni_list`)
            .then((res) => {
                setAlumniList(res.data);
                setFilteredAlumni(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        if (!currentUserId) return;
        axios.get(`${baseUrl}auth/connection/status/${currentUserId}`)
            .then((res) => {
                const statuses = {};
                res.data.connections.forEach(conn => {
                    statuses[conn.userId] = conn.status;
                });
                setConnectionStatuses(statuses);
            })
            .catch((err) => console.error("Error fetching connection statuses:", err));
    }, [currentUserId]);

    useEffect(() => {
        if (alumniList.length > 0) {
            const filteredList = alumniList.filter(list =>
                list.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                list.course?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                list.batch?.toString().toLowerCase().includes(searchQuery.toLowerCase()) ||
                list.connected_to?.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredAlumni(filteredList);
        }
    }, [searchQuery, alumniList]);

    const openModal = (alumni) => {
        setSelectedAlumni(alumni);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedAlumni(null);
    }; 

   const handleConnect = (receiverId) => { 
  const senderId = localStorage.getItem("user_id");
  if (!senderId) {
    toast.error('User not logged in');
    return;
  }

  axios.post(`${baseUrl}auth/connection/send`, {
    sender_id: senderId,
    receiver_id: receiverId,
  })
  .then((res) => { 
    toast.success(res.data.message || 'Connection request sent!');
    setConnectionStatuses(prev => ({
      ...prev,
      [receiverId]: 'pending'
    }));
  })
  .catch((err) => { 
    const msg = err.response?.data?.message || "Something went wrong";
    toast.error(msg);
  });
};

    const renderConnectionButton = (alumniUserId) => {
        const status = connectionStatuses[alumniUserId];
        if (status === 'accepted') {
            return <button className="btn btn-success" disabled>Connected</button>;
        } else if (status === 'pending' || status === 'rejected') {
            return <button className="btn btn-warning" disabled>Pending</button>;
        } else {
            return (
                <button className="btn btn-primary" onClick={() => handleConnect(alumniUserId)}>
                    Connect
                </button>
            );
        }
    };

    if (isAlumnus && isVerifiedAlumni === false) {
        return (
            <>
                <ToastContainer />
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
                    <div className="text-center p-4 bg-light shadow-sm rounded">
                        <h4>You are not verified to view the alumni list.</h4>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <ToastContainer position="top-center" autoClose={3000} />
            
            <header className="masthead">
                <div className="container-fluid h-100">
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-8 align-self-end mb-4 page-title">
                            <h3 className="text-white">Alumni List</h3>
                            <hr className="divider my-4" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Search Bar */}
            <div className="container-fluid mt-4 px-2">
                <div className="card mb-4">
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-8 col-sm-12 mb-2">
                                <div className="input-group mb-md-0">
                                    <div className="input-group-prepend">
                                        <span className="input-group-text">
                                            <FaSearch />
                                        </span>
                                    </div>
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        type="text"
                                        className="form-control"
                                        placeholder="Filter name, course, batch"
                                    />
                                </div>
                            </div>
                            <div className="col-md-4 col-sm-12">
                                <button className="btn btn-primary btn-block">
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alumni Cards */}
            <div className="row px-2">
                {filteredAlumni.length > 0 ? (
                    filteredAlumni
                        .filter(a => isAdmin || ((isStudent || isAlumnus) && a.status === 1))
                        .map((a, index) => (
                            <div className="col-md-4 mb-4 px-2" key={index}>
                                <div className="card h-100 shadow-sm d-flex flex-column">
                                    <center className="pt-3">
                                        <img
                                            src={a.avatar ? `${baseUrl}${a.avatar}` : defaultavatar}
                                            alt="avatar"
                                            className="card-img-top img-fluid alimg"
                                            style={{
                                                maxWidth: '120px',
                                                maxHeight: '120px',
                                                borderRadius: '50%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </center>
                                    <div className="card-body d-flex flex-column justify-content-between">
                                        <div className="d-flex align-items-center justify-content-start mb-2">
                                            <h5 className="card-title mb-0 mr-2">{a.name}</h5>
                                            {isAdmin && (
                                                <img
                                                    src={a.status === 1 ? checkTick : crossIcon}
                                                    alt="Status"
                                                    style={{ width: '38px', height: '38px' }}
                                                />
                                            )}
                                        </div>
                                        <div>
                                            {a.course && <p><strong>Course:</strong> {a.course}</p>}
                                            {a.batch && a.batch !== "0000" && <p><strong>Batch:</strong> {a.batch}</p>}
                                            {a.connected_to && <p><strong>Currently working in/as:</strong> {a.connected_to}</p>}
                                        </div>
                                        <div className="mt-auto pt-3 d-flex justify-content-center gap-3">
                                            <button className="btn btn-outline-primary" onClick={() => openModal(a)}>
                                                Show
                                            </button>
                                            {localStorage.getItem("user_name") !== a.name && renderConnectionButton(a.user_id)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <div className="alert alert-info" style={{ fontSize: '18px' }}>
                            <i className="fa fa-exclamation-circle mr-2"></i> No Data Found
                        </div>
                    </div>
                )}
            </div>

            {/* Modal */}
            {showModal && selectedAlumni && (
                <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '800px' }}>
                        <div className="modal-content" style={{ borderRadius: '10px' }}>
                            <div className="modal-header">
                                <h5 className="modal-title">{selectedAlumni.name}</h5>
                                <button type="button" className="close" onClick={closeModal}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                {selectedAlumni.course && <p><strong>Course:</strong> {selectedAlumni.course}</p>}
                                {selectedAlumni.batch && selectedAlumni.batch !== "0000" && <p><strong>Batch:</strong> {selectedAlumni.batch}</p>}
                                {selectedAlumni.connected_to && <p><strong>Currently working in/as:</strong> {selectedAlumni.connected_to}</p>}
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={closeModal}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AlumniList;
