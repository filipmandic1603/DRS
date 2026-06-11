import React from 'react'
import { useState, useEffect } from 'react';
import { Component } from 'react';
import { toast, ToastContainer  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useHistory } from 'react-router-dom';
import './Login.css';

const LogInPage = () => {
    const [errorMessages, setErrorMessages] = useState([]);

    const history = useHistory();
    const [formData, setFormData] = useState({
        email: "",
        lozinka: ""
      });
      const SendToBackend = () =>{
        setErrorMessages([]); 
        const requestBody = {
            email: formData.email,
            password: formData.password
          };
    
         
        fetch(`http://localhost:3003/api/Login`, {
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
                toast.success('Uspešno ste se ulogovali!', {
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
                setErrorMessages(data.error || ['Greška prilikom logovanja. Pokušajte ponovo.']);
      
                toast.error('Greška prilikom logovanja. Pokušajte ponovo.', {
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
                <label htmlFor="email">E-mail:</label>
                <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='Unesite e-mail...'
                    required
                />
                <label htmlFor="password">Lozinka:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder='Unesite lozinku...'
                    required
                />
                </div>
                <div className='button'>
                    <button type="button" onClick={SendToBackend}>
                    Log in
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

export default LogInPage