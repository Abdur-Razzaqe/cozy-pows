import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

const Register = () => {
  const { createUser, googleLogin, updateUserProfile } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if (!/(?=.*[A-Z])/.test(password)) {
      toast.error("password must contain at least one uppercase letter!");
      return;
    }
    if (!/(?=.*[a-z])/.test(password)) {
      toast.error("password must contain at least one lowercase letter!");
      return;
    }
    if (password.length < 6) {
      toast.error("password must be at least 6 characters!");
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result?.user;
        if (!user) {
          toast.error("User creation failed");
          return;
        }

        updateUserProfile(name, photo)
          .then(() => {
            toast.success("Registration successful !");
            navigate("/");
          })
          .catch((error) => {
            toast.error(error.message);
          });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleRegister = () => {
    googleLogin()
      .then((result) => {
        toast.success(`Welcome, ${result.user.displayName || "user"}!`);
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div>
      {" "}
      <div className="flex justify-center items-center min-h-screen">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
          <h2 className="font-semibold text-2xl text-center">
            Register your account
          </h2>
          <form onSubmit={handleRegister} className="card-body">
            <fieldset className="fieldset">
              {/* Name  */}
              <label className="label">Name</label>
              <input
                name="name"
                type="Text"
                className="input"
                placeholder="Name"
                required
              />
              {/* Photo URL  */}
              <label className="label">Photo URL</label>
              <input
                name="photo"
                type="text"
                className="input"
                placeholder=" Profile photo URL"
                required
              />

              {/* Email  */}
              <label className="label">Email</label>
              <input
                name="email"
                type="email"
                className="input"
                placeholder="Email"
                required
              />

              {/* Password */}
              <label className="label">Password</label>
              <input
                name="password"
                type="password"
                className="input"
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 translate-y-1/2 text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
              <button type="submit" className="btn btn-neutral mt-4 w-full">
                Register
              </button>
            </fieldset>
          </form>
          <div className="divider text-gray-400"> OR</div>
          <button
            onClick={handleGoogleRegister}
            className="btn btn-outline w-[85%] mx-auto flex items-center justify-center gap-2 hover:bg-blue-50"
          >
            {" "}
            <FcGoogle size={22} />
            Sign up with Google
          </button>
          <p className="font-semibold text-center">
            Already have an Account ?{" "}
            <Link to="/auth/login" className="text-secondary">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
