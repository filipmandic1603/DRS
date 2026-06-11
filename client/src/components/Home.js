import React from 'react'
import { useState, useEffect } from 'react';
import {useForm} from 'react-hook-form'
import {Modal, Form, Button} from 'react-bootstrap'
import { useHistory } from 'react-router-dom';
import { toast, ToastContainer  } from 'react-toastify';
import Topic from './Topic'
import Comment from './Comment';
import FilterTopic from './FilterTopic';


const HomePage = () => {
    const [topics, setTopics] = useState([]);
    const [usersTopics, setUsersTopics] = useState([]);
    const [topicFound, setTopicsSearch] = useState([]);
    const [comments, setComments] = useState([]);
    const [topicIdcomm, setTopicId] = useState(0);
    const [descriptionCom, setDescCom] = useState('')
    const [vote, setVote] = useState(0)
    const [downVote, SetDownVote] = useState(0)
    const [errorMessages, setErrorMessages] = useState([]);
    const [show, setShow] = useState(false)
    const [searchInput, setSearchInput] = useState('');
    const [filterOption, setFilterOption] = useState('mostComments');
    const { register, reset, handleSubmit, setValue, formState: { errors } } = useForm()
    const history = useHistory();
    const GetTopics = () => {
         
        fetch('http://localhost:3003/api/AllTopics')
            .then(response => response.json())
            .then(data => {
                setTopics(data.topics)
                console.log(data.topics)
            })
            .catch(error => console.error('Greška prilikom dohvata tema:', error));
    }
    useEffect(() => {
       
        GetTopics();
     //    const intervalId = setInterval(GetTopics, 500);
    
        // Clean up the interval on component unmount
      //  return () => clearInterval(intervalId);
    }, []);
   
    const GetUsersTopics = () => {
         
        fetch('http://localhost:3003/api/UsersTopics')
            .then(response => response.json())
            .then(data => {
                setUsersTopics(data.UsersTopics)
                console.log(data.UsersTopics)
            })
            .catch(error => console.error('Greška prilikom dohvata tema:', error));
    }
    useEffect(() => {
       
        GetUsersTopics();
    }, []);
        const GetCommentsForTopic = () => {
            const requestBody = {
                IdTopic: topicIdcomm
              };
        
             
            fetch(`http://localhost:3003/api/GetComments`, {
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
                  setComments(data.listcomments)
                  
                  // Dodajte logiku za obradu odgovora sa servera ako je potrebno
                  if (data.success) {
                   
                   
                } else {
                    setErrorMessages(data.error || ['Greška prilikom azuriranja. Pokušajte ponovo.']);
                    closeModal()
                    toast.error('Da bi ste ostavili komentar, morate se prvo ulogovati', {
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
            }
      
    useEffect(() => {

        GetCommentsForTopic();
    }, [topicIdcomm]);     
   
    const handleSubscribe = (topicId) => {
       
        setErrorMessages([]); 
        const requestBody = {
            IdTopic: topicId
          };
    
         
        fetch(`http://localhost:3003/api/UserSubscribe`, {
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
                toast.success('Uspešno ste se susbcribe-ovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                setErrorMessages(data.error || ['Greška prilikom azuriranja. Pokušajte ponovo.']);
      
                toast.error(data.error, {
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
    const handleDescriptionChange = (e) => {
        setDescCom(e.target.value);
    };
    const handleVote = (topicId) => {
        const requestBody = {
            IdTopic: topicId
          };
        fetch(`http://localhost:3003/api/VoteTopic`, {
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
                toast.success('Uspešno ste se vote-ovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                 
      
                toast.error('Da bi ste vote-ovali, morate se prvo ulogovati', {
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
    const handleVoteComm = (topicId) => {
        const requestBody = {
            IdComm: topicId
          };
        fetch(`http://localhost:3003/api/VoteComm`, {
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
                toast.success('Uspešno ste se vote-ovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                 
      
                toast.error('Da bi ste vote-ovali, morate se prvo ulogovati', {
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

    const handleDownvote = (topicId) => {
        
        const requestBody = {
            IdTopic: topicId
          };
        fetch(`http://localhost:3003/api/downVoteTopic`, {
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
                toast.success('Uspešno ste se downvote-ovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                 
      
                toast.error('Da bi ste downvote-ovali, morate se prvo ulogovati', {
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
    const handleDownvoteComm = (topicId) => {
        const requestBody = {
            IdComm: topicId
          };
        fetch(`http://localhost:3003/api/downVoteComm`, {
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
                toast.success('Uspešno ste se downvote-ovali!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                 
      
                toast.error('Da bi ste downvote-ovali, morate se prvo ulogovati', {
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
    const handleComment = () => {
        // Implementirajte logiku komentara
        setErrorMessages([]); 
        const requestBody = {
            IdTopic : topicIdcomm,
            description : descriptionCom
          };
    
         
        fetch(`http://localhost:3003/api/PostComment`, {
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
                setDescCom('')
                toast.success('Uspešno ste se ostavili komentar!', {
                    position: 'top-right',
                    autoClose: 3000,  // Zatvori obaveštenje nakon 3 sekunde
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
               
            } else {
                setErrorMessages(data.error || ['Greška prilikom komentarisanja. Pokušajte ponovo.']);
      
                toast.error(data.error, {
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
    
    const closeModal = () => {
        setShow(false)
    }

    const showModal = (id) => {
        setShow(true)
        GetCommentsForTopic(id)
        setTopicId(id)
        {comments && comments.map(
            (comment) => {
                
                    <Comment
                        description={comment.description}
                        name={comment.name}
                    />  
                
            }
        )}

    }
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
            setTopics(data.topicFound)
         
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
  const onFIlter = () => {
    const requestBody = {
      topicSearch : filterOption
    };

   
  fetch(`http://localhost:3003/api/FilterTopics`, {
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
            setTopics(data.topicFound)
         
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
        <div className="home mx-auto">
            <Modal
                show={show}
                size='lg'
                onHide={closeModal}
            >   
                
                <Modal.Header closeButton>
                    <Modal.Title>
                        Comments
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <div>
                        {comments && comments.map((comment) => (
                            <Comment
                                key={comment.id}  
                                description={comment.description}
                                vote={comment.vote}
                                downVote={comment.downVote}
                                onVote={() => handleVoteComm(comment.id)}
                                onDownvote={() => handleDownvoteComm(comment.id)}
                                name={comment.userName}
                            />
                        ))}
                    </div>
                    <form>
                       
                      
                        <Form.Group>
                            <textarea
                                id="description"
                                name="description"
                                value={descriptionCom}
                                onChange={handleDescriptionChange}
                                placeholder='Unesite opis teme...'
                                style={{ resize: 'none', width: '100%', minHeight: '100px' }}
                            />
                        </Form.Group>
                        {errors.descriptionCom && <p style={{ color: 'red' }}><small>Description is required</small></p>}
                        {errors.descriptionCom?.type === "maxLength" && <p style={{ color: 'red' }}><small>description should be 255 characters max</small></p>}
                        <br></br>
                        <br></br>
                        <Form.Group>
                            <Button variant='primary' onClick={handleSubmit(handleComment)}>Comment</Button>
                        </Form.Group>

                    </form>
                </Modal.Body>
            </Modal>
            <div className="d-flex justify-content-center align-items-center">
                <input
                    type="text"
                    placeholder="Topic name..."
                    value={searchInput}
                    style={{ width: '200px' }}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="form-control mr-2"
                />
                <button type="button" style={{ width: '100px' }} onClick={onSearch} className="btn btn-primary">
                    Search
                </button>
                <select
                    value={filterOption}
                    onChange={(e) => setFilterOption(e.target.value)}
                    className="form-control mr-2"
                    style={{ width: '300px' }}
                >
                    <option value="mostComments">Most comments</option>
                    <option value="mostVotes">Most votes</option>
                    <option value="mostDownVotes">Most downvotes</option>
                </select>

                <button type="button" style={{ width: '100px' }} onClick={onFIlter}  className="btn btn-primary">
                    Sort
                </button>
                
            </div>
                <div className="d-flex flex-column align-items-center">
                    <h1>My topics</h1>    
                    {usersTopics && usersTopics.map(topic => (

                        <Topic
                            key={topic.id}
                            title={topic.title}
                            description={topic.description}
                            vote={topic.vote}
                            numOfComments={topic.numOfComment}
                            downVote={topic.downVote}
                            onSubscribe={() => handleSubscribe(topic.id)}
                            onVote={() => handleVote(topic.id)}
                            onClick ={() => {showModal(topic.id)}}
                            onDownvote={() => handleDownvote(topic.id)}
                            
                        />
                    ))}     
                    <h3>***********************************************************************************************************</h3>      
                    <h1>Topics</h1>
                    {topics && topics.map(topic => (

                        <Topic
                            key={topic.id}
                            title={topic.title}
                            description={topic.description}
                            vote={topic.vote}
                            downVote={topic.downVote}
                            numOfComments={topic.numOfComment}
                            onSubscribe={() => handleSubscribe(topic.id)}
                            onVote={() => handleVote(topic.id)}
                            onClick ={() => {showModal(topic.id)}}
                            onDownvote={() => handleDownvote(topic.id)}
                            
                        />
                    ))}
                    
                </div>
            <ToastContainer/>
        </div>
    )
}

export default HomePage