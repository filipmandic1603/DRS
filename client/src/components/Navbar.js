import React from "react";
import { Link } from "react-router-dom";
import { useHistory } from 'react-router-dom';
import { toast, ToastContainer  } from 'react-toastify';

const Navbar = () => {
    const history = useHistory()
    const LogOut = () =>{
   
    fetch(`http://localhost:3003/api/Logout`, {})
            .then(response => response.json())
            .then(data => {
              console.log('Odgovor sa servera:', data);
              // Dodajte logiku za obradu odgovora sa servera ako je potrebno
              if (data.success) {
                toast.success('Uspesno ste se odjavili', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                setTimeout(() => {
                    history.push('/');
                  }, 3000);
            }else
            {
                toast.error('Niste ulogovani.', {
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
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Topics</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/signup">Sign Up</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/login">Log In</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/create_topic">Create Topic</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/ChangeDataUser">User data</Link>
                        </li>
                        <li className="nav-item">
                              <button onClick={LogOut} style={{ backgroundColor: 'red', color: 'white' }}>Logout</button>

                        </li>
                        
                    </ul>
                </div>
            </div>
            <div className="Logout">
                 <ToastContainer/>
            </div>
        </nav>
        
    )
}

export default Navbar