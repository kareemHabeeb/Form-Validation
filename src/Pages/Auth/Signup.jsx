import React, { useState } from "react";
import "./Signup.css";
import Button from "../../Components/Button";
import { GoEye, GoEyeClosed } from "react-icons/go";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [passWord, setPassWord] = useState(false);
  const [data, setData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (data.fullName === "") {
      alert("Input FullName");
      return false;
    } else if (data.email === "") {
      alert("Input email");
      return false;
    } else if (!validateEmail(data.email)) {
      alert("Input a valid email");
      return false;
    } else if (data.password === "") {
      alert("Input Password");
      return false;
    } else if (data.password.length < 8) {
      alert("Password must be at least 8 characters");
      return false;
    } else {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      users.push(data);

      localStorage.setItem("users", JSON.stringify(users));

      alert("Account Created Successfully");

      navigate("/login");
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
              <nav>Create an account</nav>
              <p>
                Already have an account? <span>Login</span>
              </p>
            </div>
            <form className="Form" onSubmit={handleSubmit}>
              <article className="inputHolder">
                <label>Full Name</label>
                <input
                  onChange={handleChange}
                  className="input"
                  name="fullName"
                  type="text"
                />
              </article>
              <article className="inputHolder">
                <label>Enter email</label>
                <input
                  onChange={handleChange}
                  className="input"
                  name="email"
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
              <Button
                type="submit"
                className="Btn"
                text="Sign Up"
                // onClick={() => {
                //   handleSubmit();
                // }}
              />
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
export default Signup;
