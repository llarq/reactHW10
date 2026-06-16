import React from "react";

const ContactListItem = ({id, name, number, onDeleteContact}) => (
    <li>
        {name}: {number} {''}
        <button type="button" onClick={() => onDeleteContact(id)}>Delete</button>
    </li>
)

export default ContactListItem