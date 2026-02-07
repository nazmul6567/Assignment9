import { Link } from "react-router-dom";

const ErrorPage = () => {
    return (
        <div className="flex flex-col justify-center items-center h-screen bg-base-200">
            <h1 className="text-9xl font-bold text-primary">404</h1>
            <p className="text-2xl mt-4 font-semibold">Page Not Found</p>
            <Link to="/" className="btn btn-primary mt-8 text-white">Go Home</Link>
        </div>
    );
};

export default ErrorPage;
