import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { TOKEN } from './CommentArea'; 

const AddComment = ({ asin, onCommentAdded }) => {
    const [newComment, setNewComment] = useState({ comment: '', rate: 1 });

    const handleSendComment = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://striveschool-api.herokuapp.com/api/comments/', {
                method: 'POST',
                body: JSON.stringify({ ...newComment, elementId: asin }),
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${TOKEN}`
                }
            });
            if (response.ok) {
                alert("Commento inviato!");
                setNewComment({ comment: '', rate: 1 });
                onCommentAdded(); 
            }
        } catch (err) { console.error(err); }
    };

    return (
        <Form onSubmit={handleSendComment} className="mt-3">
            <Form.Control type="text" placeholder="Commento..." value={newComment.comment} onChange={(e) => setNewComment({ ...newComment, comment: e.target.value })} required />
            <Form.Control type="number" min="1" max="5" value={newComment.rate} onChange={(e) => setNewComment({ ...newComment, rate: parseInt(e.target.value) })} />
            <Button type="submit" className="mt-2">Invia</Button>
        </Form>
    );
};

export default AddComment;