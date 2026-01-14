import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
   const [currentUsername, setCurrentUsername] = useState("");
  
    useEffect(() => {
      const user = JSON.parse(localStorage.getItem("currentUser"));
      if (user) {
        setCurrentUsername(user.username);
      }
    }, []);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
    }),

    onSubmit: (values) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const validUser = users.find(
        (user) => user.email === values.email && user.password === values.password
      );

      if (!validUser) {
        alert("Invalid email or password");
        return;
      }

      // Store login session
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(validUser));

      alert("Login Successful!");
      navigate("/dashboard");
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto p-4">

        <div className="flex flex-col md:flex-row shadow-lg rounded-lg overflow-hidden">

          {/* Left Section */}
          <div className="md:w-[50%] w-full bg-red-500 text-white p-10 flex flex-col items-center justify-center">
                
            <p className="text-2xl font-semibold my-3">LOCALEVENTSHUB</p>
            <p className="my-3 text-center">
              Local EventHub helps people discover and manage local events easily.
            </p>
              <p className="my-3 font-bold">I'm the User</p>
            <div className="flex justify-center">
              <label className="cursor-pointer">
                <input
                  type="file"
                  className="hidden my-3"
                  onChange={(e) => formik.setFieldValue("profile", e.target.files[0])}
                />
                <div className="w-28 h-28 rounded-full border-2 border-dashed flex items-center justify-center text-gray-300">
                  Upload Photo
                </div>
              </label>
            </div>
             <p className="font-semibold my-3">User</p>

           
            <p>{currentUsername || "Username here"}</p>
          </div>

          {/* Right Section */}
          <div className="md:w-[60%] w-full bg-white p-10">
            

            <h2 className="text-2xl font-semibold mb-6">
              <span className="text-red-500">Login</span> Account
            </h2>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
              

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border p-3 rounded bg-red-100 border-red-500"
                onChange={formik.handleChange}
                value={formik.values.email}
              />
              <p className="text-red-500 text-sm">{formik.errors.email}</p>

              {/* Password */}
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border p-3 rounded bg-red-100 border-red-500"
                onChange={formik.handleChange}
                value={formik.values.password}
              />
              <p className="text-red-500 text-sm">{formik.errors.password}</p>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 text-xl my-8">
                <FaFacebookF className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
                <FaTwitter className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
                <FaInstagram className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-[200px] mx-auto block bg-red-500 text-white py-3 rounded-full hover:bg-red-600 transition"
              >
                Login
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
