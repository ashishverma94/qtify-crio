import "./Header.css";
import Logo from "./Logo";
import Button from "./Button";

function Header() {
    return (
        <div className="header">
            <Logo />
           <input placeholder="Search an album of your choice" />
            <Button text="Give Feedback" />
        </div>
    );
}

export default Header;