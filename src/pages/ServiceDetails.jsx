import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const ServiceDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/services.json')
            .then(res => res.json())
            .then(data => {
                const foundService = data.find(s => s.serviceId === parseInt(id));
                setService(foundService);
                setLoading(false);
            });
    }, [id]);

    const handleBookService = (e) => {
    e.preventDefault();
    const form = e.target;
    
    toast.success("Service Booked Successfully!");
    
    form.name.value = '';
    form.email.value = '';
};

    if (loading) return <div className="flex justify-center items-center h-screen"><span className="loading loading-spinner loading-lg"></span></div>;

    if (!service) return <div className="text-center mt-20 text-2xl">Service not found</div>;

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="card lg:card-side bg-base-100 shadow-xl overflow-hidden border border-gray-100 flex">
                <figure className="lg:w-1/2 h-[400px] rounded-xl ">
                    <img
                        src={service.image}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = ''
                        }}
                    />
                    
                </figure>
                <div className="card-body lg:w-1/2 p-8">
                    <h2 className="card-title text-2xl md:text-4xl font-bold mb-4">{service.serviceName}</h2>
                    <p className="text-gray-600 md:mb-6 text-lg">{service.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 md:mb-6">
                        <div className=" p-2">
                            <div className=" ">Provider</div>
                            <div className="text-black font-semibold" title={service.providerName}>{service.providerName}</div>
                            <div className="   " title={service.providerEmail}>{service.providerEmail}</div>
                        </div>
                        <div className=" p-2">
                            <div className="stat-title text-sm">Price</div>
                            <div className="stat-value text-lg text-primary">${service.price}</div>
                        </div>
                        <div className="  p-2">
                            <div className="stat-title text-sm">Rating</div>
                            <div className="stat-value text-lg text-yellow-500">★ {service.rating}</div>
                        </div>
                        <div className="  p-2">
                            <div className="stat-title text-sm">Availability</div>
                            <div className="stat-value text-lg">{service.slotsAvailable} slots</div>
                        </div>
                    </div>

                    <div className="divider"></div>

                    <h3 className="text-2xl font-bold md:mb-4">Book This Service</h3>
                    <form onSubmit={handleBookService} className="flex flex-col gap-4">
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text font-semibold my-1.5">Name</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                defaultValue={user?.displayName}
                                placeholder="Your Name"
                                className="input input-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-colors"
                                required
                            />
                        </div>
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="my-1.5 label-text font-semibold">Email</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                defaultValue={user?.email}
                                placeholder="Your Email"
                                className="input input-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-colors"
                                required
                            />
                        </div>
                        <div className="form-control mt-6 flex justify-center ice">
                            <button className="btn bg-black text-white text-lg w-full md:w-2/3">Book Now</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetails;
