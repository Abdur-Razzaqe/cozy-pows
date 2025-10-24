import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useLocation } from "react-router";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ForgetPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const location = useLocation();

  const prefilledEmail = location.state?.email || "";
  const [email, setEmail] = useState(prefilledEmail);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setEmail(prefilledEmail);
  }, [prefilledEmail]);
  const handleReset = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Enter your email");
      return;
    }
    try {
      setSending(true);
      await resetPassword(email);
      toast.success("Password reset email sent. Redirecting to Email....");
      window.open("http://mail.google.com", "_blank");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to send reset email");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      <div
        className="flex justify-center 
    items-center flex-1 px-4 py-10"
      >
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-100 transition-transform duration-300 hover:shadow-2xl hover:-translate-y-1">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
            Reset Your Password
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Enter your registered email address and we'll send you a link to
            reset your password.
          </p>
          <form onSubmit={handleReset} className="space-y-5">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your registered email"
              className="input input-bordered w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
            <div className="flex gap-3 pt-2  ">
              <button
                type="submit"
                className="btn btn-soft hover:cursor-pointer font-semibold transition-all w-1/2"
                disabled={sending}
              >
                {sending ? "Sending..." : "Send Reset Email"}
              </button>
              <button
                type="button"
                className="btn btn-soft w-1/2"
                onClick={() => {
                  setEmail(prefilledEmail);
                }}
              >
                Reset
              </button>
            </div>
          </form>
          <p className="text-xs text-gray-500 text-center mt-6">
            Didn't receive the email? Check your spam folder or try again.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ForgetPassword;
