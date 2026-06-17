import React from 'react';
import { ListGroup } from 'react-bootstrap';

const SingleComment = ({ comment }) => (
    <ListGroup.Item>
        {comment.comment} - <strong>{comment.rate}/5</strong>
    </ListGroup.Item>
);

const CommentsList = ({ comments }) => (
    <ListGroup className="mb-3">
        {comments.map((c) => (
            <SingleComment key={c._id} comment={c} />
        ))}
    </ListGroup>
);

export default CommentsList;