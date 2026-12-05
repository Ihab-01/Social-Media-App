import { Link } from "react-router-dom";
import "./register.scss";
import { useState } from "react";
import axios from 'axios';

const Register = () => {

  const [inputs, setInputs] = useState({
    username : '',
    email : '',
    password : '',
    name : '',
  });
  const [err, setErr] = useState(null);

  const handleChange = (e)=>{
    setInputs(prev=>({...prev, [e.target.name]:e.target.value}))
  }

  const handleClick = async (e)=>{
    e.preventDefault();

    try{
      await axios.post('http://localhost:8800/api/auth/register', inputs);
      setErr(null);
    }catch(err){
      const data = err.response?.data;
      setErr(typeof data === "string" ? data : "Something went wrong, please try again.");
    }
  }

  return (
    <div className="register">
      <div className="card">
        <div className="left">
          <h1>Network</h1>
          <p>
            A social media app where you can network 
            with friends and people all around the world
          </p>
          <span>Do you have an account?</span>
          <Link to="/login">
          <button>Login</button>
          </Link>
        </div>
        <div className="right">
          <h1>Register</h1>
          <form>
            <input type="text" placeholder="Username" 
            name='usename' onChange={handleChange}/>
            <input type="email" placeholder="Email" 
            name='email' onChange={handleChange}/>
            <input type="password" placeholder="Password" 
            name='password' onChange={handleChange}/>
            <input type="text" placeholder="Name" 
            name='name' onChange={handleChange}/>
            {err && <span style={{color : 'red'}}>{err}</span> }
            <button onClick={handleClick}>Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
