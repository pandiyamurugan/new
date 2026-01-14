import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Register() {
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
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      gender: "",
      state: "",
      profile: null,
    },

    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
      gender: Yup.string().required("Select gender"),
      state: Yup.string().required("Select state"),
    }),

    onSubmit: (values) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      // check existing user
      const userExists = users.find((user) => user.email === values.email);

      if (userExists) {
        alert("User already registered with this email!");
        return;
      }

      // Save user list
      users.push(values);
      localStorage.setItem("users", JSON.stringify(users));

     
      localStorage.setItem("currentUser", JSON.stringify(values));
      setCurrentUsername(values.username); 

      alert("Registration Successful!");
      navigate("/login");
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

            <div className="flex justify-center my-3">
              <label className="cursor-pointer">
                <input
                  type="file"
                  className="hidden"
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
              <span className="text-red-500">Register</span> Account
            </h2>

            <form onSubmit={formik.handleSubmit} className="space-y-4">

              <input
                type="text"
                name="username"
                placeholder="Username"
                className="w-full border p-3 rounded bg-red-200"
                onChange={formik.handleChange}
                value={formik.values.username}
              />
              <p className="text-red-500 text-sm">{formik.errors.username}</p>

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border p-3 rounded bg-red-200"
                onChange={formik.handleChange}
                value={formik.values.email}
              />
              <p className="text-red-500 text-sm">{formik.errors.email}</p>

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border p-3 rounded bg-red-200"
                onChange={formik.handleChange}
                value={formik.values.password}
              />
              <p className="text-red-500 text-sm">{formik.errors.password}</p>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="w-full border p-3 rounded bg-red-200"
                onChange={formik.handleChange}
                value={formik.values.confirmPassword}
              />
              <p className="text-red-500 text-sm">{formik.errors.confirmPassword}</p>

              <div className="flex gap-4">
                <select
                  name="gender"
                  className="w-full border p-3 rounded bg-red-200"
                  onChange={formik.handleChange}
                  value={formik.values.gender}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

                <select
                  name="state"
                  className="w-full border p-3 rounded bg-red-200"
                  onChange={formik.handleChange}
                  value={formik.values.state}
                >
                  <option value="">Select State</option>
                  <option>Tamil Nadu</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Andhra Pradesh</option>
                </select>
              </div>

              <p className="text-red-500 text-sm">{formik.errors.gender}</p>
              <p className="text-red-500 text-sm">{formik.errors.state}</p>

              <div className="flex justify-center gap-4 text-xl my-6">
                <FaFacebookF className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
                <FaTwitter className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
                <FaInstagram className="cursor-pointer w-[45px] h-[45px] bg-red-500 rounded-full p-3 text-white" />
              </div>

              <button
                type="submit"
                className="w-[200px] mx-auto block bg-red-500 text-white py-3 rounded-full hover:bg-red-600 transition"
              >
                Register
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
