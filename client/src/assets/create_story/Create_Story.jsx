import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CreateStory.css";

function CreateStory() {
    const navigate = useNavigate();

    // Form state
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [media, setMedia] = useState([]);
    const [location, setLocation] = useState("");  // <-- renamed here
    

    // Get user ID from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const user_id = user ? user._id : null;

    const handleMediaChange = (e) => {
        const files = Array.from(e.target.files);
        setMedia(files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Create a FormData object for file upload
            const formData = new FormData();
            formData.append("user_id", user_id);
            formData.append("title", title);
            formData.append("description", description);
            formData.append("location", location);

            media.forEach((file) => {
                formData.append("media", file);
            });

            // Send POST request
            await axios.post("http://localhost:5000/stories", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            alert("Story created successfully!");
            navigate("/main"); // Redirect to main page
        } catch (error) {
            console.error("Error creating story:", error);
            alert("Failed to create story. Please try again.");
        }
    };

    return (
        <div className="create-story-container">
            <form className="create-story-form" onSubmit={handleSubmit}>
                <h2>Create New Story ✏️</h2>

                <label>Title</label>
                <input
                    type="text"
                    placeholder="Enter story title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>
                <textarea
                    placeholder="Enter story description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                ></textarea>

                <label>Photos/Videos</label>
                <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleMediaChange}
                />

                <label>Location</label>
                <div className="location-inputs">
                    <input
                        type="text"
                        placeholder="Enter story location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}  
                        required
                    />
                </div>

                <button type="submit">Post Story</button>
                <button
                    type="button"
                    onClick={() => navigate("/main")}
                    style={{
                        marginTop: "10px",
                        marginLeft: "10px",
                        padding: "8px 16px",
                        backgroundColor: "#ddd",
                        color: "#333",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    Back
                </button>
            </form>
        </div>
    );
}

export default CreateStory;
