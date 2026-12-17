import { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router';
import { useAuth } from "../auth/AuthContext";
import { baseUrl } from "../api/http";
import "../styles/navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const { user, logout } = useAuth();
    const navRef = useRef<HTMLElement>(null);

    const pictureUrl = user?.profilePictureUrl
        ? `${baseUrl}${user.profilePictureUrl}`
        : null;

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                navRef.current &&
                e.target instanceof Node &&
                !navRef.current.contains(e.target)
            ) {
                setMenuOpen(false);
                setProfileOpen(false);
            }
        }

        document.addEventListener('click', handleClickOutside);

        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <header ref={navRef} className='header'>
            <nav className="navbar navbar--active">
                <button
                    className="dropdown-btn"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    Menu
                </button>

                <ul className={`navbar-list ${menuOpen ? 'show' : ''}`}>
                    <li><NavLink className='btn' to="/beastiary">Beastiary</NavLink></li>
                    <li><NavLink className='btn' to="/locations">Locations</NavLink></li>
                    <li><NavLink className='btn' to="/armoury" end>Armoury</NavLink></li>
                    <li><NavLink className='btn' to="/quests">Quests</NavLink></li>
                    <li><NavLink className='btn' to="/archive">Archive</NavLink></li>
                    <li><NavLink className='btn' to="/yard">The Yard</NavLink></li>
                    <li><NavLink className='btn' to="/about">About us</NavLink></li>
                    <li><NavLink className='btn' to="/members">Members</NavLink></li>
                    {user && (
                        <li><NavLink className='btn' to="/armoury/loans" end>My loans</NavLink></li>
                    )}
                    {user?.role === "quartermaster" && (
                        <li><NavLink className='btn' to="/armoury/loans/all" end>All loans</NavLink></li>
                    )}
                </ul>
            </nav>

            <nav className="profile">
                <button
                    className="dropdown-btn profile-button"
                    onClick={() => setProfileOpen(!profileOpen)}
                >
                    {pictureUrl ? (
                        <img
                            src={pictureUrl}
                            alt="Profile"
                            className="navbar-profile-picture"
                        />
                    ) : user ? (
                        <span className="navbar-profile-placeholder">
                            {user.username.charAt(0).toUpperCase()}
                        </span>
                    ) : null}

                    {user ? user.username : "Profile"}
                </button>

                <ul className={`profile-list ${profileOpen ? 'show' : ''}`}>
                    {user ? (
                        <>
                            <li>
                                <NavLink
                                    className="btn"
                                    to="/changeprofile"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    Change Profile
                                </NavLink>
                            </li>

                            <li>
                                <button
                                    className="btn"
                                    onClick={() => {
                                        logout();
                                        setProfileOpen(false);
                                    }}
                                >
                                    Log out
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link
                                    className="btn"
                                    to="/login"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    Log in
                                </Link>
                            </li>

                            <li>
                                <Link
                                    className="btn"
                                    to="/register"
                                    onClick={() => setProfileOpen(false)}
                                >
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;
