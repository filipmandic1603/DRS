import React from 'react'
import { useState, useEffect } from 'react';
import { Component } from 'react';
import { toast, ToastContainer  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useHistory } from 'react-router-dom';
const CreateTopicPage = () => {
    const [errorMessages, setErrorMessages] = useState([]);

    const history = useHistory();
    const [Description, setDescription] = useState('');

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    };
    const [formData, setFormData] = useState({
        topicName: "",
        description: ""
      });
      const SendToBackend = () =>{
        setErrorMessages([]); 
        const requestBody = {
            topicName: formData.topicName,
            description: Description
          };
    
         
        fetch(`http://localhost:3003/api/CreateTopic`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
              // Dodajte dodatne zaglavlje prema potrebi (npr. token za autentifikaciju)
            },
            body: JSON.stringify(requestBody)
          })
            .then(response => response.json())
            .then(data => {
              console.log('Odgovor sa servera:', data);
              // Dodajte logiku za obradu odgovora sa servera ako je potrebno
              if (data.success) {
                toast.success('Uspešno ste se kreirali temu!', {
                    position: 'top-right',
                    autoClose: 2000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setTimeout(() => {
                    history.push('/home');
                  }, 2000);
            } else {
                setErrorMessages(data.error || ['Greška prilikom kreiranja. Pokušajte ponovo.']);
      
                toast.error('Greška prilikom kreiranja. Pokušajte ponovo.', {
                    position: 'top-right',
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
            }
            })
            .catch(error => {
              console.error('Greška prilikom slanja zahteva:', error);
              // Dodajte logiku za obradu grešaka ako je potrebno
            });
        };
        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData((prevData) => ({
              ...prevData,
              [name]: value
            }));
          };
    return (
        <div className="Login">
          <from>
            <div className="form-column">
                <label htmlFor="topicName">Naslov:</label>
                <input
                    type="text"
                    id="topicName"
                    name="topicName"
                    value={formData.topicName}
                    onChange={handleChange}
                    placeholder='Unesite naslov teme...'
                    required
                />
                <label htmlFor="descrtption">Opis:</label>
               
                <textarea
                    id="description"
                    name="description"
                    value={Description}
                    onChange={handleDescriptionChange}
                    placeholder='Unesite opis teme...'
                    style={{ resize: 'none', width: '100%', minHeight: '100px' }}
                />
         
                </div>
                <div className='button'>
                    <button type="button" onClick={SendToBackend}>
                    Create
                    </button>
                </div>
          </from>
          <ToastContainer />
            <div className="error-messages">
                {errorMessages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))}
            </div>

        </div>
    )
}

export default CreateTopicPage