import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ( { setStatus } ) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const LoginSubmit = (e) => {
        e.preventDefault();
        console.log(email, password);

        const userData = JSON.parse(localStorage.getItem("user")) || [];

        const checkData = userData.find((e) => (e.email === email && e.password === password));
        if (checkData) {
            const userInfo = { userName: checkData.userName, userId: checkData.email, status: "true" };
            
            localStorage.setItem('userinfo', JSON.stringify(userInfo));

            setStatus(true);
          
            navigate('/');

            setError("successful");
          
            return;
        } else {
            if (userData.find((user) => user.email === email)) {
                console.log("password is wrong");
                return setError("password is wrong");

            } else {
                console.log("user email  is not Exists");
                return setError("user email is not Exists");


            }
        }


    };

    return (<>

        <>
            <div className="container ">
                <div className="row justify-content-center  align-items-center vh-100">

                    <form className="col-5" onSubmit={LoginSubmit} >
                        <h4 className="text-center">login</h4>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label"> Email address </label>
                            <input type="email" className="form-control" id="exampleInputEmail1" onChange={(e) => setEmail(e.target.value)} aria-describedby="emailHelp" />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                            <input className="form-control" id="exampleInputPassword1" onChange={(e) => setPassword(e.target.value)} />
                        </div>

                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                            <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                        </div>
                        {error && <p style={{ color: 'red' }}>{error}</p>}
                        <button type="submit" className="btn btn-primary">Submit</button>

                        <a className="mt-3 d-block text-center" href="/signup">Create an Account</a>
                    </form>

                </div>

            </div>

        </>

    </>);
}

export default Login;