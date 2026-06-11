import React from 'react';
import { Button, Col, Row } from 'react-bootstrap';

const UsersTopic = ({ title, onClose, onDelete, onAllow }) => {
  return (
    <div className="d-flex align-items-center justify-content-center mt-4">
      <Row className="align-items-center">
        <Col xs={12} md={4} className="mb-2">
          <h4>{title}</h4>
        </Col>
        <Col xs={12} md={8} className="d-flex justify-content-around">
          <Button style={{ width: '150px' }} variant="danger" onClick={onClose}>
            Disable Comments
          </Button>
          <Button style={{ width: '150px' }} variant="success" onClick={onAllow}>
            Allow Comments
          </Button>
          <Button style={{ width: '100px' }} variant="info" onClick={onDelete}>
            Delete
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default UsersTopic;
