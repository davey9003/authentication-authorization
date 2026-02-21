import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post('http://localhost:3010/auth/register', { username, email, password });
      setUsername("");
      setEmail("");
      setPassword("");
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="shadow-lg px-8 py-5 border w-96">
        <h2 className="text-lg font-bold mb-4">Register</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-grey-700" htmlFor="username">Username</label>
                        <input className="w-full px-3 py-2 border" type="text" placeholder="Enter Username here"
                        value={username} onChange={e=>setUsername(e.target.value)}/>
                    </div>
                    <div className="mb-4">
                        <label className="block text-grey-700" htmlFor="email">Email</label>
                        <input className="w-full px-3 py-2 border" type="email" placeholder="Enter Email here"
                        value={email} onChange={e=>setEmail(e.target.value)}/>
                    </div>
                    <div>
                        <label className="block text-grey-700" htmlFor="password">Password</label>
                        <input className="w-full px-3 py-2 border" type="password" placeholder="Enter Password here"
                        value={password} onChange={e=>setPassword(e.target.value)}/>
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 disabled:opacity-50">
                      {loading ? "Creating account..." : "Submit"}
                    </button>
                </form>
                <div className="text-center">
                    <p>Already have an account?</p>
                    <Link to="/login" className="text-blue-500">Login here</Link>
                </div>
            </div>
        </div>
    )
}

export default Register;