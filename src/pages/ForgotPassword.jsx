import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const ForgotPassword = () => {
    const { resetPassword } = useContext(AuthContext);
    const location = useLocation();
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (location.state && location.state.email) {
            setEmail(location.state.email);
        }
    }, [location.state]);

    const handleResetPassword = (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please provide an email address");
            return;
        }

        resetPassword(email)
            .then(() => {
                toast.success("Password reset email sent!");
                window.location.href = "https://mail.google.com";
            })
            .catch(error => {
                toast.error(error.message);
            });
    };

    return (
        <div className="hero min-h-screen bg-green-200">
            <div className="hero-content flex-col">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Reset Password</h1>
                </div>
                <div className="card w-full max-w-sm shadow-2xl bg-white">
                    <form onSubmit={handleResetPassword} className="card-body">
                        <div className="form-control ">
                            <label className="label">
                                <span className="text-black font-semibold mb-2">Email</span>
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Your Email"
                                className="input input-bordered"
                                required
                            />
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary p-3 bg-blue-400 text-white">Reset Password</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;