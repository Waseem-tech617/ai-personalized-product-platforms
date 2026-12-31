import React, { useState, useEffect, useContext, useRef } from "react";
import { UserContext } from '../UserContext';
import './UserDashboard.css'; // Import the CSS file
import axios from "axios";

// Placeholder API functions (replace with your actual API calls)
// These are added for clarity, assuming you have an api service
const apiUpdateUserProfile = async (userId, data) => {
    const response = await fetch(`http://localhost:5000/user/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    return await response.json();
};

const apiUploadProfilePicture = async (userId, formData) => {
    // Note: Don't set Content-Type header when sending FormData,
    // the browser will set it correctly (including boundary)
    // const response = await fetch(`http://localhost:5000/user/profile-picture`, {
    //     method: 'POST',
    //     body: formData,
    // });
    // console.log(`Response : ${response}`)
    //  if (!response.ok) {
    //     const errorData = await response.json();
    //     throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    // }
    
    // return await response.json(); // Assuming backend returns updated user data or { profilePictureUrl: '...' }          
};

const handleImageUpload = async (userId,formData) => {              
    try {
      const response = await axios.post("http://localhost:5000/user/upload-profile-pic", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      if (response.data.success) {
        alert("Profile picture uploaded successfully!");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Image upload failed.");
    }
  };

const apiChangePassword = async (userId, oldPassword, newPassword) => {
     const response = await fetch(`http://localhost:5000/change_password/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
    });
     if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to change password');
    }
    return await response.json();
};


// --- Component Starts ---

const UserDashboard = () => {
    const { user } = useContext(UserContext);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null); // General error state

    // Edit Profile State
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editFormData, setEditFormData] = useState({ username: '', email: '' });
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState(null);
    const [editSuccess, setEditSuccess] = useState(false);

    // Change Password State
    const [changePassword, setChangePassword] = useState({
        oldPassword: "",
        newPassword: "",
        loading: false,
        error: null,
        success: false,
    });

    // Profile Picture State
    const [profilePicFile, setProfilePicFile] = useState(null);
    const [profilePicPreview, setProfilePicPreview] = useState(null);
    const [profilePicLoading, setProfilePicLoading] = useState(false);
    const [profilePicError, setProfilePicError] = useState(null);
    const [profilePicSuccess, setProfilePicSuccess] = useState(false);
    const fileInputRef = useRef(null); // Ref to access file input

    // Fetch User Data Effect
    useEffect(() => {
        const fetchUserData = async () => {
            setLoading(true);
            setError(null);
            if (user && user.id) {
                try {
                    console.log("UserDashboard.js: Fetching data for user ID:", user.id);
                    const response = await fetch(`http://localhost:5000/user/${user.id}`);
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    const data = await response.json();
                    setUserData(data);
                    setEditFormData({ username: data.username, email: data.email }); // Initialize edit form
                    setProfilePicPreview(data.profilePictureUrl || null); // Use fetched URL or null
                    console.log("UserDashboard.js: Fetched user data:", data);
                } catch (err) {
                    console.error("UserDashboard.js: Could not fetch user data:", err);
                    setError(err.message || "Failed to load user data.");
                } finally {
                    setLoading(false);
                }
            } else {
                console.warn("UserDashboard.js: User or user.id is missing in UserContext");
                setError("User not identified. Please log in again.");
                setLoading(false);
            }
        };

        fetchUserData();
    }, [user]); // Re-fetch if user context changes

    // --- Handlers ---

    // Edit Profile Handlers
    const handleEditInputChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
        setEditError(null);
        setEditSuccess(false);
    };

    const handleToggleEditProfile = () => {
        setIsEditingProfile(!isEditingProfile);
        if (!isEditingProfile) {
            // Reset form to current user data when opening edit mode
            setEditFormData({ username: userData.username, email: userData.email });
            // Also reset password form
            setChangePassword({
                oldPassword: "",
                newPassword: "",
                loading: false,
                error: null,
                success: false,
            });
            setEditError(null);
            setEditSuccess(false);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setEditLoading(true);
        setEditError(null);
        setEditSuccess(false);
        try {
            const updatedUser = await apiUpdateUserProfile(user.id, editFormData);
            // Update local state with data returned from API
            setUserData(prevData => ({ ...prevData, ...updatedUser }));
            // Also update edit form state in case API returns slightly different values (e.g., trimmed)
            setEditFormData({ username: updatedUser.username, email: updatedUser.email });
            setEditSuccess(true);
        } catch (err) {
            console.error("Error updating profile:", err);
            setEditError(err.message || "Failed to update profile.");
        } finally {
            setEditLoading(false);
        }
    };

    // Change Password Handlers
    const handlePasswordInputChange = (e) => {
        setChangePassword({
            ...changePassword,
            [e.target.name]: e.target.value,
            error: null,
            success: false,
        });
    };

    const handleChangePasswordSubmit = async (e) => {
        e.preventDefault();
        setChangePassword(prevState => ({ ...prevState, loading: true, error: null, success: false }));
        try {
            await apiChangePassword(user.id, changePassword.oldPassword, changePassword.newPassword);
            setChangePassword({ oldPassword: '', newPassword: '', loading: false, success: true, error: null });
        } catch (err) {
            console.error('Error changing password:', err);
            setChangePassword(prevState => ({ ...prevState, loading: false, error: err.message || 'An unexpected error occurred' }));
        }
    };

    // Profile Picture Handlers
    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfilePicFile(file);
            // Create a preview URL
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfilePicPreview(reader.result);
            };
            reader.readAsDataURL(file);
            setProfilePicError(null);
            setProfilePicSuccess(false);
        }
    };

    const handleProfilePicUpload = async () => {
        if (!profilePicFile) return;

        setProfilePicLoading(true);
        setProfilePicError(null);
        setProfilePicSuccess(false);

        const formData = new FormData();
        formData.append('image', profilePicFile); // 'profilePic' should match backend expected field name
        formData.append('profilePicName', profilePicFile.value);
        try {
            console.log(`Profile Pic : ${profilePicFile}`)
            await handleImageUpload(user.id, formData);
            setProfilePicSuccess(true);
            setProfilePicFile(null); // Clear the file input state after successful upload
        } catch (err) {
            console.error('Error uploading profile picture:', err);
            setProfilePicError(err.message || 'Failed to upload image.');
        } finally {
            setProfilePicLoading(false);
            // Clear the file input visually (important!)
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    // Trigger hidden file input click
    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };

    // --- Render Logic ---

    if (loading) {
        return <div className="loading-container"><div className="spinner"></div>Loading dashboard...</div>;
    }

    if (error) {
        return <div className="error-container">Error: {error}</div>;
    }

    if (!userData) {
        // This case should ideally be covered by the loading/error states, but as a fallback:
        return <div className="error-container">Could not load user data. Please try logging in again.</div>;
    }

    const profilePictureUrl = profilePicPreview || userData.profilePictureUrl || "https://via.placeholder.com/150/cccccc/808080?text=No+Image";

    return (
        <div className="user-dashboard-container">
            <h1>My Dashboard</h1>

            <div className="dashboard-grid">
                {/* Profile Card */}
                <div className="dashboard-card profile-card">
                    <h2>Profile Information</h2>
                    <div className="profile-header">
                        <div className="profile-picture-container">
                            <img
                                src={profilePictureUrl}
                                alt="Profile"
                                className="profile-picture"
                            />
                            <button
                                className="edit-picture-btn"
                                title="Change profile picture"
                                onClick={triggerFileSelect}
                                disabled={profilePicLoading}
                            >
                                ✏️
                            </button>
                            {/* Hidden File Input */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleProfilePicChange}
                                style={{ display: 'none' }}
                                accept="image/png, image/jpeg, image/gif"
                            />
                        </div>
                        <h3>{userData.username}</h3>
                        <p>{userData.email}</p>
                    </div>

                    {/* Profile Picture Upload Controls */}
                    {profilePicFile && !profilePicLoading && (
                        <div className="profile-pic-controls">
                            <button onClick={handleProfilePicUpload} className="btn btn-primary btn-sm">
                                Upload Picture
                            </button>
                            <button onClick={() => { setProfilePicFile(null); setProfilePicPreview(userData.profilePictureUrl || null); }} className="btn btn-secondary btn-sm">
                                Cancel
                            </button>
                        </div>
                    )}
                    {profilePicLoading && <p className="loading-message">Uploading image...</p>}
                    {profilePicError && <p className="error-message">{profilePicError}</p>}
                    {profilePicSuccess && <p className="success-message">Image uploaded successfully!</p>}

                    {!isEditingProfile && (
                        <button onClick={handleToggleEditProfile} className="btn btn-secondary">
                            Edit Profile
                        </button>
                    )}
                </div>

                {/* Edit Profile Card (Conditional) */}
                {isEditingProfile && (
                    <div className="dashboard-card edit-profile-card">
                        <div className="edit-profile-header">
                            <h2>Edit Profile</h2>
                            <button 
                                onClick={handleToggleEditProfile} 
                                className="btn btn-close"
                                aria-label="Close edit mode"
                            >
                                ×
                            </button>
                        </div>
                        
                        <form onSubmit={handleProfileUpdate}>
                            <label>Username</label>
                            <div className="form-group">
                                <label htmlFor="editUsername"></label>
                                <input
                                    type="text"
                                    id="editUsername"
                                    name="username"
                                    value={editFormData.username}
                                    onChange={handleEditInputChange}
                                    disabled={editLoading}
                                    required
                                />
                            </div>
                            <label>Email</label>
                            <div className="form-group">
                                <label htmlFor="editEmail"></label>
                                <input
                                    type="email"
                                    id="editEmail"
                                    name="email"
                                    value={editFormData.email}
                                    onChange={handleEditInputChange}
                                    disabled={editLoading}
                                    required
                                />
                            </div>
                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary" disabled={editLoading}>
                                    {editLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                            {editError && <p className="error-message">{editError}</p>}
                            {editSuccess && <p className="success-message">Profile updated successfully!</p>}
                        </form>

                        {/* Change Password Form inside Edit Profile */}
                        <div className="change-password-section">
                            <h3>Change Password</h3>
                            <form onSubmit={handleChangePasswordSubmit}>
                                <label>New Password</label>
                                <div className="form-group">
                                    <label htmlFor="oldPassword"></label>
                                    <input
                                        type="password"
                                        id="oldPassword"
                                        name="oldPassword"
                                        value={changePassword.oldPassword}
                                        onChange={handlePasswordInputChange}
                                        disabled={changePassword.loading}
                                        required
                                    />
                                </div>
                                <label>New Password</label>
                                <div className="form-group">
                                    <label htmlFor="newPassword"></label>
                                    <input
                                        type="password"
                                        id="newPassword"
                                        name="newPassword"
                                        value={changePassword.newPassword}
                                        onChange={handlePasswordInputChange}
                                        disabled={changePassword.loading}
                                        required
                                    />
                                </div>
                                <div className="form-actions">
                                    <button type="submit" className="btn btn-primary" disabled={changePassword.loading}>
                                        {changePassword.loading ? 'Changing...' : 'Change Password'}
                                    </button>
                                </div>
                                {changePassword.error && <p className="error-message">{changePassword.error}</p>}
                                {changePassword.success && <p className="success-message">Password changed successfully!</p>}
                            </form>
                        </div>
                    </div>
                )}
            </div> {/* End Grid */}
        </div> // End Container
    );
};

export default UserDashboard;