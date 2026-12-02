import { createContext, useContext, useState } from "react";
import api from "../api/contacts";
import { v4 as uuid } from "uuid";

const ContactsCrudContext = createContext();

export function ContactsCrudProvider({ children }) {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    // Retrieve contacts
    const retrieveContacts = async () => {
        const response = await api.get("/contacts");
        if (response.data) setContacts(response.data);
    };

    // Add contact
    const addContactHandler = async (contact) => {
        const request = { id: uuid(), ...contact };
        const response = await api.post("/contacts", request);
        setContacts((prevContacts) => [...prevContacts, response.data]);
    };

    // Update contact
    const updateContactHandler = async (contact) => {
        const response = await api.put(`/contacts/${contact.id}`, contact);
        const { id } = response.data;
        setContacts((prevContacts) =>
            prevContacts.map((c) => (c.id === id ? { ...response.data } : c))
        );
    };

    // Delete contact
    const removeContactHandler = async (id) => {
        await api.delete(`/contacts/${id}`);
        setContacts((prevContacts) =>
            prevContacts.filter((contact) => contact.id !== id)
        );
    };

    // Search contacts
    const searchHandler = (term) => {
        setSearchTerm(term);
        if (term !== "") {
            const newContactList = contacts.filter((contact) => {
                return Object.values(contact)
                    .join(" ")
                    .toLowerCase()
                    .includes(term.toLowerCase());
            });
            setSearchResults(newContactList);
        } else {
            setSearchResults(contacts);
        }
    };

    const value = {
        contacts,
        searchTerm,
        searchResults,
        retrieveContacts,
        addContactHandler,
        updateContactHandler,
        removeContactHandler,
        searchHandler,
    };

    return (
        <ContactsCrudContext.Provider value={value}>
            {children}
        </ContactsCrudContext.Provider>
    );
}

export function useContactsCrud() {
    return useContext(ContactsCrudContext);
}
