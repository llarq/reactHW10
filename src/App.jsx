import React, { Component } from 'react';
import { useState } from 'react'
import {nanoid} from "nanoid";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Filter from './components/Filter';

const INITIAL_CONTACTS = [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
]

class App extends Component {
  state = {
    contacts: [],
    filter: '',
  }

  componentDidMount() {
    const savedContacts = localStorage.getItem('contacts')

    if (savedContacts) {
      this.setState({contacts: JSON.parse(savedContacts)})
    } else {
      this.setState({contacts: INITIAL_CONTACTS})
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem('contacts', JSON.stringify(this.state.contacts))
    }
  }

  addContact = ({name, number}) => {
    const {contacts} = this.state
    const isDuplicate = contacts.some(contact => contact.name.toLowerCase() === name.toLowerCase())

    if (isDuplicate) {
      alert(`${name} is already in contacts.`)
      return
    }

    const newContact = {
      id: nanoid(),
      name,
      number,
    }

    this.setState(prevState => ({
      contacts: [...prevState.contacts, newContact],
    }))
  };

  changeFilter = e => {
    this.setState({ filter: e.target.value })
  }

  getFilteredContacts = () => {
    const {contacts, filter} = this.state;
    const normalizedFilter = filter.toLowerCase()

    return contacts.filter(contact => contact.name.toLowerCase().includes(normalizedFilter))
  }

  deleteContact = contactId => {
    this.setState(prevState => ({
      contacts: prevState.contacts.filter(contact => contact.id !== contactId)
    }))
  };

  render () {
    const {filter} = this.state
    const filteredContacts = this.getFilteredContacts()

    return (
      <div>
        <h1>Phonebook</h1>
        <ContactForm onSubmit={this.addContact}/>

        <h2>Contacts</h2>
        <Filter value={filter} onChange={this.changeFilter}/>
        <ContactList contacts={filteredContacts} onDeleteContact={this.deleteContact}/>
      </div>
    )
  }
}

export default App
