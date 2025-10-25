import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.displayName || "");
    setPhoto(user?.photoURL || "");
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (name.trim() === "") {
      toast.error("Name cannot be empty");
      return;
    }
    try {
      setSaving(true);
      await updateUserProfile(name, photo);
      toast.success("Profile update successfully");
      setEditing(false);
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar></Navbar>
      <main className="flex-grow w-11/12 max-w-4xl mx-auto py-12 md:p-12 flex flex-col md:flex-row items-center gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 ">
          <div className="flex-shrink-0">
            <h2 className="text-2xl font-bold mb-4">My Profile</h2>
            {user?.photoURL ? (
              <img
                src={user?.photoURL}
                alt={user?.displayName || "User Avatar"}
                onError={(e) => (e.target.src = "/default-avatar.png")}
                className="w-36 h-36 md:w-44 md:h-44  rounded-full object-cover border-4 border-blue-50 mb-3"
              />
            ) : (
              <div className="w-36 h-36 md:w-44 md:h-44  rounded-full flex items-center justify-center border-4 border-blue-50 mb-3 bg-gray-400 text-white text-4xl font-bold">
                {user?.displayName
                  ? user.displayName.charAt(0).toUpperCase()
                  : "U"}
              </div>
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 ">
              {user?.displayName || "No name set"}
            </h2>
            <p className="dark:text-gray-300 mt-1 text-gray-500">
              {user?.email}
            </p>
            <div className="mt-6 flex justify-center md:justify-start gap-4 flex-wrap">
              <button
                onClick={() => setEditing(!editing)}
                className="btn btn-primary btn-active"
              >
                {editing ? "cancel" : "Update Profile"}
              </button>
            </div>

            {editing && (
              <form
                onSubmit={handleUpdate}
                className="mt-6 bg-blue-50 dark:bg-gray-700 p-6 rounded-xl shadow-inner"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="label text-gray-700 dark:text-gray-200">
                      Name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input input-border w-full bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-gray-700 dark:text-gray-200">
                      Photo URL
                    </label>
                    <input
                      value={photo}
                      onChange={(e) => setPhoto(e.target.value)}
                      className="input input-border w-full bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                    />
                  </div>
                  <div className="md:col-span-2 flex gap-4 justify-center md:justify-start mt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn btn-success"
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setName(user?.displayName || "");
                        setPhoto(user?.photoURL || "");
                      }}
                      className="btn btn-active cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer></Footer>
    </div>
  );
};

export default Profile;
