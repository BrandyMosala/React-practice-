function Header() {
    return(
        <header>
     
            <h1>Welcome to react</h1>
            <p>This is my first React componenet</p>
            <nav className="navbar">
                <ul>
                <li> <a href = "#">Header</a> </li>
                <li> <a href = "#">About</a> </li>
                <li> <a href = "#">Service</a> </li>
                <li> <a href = "#">Contact</a> </li>
                
                </ul>
            </nav>
        </header>
    )
}
export default Header;