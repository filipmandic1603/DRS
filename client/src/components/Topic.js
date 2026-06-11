import React from 'react';
import Button from 'react-bootstrap/Button';
import './Topic.css'
const Topic = ({ title, description, vote, downVote, numOfComments, onSubscribe, onVote, onDownvote, onClick }) => {
    return (
        <div className="topic-container">
            <div className="topic-header d-flex align-items-center justify-content-between">
                <h1>{title}</h1>
                <Button style={{ width: '100px' }} onClick={onSubscribe}>Subscribe</Button>
            </div>
            <div className="topic-body">
                <h4>Opis:</h4>
                <p>{description}</p>
            </div>
            <div className="topic-footer d-flex justify-content-between">
                <Button style={{ width: '100px' }} variant="success" onClick={onVote}>
                    Vote <span className="badge">{vote}</span>
                </Button>
                <Button style={{ width: '100px' }} variant="danger" onClick={onDownvote}>
                    Downvote <span className="badge">{downVote}</span>
                </Button>
                <Button style={{ width: '100px' }} variant="info" onClick={onClick}>
                    Comment {numOfComments}
                </Button>
            </div>
        </div>
    );
};

export default Topic;
