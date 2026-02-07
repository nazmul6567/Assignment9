import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Toaster } from "react-hot-toast";

const Layout = () => {
    return (
        <div className="font-sans bg-base-100 min-h-screen flex flex-col">
            <Toaster position="top-center" reverseOrder={false} />
            <Navbar />
            <div className="flex-grow">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default Layout;
