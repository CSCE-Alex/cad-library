import { useState } from "react";
import "./DeleteDialog.css";

const API_URL = "https://cadproject-backend-1.onrender.com";

const DeleteDialog = ({ service, close_dialog, on_service_deleted }) => {
    const [deleteStatus, setDeleteStatus] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        setDeleteStatus("Deleting service...");

        try {
            const serviceId = service._id || service.id;
            const response = await fetch(`${API_URL}/api/services/${serviceId}`, {
                method: "DELETE",
            });

            if (response.status === 200) {
                setDeleteStatus("Service successfully deleted!");
                on_service_deleted(serviceId);
                setTimeout(() => {
                    close_dialog();
                }, 600);
            } else {
                const errText = await response.text();
                setDeleteStatus(errText || "Could not delete service.");
            }
        } catch (err) {
            console.error("DELETE error:", err);
            setDeleteStatus("Network error while deleting service.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="w3-modal" style={{ display: "block", zIndex: 1000 }}>
            <div className="w3-modal-content" style={{ background: "#1e242d", color: "#fff", padding: "24px", borderRadius: "10px", maxWidth: "450px" }}>
                <span
                    className="w3-button w3-display-topright"
                    onClick={close_dialog}
                    style={{ cursor: "pointer", fontSize: "24px" }}
                >
                    &times;
                </span>

                <h2>Delete Service</h2>
                <p>Are you sure you want to delete <strong>{service.title}</strong>?</p>

                <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isDeleting}
                        style={{ background: "#dc2626", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" }}
                    >
                        {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                    <button
                        type="button"
                        onClick={close_dialog}
                        disabled={isDeleting}
                        style={{ background: "#334155", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" }}
                    >
                        Cancel
                    </button>
                </div>

                {deleteStatus && <p style={{ marginTop: "12px" }}>{deleteStatus}</p>}
            </div>
        </div>
    );
};

export default DeleteDialog;