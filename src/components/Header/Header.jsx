import { useState } from "react"
import "./Header.css"
import search from "../../assets/search.svg"
import filter from "../../assets/filter.svg"
import bell from "../../assets/bell.svg"


export const Header = () => {
    const menu = ["All", "Movie", "Series", "Genres"]
    const [active, setActive] = useState("All")

    return (
        <header>

            <nav className="header-l">
                {menu.map(item => (
                    <div className="menu-item" key={item}>
                        <a href="#" className={active === item ? "active" : ""} onClick={() => setActive(item)} > {item} </a>
                    </div>
                ))}
            </nav>

            <div className="header-r">
                <div className="search">
                    <img className="search-icon" src={search} alt="" />
                    <input type="text" placeholder="Search the series, movie ..." />
                    <img className="filter-icon" src={filter} alt="" />
                </div>

                <div className="notification">
                    <img src={bell} alt="" />
                    <span className="red-circle"></span>
                </div>

                <div className="profile">
                    <img src="https://i.pinimg.com/1200x/3a/81/14/3a81141e65cda875353696646afdf758.jpg" alt="" />
                </div>
            </div>
        </header>
    )
}