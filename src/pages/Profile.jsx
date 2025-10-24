import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.user?.displayName || "");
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
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">My Profile</h2>
        <img
          src={user?.photoURL || "/default-avatar.png"}
          alt={user?.displayName || "User Avatar"}
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-50 mb-3"
        />
        <div className="flex-1">
          <p className="text-lg font-semibold">
            {user?.displayName || "No name set"}
          </p>
          <p className="text-sm text-gray-600">{user?.email}</p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setEditing(!editing)}
              className="btn btn-primary btn-active"
            >
              {editing ? "cancel" : "Update Profile"}
            </button>
          </div>
        </div>

        {editing && (
          <form
            onSubmit={handleUpdate}
            className="mt-6 bg-blue-50 p-4 rounded-lg"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input input-border w-full"
                  required
                />
              </div>
              <div>
                <label className="label">Photo URL</label>
                <input
                  value={photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  className="input input-border w-full"
                  required
                />
              </div>
              <div className="mt-4 flex gap-3">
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
  );
};

export default Profile;
