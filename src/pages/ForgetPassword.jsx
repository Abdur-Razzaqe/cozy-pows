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
    <div
      className="flex justify-center 
    items-center min-h-screen bg-gray-50"
    >
      <div className="card w-full max-w-md p-6">
        <h2 className="text-2xl font-bold mb-4">Reset Your Password</h2>

        <form onSubmit={handleReset} className="space-y-4">
          <label className="Label">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your registered email"
            className="input input-bordered w-full"
            required
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="btn-active hover:cursor-pointer btn"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Reset Email"}
            </button>
            <button
              type="button"
              className="btn btn-active"
              onClick={() => {
                setEmail(prefilledEmail);
              }}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
