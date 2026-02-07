import { Link } from "react-router-dom";
import PropTypes from 'prop-types';

const ServiceCard = ({ service }) => {
    const { serviceId, serviceName, image, price, rating, category, description } = service;

    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100" data-aos="fade-up">
            <figure className="h-48 overflow-hidden">
                <img src={image} alt={serviceName} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
            </figure>
            <div className="card-body">
                <div className="flex justify-between items-start">
                    <div className="badge badge-secondary badge-outline">{category}</div>
                    <div className="flex items-center gap-1 text-yellow-500 font-bold">
                        <span>★</span> {rating}
                    </div>
                </div>

                <h2 className="card-title text-xl text-primary">{serviceName}</h2>
                <p className="text-gray-500 text-sm">{description}...</p>

                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-gray-800">${price}</span>
                    <Link to={`/service/${serviceId}`} className="btn btn-primary btn-sm text-white">View Details</Link>
                </div>
            </div>
        </div>
    );
};

ServiceCard.propTypes = {
    service: PropTypes.object.isRequired,
}

export default ServiceCard;
