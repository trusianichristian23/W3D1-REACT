// SingleBook.jsx
import React, { useContext } from 'react';
import { Card, Col } from 'react-bootstrap';
import { ThemeContext } from './ThemeContext';

const SingleBook = ({ book, selectedAsin, changeSelectedBook }) => {
  const { theme } = useContext(ThemeContext);
  const selected = selectedAsin === book.asin;

  return (
    <Col xs={12} sm={6} md={4} className="mb-4">
      <Card
        onClick={() => changeSelectedBook(book.asin)}
        style={{
          border: selected ? '3px solid red' : '1px solid #ddd',
          backgroundColor: theme === 'dark' ? '#333' : '#fff',
          color: theme === 'dark' ? '#fff' : '#000',
          cursor: 'pointer'
        }}
      >
        <Card.Img variant="top" src={book.img} />
        <Card.Body>
          <Card.Title className="text-truncate">{book.title}</Card.Title>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SingleBook;