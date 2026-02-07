import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
    const { user, signOutUser } = useContext(AuthContext);

    const handleSignOut = () => {
        signOutUser()
            .then(() => {
                toast.success("Logged out successfully");
            })
            .catch(error => {
                console.error(error);
                toast.error("Logout failed");
            });
    };

    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        {user && <li><NavLink to="/my-profile">My Profile</NavLink></li>}
    </>;

    return (
        <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 flex flex-col md:flex-row justify-center items-center">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                        {links}
                    </ul>
                </div>
                <Link to="/" className="text-xl md:text-2xl font-bold flex gap-2 items-center">
                    <img className="h-8 w-8 md:h-10 md:w-10 rounded-full" src="/photo-1675519410061-2791206dae05.jpg" alt="logo" /> 
                    WarmPaws
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="gap-3  menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-2">
                {user ? (
                    <div className="dropdown dropdown-end">
                        <div 
                            tabIndex={0} 
                            role="button" 
                            className="btn btn-ghost btn-circle avatar" 
                            title={user.displayName}
                        >
                            <div className="w-10 rounded-full">
                                <img alt="User Avatar" src={user.photoURL || "https://i.ibb.co/deafult-avatar.png"} />
                            </div>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                            <li className="ml-2.5">{user.displayName}</li>
                            <li><Link to="/my-profile" className="font-semibold text-sm">Profile</Link></li>
                            <li><button onClick={handleSignOut} className="ml-2.5 font-semibold">Logout</button></li>
                        </ul>
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <Link to="/login" className="btn btn-primary text-white">Login</Link>
                        <Link to="/register" className="btn btn-primary text-white">Register</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;