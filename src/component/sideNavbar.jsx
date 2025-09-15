import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faLock, faPhone, faGear ,faFileInvoice } from '@fortawesome/free-solid-svg-icons';
import { faClipboard } from '@fortawesome/free-regular-svg-icons'


const Sidebar = ({ setStatus }) => {
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  useEffect(() => {

    const userInfo = JSON.parse(localStorage.getItem("userinfo"));

    setUserId(userInfo?.userName);
  }, []);


  const Logout = () => {

    localStorage.removeItem("userinfo");
    setStatus(false);
    navigate('/login');

  }


  const handleToggleSidebar = (e) => {
    e.preventDefault();
    console.log("Sidebar toggle clicked"); // Replace with actual toggle logic
  };

  return (


    <>



      <div className=" d-flex flex-column  collapse  sidebar  p-3 pt-0 pb-0">

        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => " nav-link  ps-3 " + (isActive ? "active" : "text-dark")} end  ><span className='pe-3'><FontAwesomeIcon icon={faHouse} /></span> Dashboard </NavLink>

          </li>
          <li><NavLink to="/Billing" className={({ isActive }) => "nav-link  ps-3 " + (isActive ? "active" : "text-dark")}><span className='pe-3'>    <FontAwesomeIcon size='lg' icon={faClipboard} />   </span> Billing</NavLink></li>


          <li>
            <NavLink to="/about" className={({ isActive }) => "nav-link ps-3  " + (isActive ? "active" : "text-dark")}><span className='pe-3'>  <FontAwesomeIcon icon={faLock} />     </span>  About us </NavLink>

          </li>
          <li>
            <NavLink to="/service" className={({ isActive }) => "nav-link ps-3  " + (isActive ? "active" : "text-dark")}> <span className='pe-3'>   <FontAwesomeIcon icon={faGear} />     </span> Services</NavLink>

          </li>
          <li>
            <NavLink  to="/billList" className={({isActive})=> "nav-link ps-3 " + (isActive ? "active" : "text-dark")}><span className='pe-3'> <FontAwesomeIcon icon={faFileInvoice} /> </span> Bill Info</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => "nav-link  ps-3 " + (isActive ? "active " : "text-dark")}> <span className='pe-3'>    <FontAwesomeIcon icon={faPhone} />   </span> Contact us</NavLink>

          </li>




        </ul>
        <div className='mt-auto'>
          <span className='d-flex '><img src='../img/account-img.png' className='profile-img d-flex m-2' />  <p className='mb-0 ps-2 pt-3'>{userId}</p> </span>
          {/* <button className='btn btn-outline-danger ms-5 pt-0 pb-0' onClick={Logout}>Log Out</button> */}
        </div>
      </div>


    </>
  );
};

export default Sidebar;
