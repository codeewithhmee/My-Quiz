
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UpdateProfile = () => {
  const navigate = useNavigate();

  const Base_url = "http://localhost:5000";

  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Cleanup image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      setSuccess(false);
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5MB.");
      setSuccess(false);
      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  // Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Name is required.");
      setSuccess(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const formData = new FormData();

      formData.append("name", name.trim());

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(
        `${Base_url}/api/auth/update-profile`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      setMessage(data.message || "Profile updated successfully!");
      setSuccess(true);

      setImage(null);
      setPreview(null);

    } catch (error) {
      setMessage(error.message);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-100">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Update Profile
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Manage your personal information
          </p>
        </div>

        {/* Profile Image */}
        <div className="flex flex-col items-center mb-8">

          {preview ? (
            <img
              src={preview}
              alt="Profile Preview"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-100 shadow-sm"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-blue-50 border-4 border-blue-100 flex items-center justify-center text-blue-500 text-3xl font-bold">
              ?
            </div>
          )}

          <label className="mt-4 cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium px-5 py-2 rounded-lg transition">
            Change Photo

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          <p className="text-xs text-gray-400 mt-2">
            JPG, PNG or WEBP (Max 5MB)
          </p>
        </div>

        {/* Update Form */}
        <form onSubmit={handleSubmit}>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-gray-50 text-gray-900 border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          {/* Message */}
          {message && (
            <div
              className={`text-sm text-center mb-5 p-3 rounded-lg ${
                success
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {message}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition shadow-sm"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>

        </form>

        {/* Password Actions */}
        <div className="mt-7 pt-6 border-t border-gray-100">

          <h3 className="text-sm font-semibold text-gray-800 mb-4">
            Account Security
          </h3>

          <button
            type="button"
            onClick={() => navigate("/dashboard/change-password")}
            className="w-full border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700 font-medium py-3 rounded-lg transition"
          >
            Change Password
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard/forgot-password")}
            className="w-full mt-3 text-blue-600 hover:text-blue-700 font-medium py-3 rounded-lg transition"
          >
            Forgot Password?
          </button>

        </div>

      </div>
    </div>
  );
};

export default UpdateProfile;
