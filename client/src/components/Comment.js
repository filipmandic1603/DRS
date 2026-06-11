import React from "react";
import { Button, Col, Row } from "react-bootstrap";

const Comment = ({ description, vote, downVote, name, onVote, onDownvote }) => {
  return (
    <div className="Comment mb-3">
      <Row className="align-items-center">
        <Col xs={12} md={3}>
        <p className="mt-2">{name} : </p>
        </Col>
        <Col xs={12} md={3}>
          <p>{description}</p>
        </Col>
        <Col xs={12} md={3} className="d-flex justify-content-center">
          <Button style={{ width: '120px' }} variant="success" onClick={onVote}>
            Vote {vote}
          </Button>
        </Col>
        <Col xs={12} md={3} className="d-flex justify-content-center">
          <Button style={{ width: '120px' }} variant="danger" onClick={onDownvote}>
            DownVote {downVote}
          </Button>
        </Col>
      </Row>
      
    </div>
  );
};

export default Comment;
