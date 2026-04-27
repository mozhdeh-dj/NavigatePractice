import { useState } from "react";
import { Navigate } from "react-router-dom";
import "./style.css"; 

function PageTwo() {
    const [rating, setRating] = useState(0)
    const [NextPage, setNextPage] = useState(false)
    const [hoverRating, setHoverRating] = useState(0)

    if (NextPage) {
        return <Navigate to={'/page3'} />
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (rating === 0) {
            alert("لطفاً یک امتیاز انتخاب کنید!")
            return
        }
        localStorage.setItem("rating", rating)
        setNextPage(true)
    }

    return (
        <div className="page-container"> 
            <form className="form" onSubmit={handleSubmit}>
                <div className="star-rating"> 
                    <div className="stars-container"> 
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className={`star ${star <= (hoverRating || rating) ? 'active' : ''}`}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                    <p className="rating-text">
                        {rating === 0 && "✨ روی ستاره‌ها کلیک کنید تا امتیاز دهید ✨"}
                        {rating === 1 && "⭐ خیلی ضعیف"}
                        {rating === 2 && "⭐⭐ ضعیف"}
                        {rating === 3 && "⭐⭐⭐ متوسط"}
                        {rating === 4 && "⭐⭐⭐⭐ خوب"}
                        {rating === 5 && "⭐⭐⭐⭐⭐ عالی!"}
                    </p>
                </div>
                <button className="button" type="submit">ثبت امتیاز و ادامه</button> 
            </form>
        </div>
    )
};

export default PageTwo;