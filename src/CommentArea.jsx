import React, { useState, useEffect } from 'react';
import { Spinner, Alert } from 'react-bootstrap';
import CommentsList from './CommentsList';
import AddComment from './AddComments';


export const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYxZGRiNDRkYmFmY2YwMDAxNGEwNDQyMCIsImlhdCI6MTY0MTk3NDg4N30.rQyqNn740hB80s3m0cR4S47W952292_K624249129532'; 

const CommentArea = ({ asin }) => {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);

    const fetchComments = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`https://striveschool-api.herokuapp.com/api/books/${asin}/comments/`, {
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            });
            if (response.ok) {
                const data = await response.json();
                setComments(data);
            } else { setError(true); }
        } catch (err) { setError(true); } 
        finally { setIsLoading(false); }
    };

    useEffect(() => {
        if (asin) fetchComments();
    }, [asin]);

    return (
        <div className="p-3 border mt-2">
            <h4>Commenti</h4>
            {isLoading && <Spinner animation="border" />}
            {error && <Alert variant="danger">Errore nel caricamento.</Alert>}
            {!isLoading && !error && <CommentsList comments={comments} />}
            <AddComment asin={asin} onCommentAdded={fetchComments} />
        </div>
    );
};

export default CommentArea;