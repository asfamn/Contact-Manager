import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import user from "../images/user.jpg";
import { useContactsCrud } from "../context/ContactsCrudContext";

const ContactDetail = () => {
    const location = useLocation();
    const { id } = useParams();
    const { contacts } = useContactsCrud();

    const contact = location.state?.contact || contacts.find((c) => String(c.id) === String(id));

    if (!contact) {
        return (
            <div className="main">
                <div className="ui card centered">
                    <div className="content">
                        <div className="header">Contact Not Found</div>
                        <div className="description">
                            This contact does not exist or has been removed.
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
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
                <Link to="/" className="ui button blue">
                    Back to Contact List
                </Link>
            </div>
        </div>
    );
};

export default ContactDetail;
