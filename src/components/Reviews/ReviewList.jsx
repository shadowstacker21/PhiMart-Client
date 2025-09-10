import React from 'react';
import ReviewCart from './ReviewCart';

const ReviewList = ({
  reviews,
  user,
  editReview,
  setEditReview,
  editingId,
  setEditingId,
  handleUpdateReview,
  handleDeleteReview
  }) => {
   
        
           return reviews.map((review)=>(
             <ReviewCart key={review.id} 
             review={review} 
             user={user} 
             editReview={editReview} 
             setEditReview={setEditReview}
             onEditClick ={()=>{
              setEditingId(review.id)
              setEditReview({
                   ratings:review.ratings,
                   comment:review.comment
              })
             
              
             }}
              isEditing = {editingId === review.id}
              onCancelEdit = {()=>setEditingId(null)}
              onSaveEdit={handleUpdateReview}
              onDeleteClick = {()=>handleDeleteReview(review.id)}
               />
            ))
            
       
    
};

export default ReviewList;