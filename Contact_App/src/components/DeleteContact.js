import React from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import user from "../images/user.jpg";
import { useContactsCrud } from "../context/ContactsCrudContext";

const DeleteContact = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const { contacts, removeContactHandler } = useContactsCrud();

    const contact = location.state?.contact || contacts.find((c) => String(c.id) === String(id));

    if (!contact) {
        return (
            <div className="main">
                <div className="ui card centered">
                    <div className="content">
                        <div className="header">Contact Not Found</div>
                        <div className="description">
                            This contact does not exist or has already been deleted.
                        </div>
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
                    <Link to="/" className="ui button blue">
                        Back to Contact List
                    </Link>
                </div>
            </div>
        );
    }

    const { name, email } = contact;

    const confirmDelete = async () => {
        await removeContactHandler(id);
        navigate("/");
    };

    return (
        <div className="main">
            <div className="ui card centered">
                <div className="image">
                    <img src={user} alt="user" />
                </div>
                <div className="content">
                    <div className="header">{name}</div>
                    <div className="description">{email}</div>
                </div>
                <div className="extra content">
                    <p style={{ color: "#db2828", fontWeight: "bold", textAlign: "center" }}>
                        Are you sure you want to delete this contact?
                    </p>
                    <div className="ui two buttons">
                        <button className="ui red button" onClick={confirmDelete}>
                            Yes, Delete
                        </button>
                        <Link to="/" className="ui basic button">
                            Cancel
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteContact;
