import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from '@fortawesome/free-solid-svg-icons'

const Navbar = ({ setStatus }) => {
    const [userId, setUserId] = useState("");
    const navigate = useNavigate();

    useEffect(() => {

        const userInfo = JSON.parse(localStorage.getItem("userinfo"));

        setUserId(userInfo?.userId);
    }, []);


    const Logout = () => {
        localStorage.removeItem("userinfo");
        setStatus(false);
        navigate('/login');
        return;
    }
    return (
        <>
            <nav className="navbar navbar-expand-lg p-3  pb-0 ps-0 sticky-top  " style={{ zIndex: 1030 }}>
                <div className="container-fluid">
                <a className="navbar-brand mb-3" href="#"><img className='logo-img' src='./img/logo.png'></img></a>
                    <button className="navbar-toggler ms-auto " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        {/* <ul className="navbar-nav me-auto ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link " aria-current="page" href="/">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/about">About </a>
                            </li>
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Dropdown
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Action</a></li>
                                    <li><a className="dropdown-item" href="#">Another action</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
                            </li>
                        </ul> */}
                        <div className='me-auto ms-auto'>
                        <form className="d-flex">
                            <input className="form-control me-2 search-box" type="search" placeholder="Search" aria-label="Search" />
                                <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                        </div>

                        <div className='d-flex me-5'>

                        <FontAwesomeIcon icon={faBell} style={{ color: '#261fb3'}} size="lg" />
                        </div>
                        
                        <div className='d-flex'>

                      
                            {/* <h6 className='pt-2 me-2'>username : {userId}</h6> */}
                            <button className="btn btn-outline-danger" onClick={Logout} >Logout</button>
                        </div>


                    </div>
                </div>
            </nav>
        </>
    );
}
export default Navbar;