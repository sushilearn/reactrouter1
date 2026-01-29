import {Link, NavLink} from "react-router-dom";
import "./Navigation.css";
export function Navigation(){
    return (
        <nav>
            <div>
                <Link to="/">
                    React routing sample
                </Link>
            </div>
            <ul>
                <li>                        
                    <NavLink to="/" end>
                        Home
                    </NavLink>
                </li>
                <li>                        
                    <NavLink to="/about" end>
                        About
                    </NavLink>
                </li><li>                        
                    <NavLink to="/users" end>
                        Users
                    </NavLink>
                </li>
                <li>                        
                    <NavLink to="/contact" end>
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}