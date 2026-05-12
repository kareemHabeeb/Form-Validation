import React, { useState } from "react";
import "./Login.css";
import Button from "../../Components/Button";
import { GoEye, GoEyeClosed } from "react-icons/go";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [passWord, setPassWord] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (foundUser) {
      alert("Login Successful");

      navigate("/landingPage");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <main className="SignUpBody">
      <article className="SignUpContainer">
        <section className="SecLeft">
          <article>
            <div className="Logo">
              <img src="https://i.postimg.cc/k4sv13VG/Group-2.png" alt="" />
            </div>
            <div className="Account">
              <nav>Welcome Back</nav>
              <p>
                Don't have an account? <span>Sign Up</span>
              </p>
            </div>
            <form className="Form" onSubmit={handleLogin}>
              <article className="inputHolder">
                <label>Enter email</label>
                <input
                  onChange={handleChange}
                  name="email"
                  className="input"
                  type="email"
                />
              </article>
              <article className="inputHolder">
                <label>Password</label>
                <div className="passWordInputHolder">
                  <input
                    onChange={handleChange}
                    name="password"
                    className="input"
                    type={passWord ? "text" : "password"}
                  />
                  {passWord ? (
                    <GoEye
                      onClick={() => {
                        setPassWord(!passWord);
                      }}
                    />
                  ) : (
                    <GoEyeClosed
                      onClick={() => {
                        setPassWord(!passWord);
                      }}
                    />
                  )}
                </div>
              </article>
              <Button className="Btn" text="Login" />
            </form>
          </article>
        </section>
        <section className="secRight">
          <div className="imgHolder">
            <img src="src/assets/Vector (1).png" alt="" />
          </div>
          <div className="TextHolder">
            <nav>No More Market Stress</nav>
            <p>
              Buy food in bulk from the comfort of your home with no worries
            </p>
          </div>
        </section>
      </article>
    </main>
  );
};

export default Login;
