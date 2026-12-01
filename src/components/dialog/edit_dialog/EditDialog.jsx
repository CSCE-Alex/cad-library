import { useState } from "react";
import "./EditDialog.css";

const API_URL = "https://cadproject-backend-1.onrender.com";

const validateServiceForm = ({ title, description, estimated_time, category }) => {
    if (!title || title.trim().length < 3) {
        return "Title must be at least 3 characters long.";
    }
    if (!description || description.trim().length < 5) {
        return "Description must be at least 5 characters long.";
    }
    if (!estimated_time || estimated_time.trim().length < 2) {
        return "Estimated time is required.";
    }
    if (!category || category.trim().length < 2) {
        return "Category is required.";
    }
    return "";
};

const EditDialog = ({ service, close_dialog, on_service_updated }) => {
    const [title, setTitle] = useState(service.title || "");
    const [description, setDescription] = useState(service.description || "");
    const [estimatedTime, setEstimatedTime] = useState(service.estimated_time || "");
    const [category, setCategory] = useState(service.category || "");
    const [statusMessage, setStatusMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = validateServiceForm({
            title,
            description,
            estimated_time: estimatedTime,
            category,
        });

        if (validationError) {
            setStatusMessage(validationError);
            return;
        }

        setIsSubmitting(true);
        setStatusMessage("Saving changes...");

        try {
            const formData = new FormData(e.target);
            const serviceId = service._id || service.id;

            const response = await fetch(`${API_URL}/api/services/${serviceId}`, {
                method: "PUT",
                body: formData,
            });

            if (response.status === 200) {
                const updatedService = await response.json();
                setStatusMessage("Service successfully updated!");
                on_service_updated(updatedService);
                setTimeout(() => {
                    close_dialog();
                }, 600);
            } else {
                const errText = await response.text();
                setStatusMessage(errText || "Failed to update service.");
            }
        } catch (err) {
            console.error("PUT error:", err);
            setStatusMessage("Network error while updating service.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w3-modal" style={{ display: "block", zIndex: 1000 }}>
            <div className="w3-modal-content" style={{ background: "#1e242d", color: "#fff", padding: "24px", borderRadius: "10px", maxWidth: "550px" }}>
                <span
                    className="w3-button w3-display-topright"
                    onClick={close_dialog}
                    style={{ cursor: "pointer", fontSize: "24px" }}
                >
                    &times;
                </span>

                <h2>Edit Service</h2>

                <form onSubmit={handleSubmit} noValidate>
                    <p>
                        <label htmlFor="edit-title">Title:</label>
                        <input
                            id="edit-title"
                            type="text"
                            name="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            minLength={3}
                        />
                    </p>

                    <p>
                        <label htmlFor="edit-description">Description:</label>
                        <textarea
                            id="edit-description"
                            name="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            minLength={5}
                        />
                    </p>

                    <p>
                        <label htmlFor="edit-time">Estimated Time:</label>
                        <input
                            id="edit-time"
                            type="text"
                            name="estimated_time"
                            value={estimatedTime}
                            onChange={(e) => setEstimatedTime(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="edit-category">Category:</label>
                        <input
                            id="edit-category"
                            type="text"
                            name="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="edit-img">Replace Image (Optional):</label>
                        <input
                            id="edit-img"
                            type="file"
                            name="img"
                            accept="image/*"
                        />
                    </p>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Updating..." : "Save Changes"}
                    </button>

                    {statusMessage && <p className="status-feedback">{statusMessage}</p>}
                </form>
            </div>
        </div>
    );
};

export default EditDialog;