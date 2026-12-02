import React from "react";
import { Link } from "react-router-dom";
import user from "../images/user.jpg";

const ContactCard = (props) => {
    const { id, name, email } = props.contact;

    return (
        <div className="item">
            <img className="ui avatar image" src={user} alt="user" />
            <div className="content">
                <Link to={`/contact/${id}`} state={{ contact: props.contact }}>
                    <div className="header">{name}</div>
                    <div>{email}</div>
                </Link>
            </div>
            <Link to={`/delete/${id}`} state={{ contact: props.contact }}>
                <i
                    className="trash alternate outline icon"
                    style={{ color: "red", marginTop: "7px", float: "right" }}
                ></i>
            </Link>
            <Link to={`/edit/${id}`} state={{ contact: props.contact }}>
                <i
                    className="edit alternate outline icon"
                    style={{ color: "blue", marginTop: "7px", float: "right" }}
                ></i>
            </Link>
        </div>
    );
};

export default ContactCard;
