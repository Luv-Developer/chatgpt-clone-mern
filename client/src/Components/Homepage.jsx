import {Link} from "react-router-dom"
const Homepage = () =>{
    return(
        <>
        <ul class="bubbles">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
    </ul>

    <div class="home-container">
        <div class="home-header">
            <h1>Welcome to Chatgpt Clone Assistant</h1>
            <p>Your intelligent AI companion for conversations, information, and creative assistance</p>
        </div>
        
        <div class="button-container">
            <Link to = "/login">
            <button class="action-btn" id="login-btn">
                <i class="fas fa-sign-in-alt"></i> Login
            </button>
            </Link>
            <Link to = "/register">
            <button class="action-btn" id="register-btn">
                <i class="fas fa-user-plus"></i> Register
            </button>
            </Link>
            <Link to = "/profile">
            <button class="action-btn" id="profile-btn">
                <i class="fas fa-user-circle"></i> Profile
            </button>
            </Link>
        </div>
    </div>
        </>
    )
}
export default Homepage