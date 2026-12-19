import React from "react";
import logo from  "../../assets/images/blue-city-logo.png";
import { Link } from "react-router";
import Customimage from "../Images/CustomImage";
import CustomButton from "../Buttons/CustomButtons";
import { useNavigate } from "react-router";

export default function Navbar({
    style,
    className,
    ...props
}) {

    const navigate = useNavigate();

    return (
        <header className={className} style={style} {...props}>
            <nav>
                <Link className="logo-holder">
                <Customimage source={logo} />
                </Link>

                <aside className="nav-links">
                    <Link>
                    Accounts
                    </Link>
                    <Link>
                    Payments
                    </Link>
                    <Link>
                    Cards
                    </Link>
                    <Link>
                    Business
                    </Link>
                </aside>

                <aside className="user-links">
                    <Link to="/login/">Login</Link>
                    <CustomButton onClick={() => navigate("/create-account/")}>
                        Open and account
                    </CustomButton>
                </aside>

            </nav>
        </header>
    )
}