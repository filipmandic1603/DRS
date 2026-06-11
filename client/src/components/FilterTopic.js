import React from 'react';
import { toast, ToastContainer  } from 'react-toastify';
import { useState, useEffect } from 'react';

const FilterTopic = () => {
  const [searchInput, setSearchInput] = useState('');
  const [filterOption, setFilterOption] = useState('mostComments');

  const onSearch = () => {
    const requestBody = {
      topicSearch : searchInput
    };

   
  fetch(`http://localhost:3003/api/SearchTopic`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      
      },
      body: JSON.stringify(requestBody)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Odgovor sa servera:', data);
        
     
        if (data.success) {
         
         
      } else {
         
          
          toast.error('Morate uneti ime teme!', {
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
       
      });
  };
  const onFilter = (Topic) => {
    const requestBody = {
      topicSearch : Topic
    };

   
  fetch(`http://localhost:3003/api/SearchTopic`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      
      },
      body: JSON.stringify(requestBody)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Odgovor sa servera:', data);
      
        
     
        if (data.success) {
         
         
      } else {
           
           
          toast.error('Morate uneti ime teme!', {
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
       
      });
  };
  return (
    <div className="d-flex align-items-center">
      <input
        type="text"
        placeholder="Pretraga..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="form-control mr-2"
      />
      <button type="button" style={{ width: '100px' }} onClick={onSearch} className="btn btn-primary">
        Pretraži
      </button>
      <select
        value={filterOption}
        onChange={(e) => setFilterOption(e.target.value)}
        className="form-control mr-2"
      >
        <option value="mostComments">Najviše komentara</option>
        <option value="mostLikes">Najviše lajkova</option>
        <option value="mostDislikes">Najviše dislajkova</option>
      </select>

      <button type="button" style={{ width: '100px' }} onClick={onFilter} className="btn btn-primary">
        Filtriraj
      </button>
     
    </div>
  );
};

export default FilterTopic;
