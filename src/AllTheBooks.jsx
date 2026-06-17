// AllTheBooks.jsx
import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import SingleBook from './SingleBook';
import CommentArea from './CommentArea';

const AllTheBooks = ({ books, searchQuery }) => {
  const [selectedAsin, setSelectedAsin] = useState(null);

  return (
    <Container className="my-4">
      <Row>
        <Col md={8}>
          <Row>
            {books
              ?.filter((book) =>
                book?.title?.toLowerCase().includes(searchQuery.toLowerCase())
              )
              ?.map((book) => (
                <SingleBook
                  key={book.asin}
                  book={book}
                  selectedAsin={selectedAsin}
                  // MODIFICA QUI: Se l'asin cliccato è uguale a quello già selezionato, imposta null (deseleziona), altrimenti selezionalo
                  changeSelectedBook={(asin) => setSelectedAsin(prevAsin => prevAsin === asin ? null : asin)}
                />
              ))}
          </Row>
        </Col>

        <Col md={4}>
          {/* Modifica applicata: il componente viene renderizzato solo se c'è un libro selezionato */}
          {selectedAsin && <CommentArea asin={selectedAsin} />}
        </Col>
      </Row>
    </Container>
  );
};

export default AllTheBooks;