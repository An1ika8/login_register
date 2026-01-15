import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./main.css"; 

function Main() {
    const navigate = useNavigate();
    const [stories, setStories] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/stories")
            .then(response => setStories(response.data))
            .catch(error => console.error("Error fetching stories:", error));
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        sessionStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="main-container">
            <button className="create-story-btn" onClick={() => navigate("/create-story")}>
                Create New Story    
            </button>
            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>

            <div className="stories-container">
                <h2 className="stories-title">All Travel Stories ✈️</h2>
                {stories.length === 0 ? (
                    <p>No stories found. 😢</p>
                ) : (
                    <div className="stories-grid">
                        {stories.map((story) => (
                            <div key={story._id} className="story-card">
                                <h3 className="story-title">{story.title}</h3>
                                <p className="story-description">{story.description}</p>
                                <p className="story-location">
                                    <strong>Location:</strong> {story.location}
                                </p>
                                <p className="story-user">
                                    <strong>Posted By:</strong> {story.user_id?.name || "Unknown"}
                                </p>

                                {story.media && story.media.length > 0 && (
                                    <img src={story.media[0]} alt="story" />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Main;
