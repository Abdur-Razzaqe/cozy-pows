import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Login = () => {
  const { loginUser, googleLogin, resetPassword } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    loginUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast.success("Login successful!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then((result) => {
        console.log(result.user);
        toast.success(`Welcome ${result.user.displayName || "user"} !`);
        navigate(from, { replace: true });
      })
      .catch((error) => toast.error(error.message));
  };

  const handleForgetPassword = () => {
    if (!email) {
      toast.error("Please enter your mail first");
      return;
    }
    resetPassword(email)
      .then(() => toast.success("Password reset email sent!"))
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Login to your account
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset space-y-2">
            {/* Email  */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="Email"
              required
            />

            {/* Password  */}
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
              required
            />
            <div>
              <button
                type="button"
                onClick={() =>
                  navigate("/forget-password", { state: { email } })(
                    handleForgetPassword
                  )
                }
                className="link link-hover"
              >
                Forgot password?
              </button>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
            <button onClick={handleGoogleLogin} className="btn btn-primary">
              Sign in with Google
            </button>
            <p className="font-semibold text-center">
              Don't have an Account ?{" "}
              <Link to="/auth/register" className="text-secondary">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
