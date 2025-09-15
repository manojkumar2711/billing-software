import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const[userName ,setUserName] = useState(" ");
    const [email, setEmail] = useState(" ");
    const [password, setPassword] = useState(" ");
    const [confirmPassword, setComfirmPassword] = useState(" ");
    const [error, setError] = useState("");
    const navigate = useNavigate();


    const submitReg = (e) => {
        e.preventDefault();
        const symbol = /[!@#$%^&*(),.?":{}|<>]/;

        if (password.length < 8) {
            return setError("password should lenght more than 8");
        }

        if (!symbol.test(password)) {
            setError("use the symbol for password ");
            return;
        }

        if (password !== confirmPassword) {
            return setError("password is not  equal");
        }
       
      const user = JSON.parse(localStorage.getItem('user')) || [] ;

      const userExists = user.find((e)=>(e.email === email));
      if(userExists){
        setError("user already exists");
        return;
      }
      user.push({userName, email, password });
       localStorage.setItem('user',JSON.stringify(user));
       alert("sucessfull create the account");
       navigate('/login');
        
    };


    return (
        <>
            <div className="container ">
                <div className="row justify-content-center  align-items-center vh-100">
                    <form className="col-5" onSubmit={submitReg}>
                    <h4 className="text-center">Sign up</h4>
                    <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label"> User Name </label>
                            <input type="text" className="form-control" id="exampleUserNAme" onChange={(e) => setUserName(e.target.value)} />
                            
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label"> Email address </label>
                            <input type="email" className="form-control" id="exampleInputEmail1" onChange={(e) => setEmail(e.target.value)} aria-describedby="emailHelp" />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input className="form-control" onChange={(e) => setPassword(e.target.value)} id="exampleInputPassword1" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Confirm Password</label>
                            <input className="form-control" onChange={(e) => setComfirmPassword(e.target.value)} id="exampleInputPassword2" />
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                            <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                        </div>
                        {error && <p style={{ color: 'red' }}>{error}</p>}
                        <button type="submit" className="btn btn-primary">Submit</button>

                        <a className="mt-3 d-block text-center" href="/login">sign in</a>
                    </form>

                </div>

            </div>

        </>
        );
}
export default Register;