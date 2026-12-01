import "./Listings.css";
import { useState, useEffect } from "react";
import AddServices from "../../components/add_services/AddServices";
import ServicesDialog from "../../components/dialog/services_dialog/ServicesDialog";
import EditDialog from "../../components/dialog/edit_dialog/EditDialog";
import DeleteDialog from "../../components/dialog/delete_dialog/DeleteDialog";

const API_URL = "https://cadproject-backend-1.onrender.com";

const Listings = () => {
    const [services, setServices] = useState([]);
    const [pending, setPending] = useState(true);
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [editingService, setEditingService] = useState(null);
    const [deletingService, setDeletingService] = useState(null);
    const [statusMessage, setStatusMessage] = useState("");

    const openAddDialog = () => setShowAddDialog(true);
    const closeAddDialog = () => setShowAddDialog(false);

    const addServiceToList = (newService) => {
        setServices((prev) => [...prev, newService]);
        setStatusMessage(`Added "${newService.title}".`);
    };

    const handleServiceUpdated = (updatedService) => {
        setServices((prev) =>
            prev.map((item) =>
                (item._id || item.id) === (updatedService._id || updatedService.id)
                    ? updatedService
                    : item
            )
        );
        setStatusMessage(`Successfully updated "${updatedService.title}".`);
    };

    const handleServiceDeleted = (deletedId) => {
        setServices((prev) =>
            prev.filter((item) => (item._id || item.id) !== deletedId)
        );
        setStatusMessage("Successfully deleted service.");
    };

    useEffect(() => {
        const loadServices = async () => {
            try {
                const response = await fetch(`${API_URL}/api/services`);
                const data = await response.json();

                if (Array.isArray(data)) {
                    setServices(data);
                } else {
                    setServices([]);
                }
            } catch (error) {
                console.error("Error loading services:", error);
                setServices([]);
            } finally {
                setPending(false);
            }
        };

        loadServices();
    }, []);

    return (
        <div id="listings" className="page">
            <div className="listings-header">
                <h2>Services Listings</h2>
                <button id="btn-add-service" onClick={openAddDialog}>+</button>
            </div>

            {statusMessage && (
                <p
                    className="status-banner"
                    style={{
                        color: "#38bdf8",
                        backgroundColor: "#1e242d",
                        border: "1px solid #2d3748",
                        borderRadius: "8px",
                        padding: "10px 16px",
                        marginBottom: "1.5rem",
                    }}
                >
                    {statusMessage}
                </p>
            )}

            {showAddDialog && (
                <AddServices
                    close_dialog={closeAddDialog}
                    add_service_to_list={addServiceToList}
                />
            )}

            <div id="services-grid-container">
                {pending && (
                    <p style={{ color: "#fff", textAlign: "center" }}>
                        Waking up server and loading services...
                    </p>
                )}
                {!pending && services.length === 0 && (
                    <p style={{ color: "#fff", textAlign: "center" }}>
                        No services found.
                    </p>
                )}

                {Array.isArray(services) &&
                    services.map((service) => (
                        <section
                            key={service._id || service.id}
                            className="service-card"
                            onClick={() => setSelectedService(service)}
                        >
                            <img
                                src={`${API_URL}/images/${service.img}`}
                                alt={service.title}
                            />
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>

                            <div
                                className="card-actions"
                                style={{
                                    display: "flex",
                                    gap: "10px",
                                    padding: "0 1rem 1.25rem 1rem",
                                    marginTop: "auto",
                                }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    onClick={() => setEditingService(service)}
                                    style={{
                                        backgroundColor: "#2563eb",
                                        color: "#ffffff",
                                        border: "none",
                                        borderRadius: "6px",
                                        padding: "6px 14px",
                                        cursor: "pointer",
                                        fontWeight: 600,
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDeletingService(service)}
                                    style={{
                                        backgroundColor: "#dc2626",
                                        color: "#ffffff",
                                        border: "none",
                                        borderRadius: "6px",
                                        padding: "6px 14px",
                                        cursor: "pointer",
                                        fontWeight: 600,
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        </section>
                    ))}
            </div>

            {selectedService && (
                <ServicesDialog
                    title={selectedService.title}
                    description={selectedService.description}
                    estimated_time={selectedService.estimated_time}
                    category={selectedService.category}
                    img={selectedService.img}
                    close_dialog={() => setSelectedService(null)}
                />
            )}

            {editingService && (
                <EditDialog
                    service={editingService}
                    close_dialog={() => setEditingService(null)}
                    on_service_updated={handleServiceUpdated}
                />
            )}

            {deletingService && (
                <DeleteDialog
                    service={deletingService}
                    close_dialog={() => setDeletingService(null)}
                    on_service_deleted={handleServiceDeleted}
                />
            )}
        </div>
    );
};

export default Listings;