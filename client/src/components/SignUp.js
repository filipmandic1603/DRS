import React from 'react'
import { useState, useEffect } from 'react';
import { Component } from 'react';
import { toast, ToastContainer  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useHistory } from 'react-router-dom';
import './SignUp.css';
const SignUpPage = () => {
    const [errorMessages, setErrorMessages] = useState([]);

    const history = useHistory();
    const [formData, setFormData] = useState({
        ime: "",
        prezime: "",
        adresa: "",
        grad: "",
        drzava: "",
        telefon: "",
        email: "",
        lozinka: ""
      });
      const SendToBackend = () =>{
        setErrorMessages([]); 
        const requestBody = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            address: formData.address,
            country: formData.country,
            city: formData.city,
            phoneNumber: formData.phoneNumber,
            email: formData.email,
            password: formData.password
          };
    
         
        fetch(`http://localhost:3003/api/SignUp`, {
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
                toast.success('Uspešno ste se registrovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setTimeout(() => {
                    history.push('/login');
                  }, 3000);
            } else {
                setErrorMessages(data.error || ['Greška prilikom registracije. Pokušajte ponovo.']);
      
                toast.error('Greška prilikom registracije. Pokušajte ponovo.', {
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
        <div className="SignUp">
        <form>
          <div className="form-row">
            <div className="form-column">
              <label htmlFor="firstName">Ime:</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder='Unesite ime...'
                required
              />
  
              <label htmlFor="lastName">Prezime:</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder='Unesite prezime...'
                required
              />
  
              <label htmlFor="address">Adresa:</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder='Unesite adresu...'
                required
              />
  
              <label htmlFor="city">Grad:</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder='Unesite ime grad...'
                required
              />
            </div>
  
            <div className="form-column">
            <label htmlFor="country">Drzava:</label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder='Unesite ime drzave...'
                required
              />
              <label htmlFor="phoneNumber">Broj telefona:</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                placeholder='Unesite vas broj telefona...'
                onChange={handleChange}
                required
              />
  
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder='Unesite vas e-mail...'
                required
              />
  
              <label htmlFor="password">Lozinka:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder='Unesite vasu lozinku...'
                required
              />
            </div>
          </div>
  
          <div className="form-row">
            <button type="button" onClick={SendToBackend}>
              Sign up
            </button>
          </div>
        </form>
        <ToastContainer />
        <div className="error-messages">
            {errorMessages.map((message, index) => (
                <p key={index}>{message}</p>
            ))}
        </div>

      </div>
 
    )
}

export default SignUpPage