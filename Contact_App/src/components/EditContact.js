import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useContactsCrud } from "../context/ContactsCrudContext";

const EditContact = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id: paramId } = useParams();
    const { contacts, updateContactHandler } = useContactsCrud();

    const contact = location.state?.contact || contacts.find((c) => String(c.id) === String(paramId)) || {};

    const [id] = useState(contact.id || paramId);
    const [name, setName] = useState(contact.name || "");
    const [email, setEmail] = useState(contact.email || "");

    const update = async (e) => {
        e.preventDefault();
        if (name === "" || email === "") {
            alert("All the fields are mandatory!");
            return;
        }
        await updateContactHandler({ id, name, email });
        navigate("/");
    };

    return (
        <div className="ui main">
            <h2>Edit Contact</h2>
            <form className="ui form" onSubmit={update}>
                <div className="field">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button className="ui button blue">Update</button>
            </form>
        </div>
    );
};

export default EditContact;
