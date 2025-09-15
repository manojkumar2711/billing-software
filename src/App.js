
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import PrivateRoute from './component/PrivateRoute';
import Navbar from './component/nav';
import Home from './component/home/home';
import Register from './component/Register';
import Login from './component/Login';
import About from './component/about';
import Sidebar from './component/sideNavbar';
import Billing from './component/billing';
import BillList from './component/bill-info/billList';
import { useEffect, useState } from 'react';


function App() {
  const [status, setStatus] = useState(false);



  useEffect(() => {
    const userinfo = JSON.parse(localStorage.getItem('userinfo')) || [];
    setStatus(!!userinfo?.status);
  }, []);


  return (

    <>

      <BrowserRouter>

        
         {status && <Navbar setStatus={setStatus} />}
         <div className='d-flex'>
          {status && <Sidebar   setStatus={setStatus} />}
          <div className="p-3 maincontent" style={{ flex: 1 }}>

            <Routes  >
              <Route path='signup' element={status ? <Navigate to="/" /> : <Register />} />

              <Route path='login' element={status ? <Navigate to="/" /> : <Login setStatus={setStatus} />} />



              <Route path='/' element={<PrivateRoute> <Home /> </PrivateRoute>} />
              <Route path='/about' element={<PrivateRoute> <About /> </PrivateRoute>} />
              <Route path='/billing' element={<PrivateRoute> <Billing /> </PrivateRoute>} />
              <Route path='/billList' element={ <PrivateRoute> <BillList/> </PrivateRoute>} />
              <Route path='*' element={<p> noPages </p>} />


            </Routes>

          </div>

          </div>
      

      </BrowserRouter>



    </>

  );
}

export default App;
