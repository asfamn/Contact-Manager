import React, { useEffect } from "react";
import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";
import { useContactsCrud } from "../context/ContactsCrudContext";

const ContactList = () => {
    const {
        contacts,
        retrieveContacts,
        searchTerm,
        searchResults,
        searchHandler,
    } = useContactsCrud();

    useEffect(() => {
        retrieveContacts();
    }, []);

    const onUserSearch = (e) => {
        searchHandler(e.target.value);
    };

    const contactList = (searchTerm.length < 1 ? contacts : searchResults) || [];

    const renderContactList = contactList.map((contact) => {
        return <ContactCard contact={contact} key={contact.id} />;
    });

    return (
        <div className="main">
            <h2>
                Contact List
                <Link to="/add" className="ui button blue right floated">
                    Add Contact
                </Link>
            </h2>
            <div className="ui search">
                <div className="ui icon input">
                    <input
                        className="prompt"
                        type="text"
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={onUserSearch}
                    />
                    <i className="search icon"></i>
                </div>
            </div>
            <div className="ui celled list">
                {renderContactList.length > 0 ? renderContactList : "No contacts available"}
            </div>
        </div>
    );
};

export default ContactList;
