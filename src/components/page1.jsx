import { useState } from "react";
import { Navigate } from "react-router-dom";
import './style.css'
function PageOne() {
    const [name, setName] = useState("")
    const [NextPage, setNextPage] = useState(false)

    if (NextPage) {
        return <Navigate to={'/page2'} />
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if(name.trim() === ''){
            alert('نام خود را وارد کنید')
            return
        }
        localStorage.setItem('name', name)
        setNextPage(true)
    }
    return (
        <div className="page-container">
            <form className="form" onSubmit={handleSubmit} dir="rtl">
                <input
                    className="input"
                    type="text"
                    placeholder="نام خود را وارد کنید"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button className="button" type="submit">تایید</button>
            </form>
        </div>
    )
};

export default PageOne;