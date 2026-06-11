import React from 'react'
import { useState, useEffect } from 'react';
import { Component } from 'react';
import { toast, ToastContainer  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useHistory } from 'react-router-dom';

import UsersTopic from './ListUsersTopic';
const UserData = () => {
    const [errorMessages, setErrorMessages] = useState([]);
    const [usersTopics, setUsersTopics] = useState([])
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
      useEffect(() => {
        const GetDataUser = () => {
            fetch(`http://localhost:3003/api/GetUserData`, {})
                .then(response => response.json())
                .then(data => {
                    console.log('Odgovor sa servera:', data.user);
                    
                    if (data.user === 'NijeUlogovan') {
                        setErrorMessages(data.error || ['Niste ulogovani.']);
                        setFormData((prevData) => ({
                            ...prevData,
                            firstName: "",
                            lastName: "",
                            address: "",
                            city: "",
                            country: "",
                            phoneNumber: "",
                            email: "",
                            password: ""
                        }));
                        toast.error('Niste ulogovani!', {
                            position: 'top-right',
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                        });
                        setTimeout(() => {
                            history.push('/login');
                          }, 2000);
                    }else{
                        setFormData(data.user)
                    }
                    
                       
                 
                        
                })
                .catch(error => {
                    console.error('Greška prilikom slanja zahteva:', error);
                    // Dodajte logiku za obradu grešaka ako je potrebno
                });

        };

        GetDataUser();
    }, []); 
    useEffect(() => {
      const GetUsersTopics = () => {
          fetch(`http://localhost:3003/api/GetUsersTopics`, {})
              .then(response => response.json())
              .then(data => {
                  console.log('Odgovor sa servera:', data);
                  
                  setUsersTopics(data.usersTopics)
                  
                     
               
                      
              })
              .catch(error => {
                  console.error('Greška prilikom slanja zahteva:', error);
                  // Dodajte logiku za obradu grešaka ako je potrebno
              });

      };

      GetUsersTopics();
  }, []); 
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
    
         
        fetch(`http://localhost:3003/api/UpdateUserData`, {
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
            
              console.log(data.NewData)
              // Dodajte logiku za obradu odgovora sa servera ako je potrebno
              if (data.success) {
                toast.success('Uspešno ste se azurirali podatke!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setTimeout(() => {
                    history.push('/ChangeDataUser');
                  }, 3000);
            } else {
                setErrorMessages(data.error || ['Greška prilikom azuriranja. Pokušajte ponovo.']);
      
                toast.error('Greska prilikom azuriranja. Pokušajte ponovo.', {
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
      const onClose = (topicId) => {
        
        const requestBody = {
            IdTopicCom : topicId,
           
          };
    
         
        fetch(`http://localhost:3003/api/disableCom`, {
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
                toast.success('Uspešno ste se iskljucili komentarisanje!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
             
    
              toast.error('Vec ste zatvorili komentarisanje', {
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
      const onDelete = (topicId) => {
        const requestBody = {
          IdTopicCom : topicId,
         
        };
  
       
      fetch(`http://localhost:3003/api/DeleteTopic`, {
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
              toast.success('Uspešno ste se obrisali!', {
                  position: 'top-right',
                  autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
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
      const onAllow = (topicId) => {
        
        const requestBody = {
            IdTopicCom : topicId,
           
          };
    
         
        fetch(`http://localhost:3003/api/AllowCom`, {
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
                toast.success('Uspešno ste se upalili komentare na temu!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
             
    
              toast.error('Vec je otovrena za  komentarisanje', {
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
                placeholder={formData.ime}
                
                required
              />
  
              <label htmlFor="lastName">Prezime:</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder={formData.prezime}
                required
              />
  
              <label htmlFor="address">Adresa:</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder={formData.adresa}
                required
              />
  
              <label htmlFor="city">Grad:</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder={formData.grad}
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
                placeholder={formData.drzava}
                required
              />
              <label htmlFor="phoneNumber">Broj telefona:</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                placeholder={formData.telefon}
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
                placeholder={formData.email}
                required
                readOnly
              />
  
              <label htmlFor="password">Lozinka:</label>
              <input
                type="text"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={formData.lozinka}
                required
              />
            </div>
          </div>
  
          <div className="form-row">
            <button type="button" onClick={SendToBackend}>
              Update
            </button>
          </div>
        </form>
        <ToastContainer />
        <div className="error-messages">
            {errorMessages.map((message, index) => (
                <p key={index}>{message}</p>
            ))}
        </div>
        <h1>Topics</h1>
            {usersTopics && usersTopics.map(topic => (

                <UsersTopic
                    key={topic.id}
                    title={topic.title}
                   
                    onClose={() => onClose(topic.id)}
                    onAllow={() => onAllow(topic.id)}
                    onDelete={()=> onDelete(topic.id)}
                    
                />
            ))}
      </div>
 
    )
}
 
export default UserData;