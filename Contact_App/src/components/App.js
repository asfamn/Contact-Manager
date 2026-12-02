import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import EditContact from "./EditContact";
import AddContact from "./AddContact";
import "./App.css";
import ContactList from "./ContactList";
import Header from "./Header";
import ContactDetail from "./ContactDetail";
import DeleteContact from "./DeleteContact";
import { ContactsCrudProvider } from "../context/ContactsCrudContext";

function App() {
    return (
        <div className="ui container">
            <Router>
                <Header />
                <ContactsCrudProvider>
                    <div style={{ marginTop: "5em" }}>
                        <Routes>
                            <Route path="/" element={<ContactList />} />
                            <Route path="/add" element={<AddContact />} />
                            <Route path="/edit/:id" element={<EditContact />} />
                            <Route path="/contact/:id" element={<ContactDetail />} />
                            <Route path="/delete/:id" element={<DeleteContact />} />
                        </Routes>
                    </div>
                </ContactsCrudProvider>
            </Router>
        </div>
    );
}

export default App;
