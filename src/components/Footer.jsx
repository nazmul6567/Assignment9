import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer grid grid-cols-1 md:grid-cols-4 p-5 md:p-10 bg-neutral text-neutral-content">
            <aside>
                <p>
                    <span className="font-bold text-xl">WarmPaws Industries Ltd.</span>
                    <br />
                    Keeping pets cozy since 2024
                </p>
            </aside>
            <nav>
                <h6 className="footer-title">Services</h6>
                <a className="link link-hover">Winter Grooming</a>
                <a className="link link-hover">Paw Care</a>
                <a className="link link-hover">Health Checkups</a>
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Contact</a>
                <a className="link link-hover">Blog</a>
            </nav>
            <nav>
                <h6 className="footer-title">Social</h6>
                <div className="flex gap-4">
                    <a className="link link-hover"><FaFacebook size={20} /></a>
                    <a className="link link-hover"><FaTwitter size={20} /></a>
                    <a className="link link-hover"><FaGithub size={20} /></a>
                </div>
                <a className="link link-hover text-sm mt-2">Privacy policy</a>
                <a className="link link-hover text-sm">Terms of service</a>
            </nav>
        </footer>
    );
};

export default Footer;