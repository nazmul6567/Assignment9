import { useContext, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import {auth} from '../firebase/firebase.config'

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then(result => {
        console.log(result.user);
        toast.success('Login Successful');
        navigate(from, { replace: true });
      })
      .catch(error => {
        console.error(error);
        toast.error(error.message);
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle(auth)
      .then(result => {
        console.log(result.user);
        toast.success('Google Login Successful');
        navigate(from, { replace: true });
      })
      .catch(error => {
        console.error(error);
        toast.error(error.message);
      });
  };

  const handleForgetPassword = () => {
    const email = emailRef.current.value;
    navigate('/forgot-password', { state: { email } });
  };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse md:gap-20">
        <div className="text-center lg:text-left">
          <h1 className="md:text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Access your account to book services, view details, and manage your
            profile.
          </p>
        </div>
        <div className='w-3/5 md:my-7 py-20'>
          <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100 ">
            <form onSubmit={handleLogin} className="card-body">
              <div className="form-control">
                <label className="label  mb-1.5">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  name="email"
                  ref={emailRef}
                  placeholder="Your email"
                  className="input input-bordered"
                  required
                />
              </div>
              <div className="form-control relative">
                <label className="label  mb-1.5">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Your password"
                  className="input input-bordered w-full"
                  required
                />
                <span
                  className="absolute top-10 right-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
                <label className="label  mt-2">
                  <a
                    onClick={handleForgetPassword}
                    className=" font-semibold link link-hover cursor-pointer"
                  >
                    Forgot password?
                  </a>
                </label>
              </div>
              <div className="form-control mt-4">
                <button className="btn btn-primary p-3 bg-blue-700 text-white md:w-full">
                  Login
                </button>
              </div>
            </form>
            <div className="px-8 pb-8">
              <div className="divider">OR</div>
              <button
                onClick={handleGoogleLogin}
                className="btn btn-primary p-3 bg-blue-700 hover:bg-black text-white md:w-full"
              >
                <FaGoogle /> Login with Google
              </button>
              <p className="text-center mt-4 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary font-bold">
                  Register
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
