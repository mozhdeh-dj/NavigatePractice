import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import "./style.css";

function PageThree() {
  const [name, setName] = useState("")
  const [rating, setRating] = useState("")
  const [redirect, setRedirect] = useState(false)

  useEffect(() => {
    const storedName = localStorage.getItem("name")
    const storedRating = localStorage.getItem("rating")

    if (!storedName || !storedRating) {
      setRedirect(true);
    } else {
      setName(storedName);
      setRating(storedRating);
    }
  }, [])

  if (redirect) return <Navigate to="/" />

  return (
    <div className="page-container" dir="rtl">
      <h2 className="title">صفحه سوم</h2>
      <p className="info-text">نام: {name}</p>
      <p className="info-text">امتیاز: {rating}</p>
    </div>
  )
}

export default PageThree;