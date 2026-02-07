import { useEffect, useState } from "react";
import HeroSlider from "../components/HeroSlider";
import ServiceCard from "../components/ServiceCard";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });

        fetch('/services.json')
            .then(res => res.json())
            .then(data => setServices(data));
    }, []);

    return (
        <div className="container mx-auto px-4 pb-12">
            <HeroSlider />

            <div className="mt-16 mb-8 text-center">
                <h2 className="text-4xl font-bold mb-2" data-aos="fade-down">Popular Winter Care Services</h2>
                <p className="text-black max-w-2xl mx-auto" data-aos="fade-up">
                    Everything your pet needs to stay happy and healthy during the cold months.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map(service => (
                    <ServiceCard key={service.serviceId} service={service} />
                ))}
            </div>

            <div className="mt-20 bg-blue-50 p-8 rounded-lg" data-aos="zoom-in">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold">Winter Care Tips for Pets</h2>
                    <p className="text-gray-600 mt-2">Expert advice to keep your furry friends safe.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white shadow-lg p-6 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Paw Protect</h3>
                        <p className="text-gray-600">Salt and ice can damage paws. Wipe them after walks and use balm.</p>
                    </div>
                    <div className="bg-white shadow-lg p-6 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Layer Up</h3>
                        <p className="text-gray-600">Short-haired breeds need coats. Keep them warm during walks.</p>
                    </div>
                    <div className="bg-white shadow-lg p-6 rounded-lg">
                        <h3 className="font-bold text-xl mb-2">Hydration</h3>
                        <p className="text-gray-600">Pets can get dehydrated in winter too. Ensure fresh water is always available.</p>
                    </div>
                </div>
            </div>

            <div className="mt-20">
                <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">Meet Our Expert Vets</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center p-6 bg-green-400 rounded-lg  shadow-xl text-center" data-aos="flip-left">
                        <img src="https://img.freepik.com/free-photo/portrait-black-woman-veterinarian-pet-care-animal-clinic_1157-51977.jpg?w=360" alt="Vet" className="w-32 h-32 rounded-full object-cover mb-4" />
                        <h3 className="text-xl font-bold">Dr. Sarah Smith</h3>
                        <p className="text-black font-medium">Senior Veterinarian</p>
                        <p className="text-sm text-black mt-2">Specialist in canine hypothermia and winter nutrition.</p>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-green-400 rounded-lg  shadow-xl text-center" data-aos="flip-up">
                        <img src="https://img.freepik.com/free-photo/doctor-working-with-patient_23-2147665798.jpg?w=360" alt="Vet" className="w-32 h-32 rounded-full object-cover mb-4" />
                        <h3 className="text-xl font-bold">Dr. James Doe</h3>
                        <p className="text-black font-medium">Pet Surgeon</p>
                        <p className="text-sm text-black mt-2">Expert in treating frostbite and winter injuries.</p>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-green-400 rounded-lg  shadow-xl text-center" data-aos="flip-right">
                        <img src="https://img.freepik.com/free-photo/young-veterinarian-doctor-with-stethoscope-holding-puppy_1303-26462.jpg?w=360" alt="Vet" className="w-32 h-32 rounded-full object-cover mb-4" />
                        <h3 className="text-xl font-bold">Dr. Emily White</h3>
                        <p className="text-black font-medium">Dermatologist</p>
                        <p className="text-sm text-black mt-2">Focuses on dry skin and coat health during winter.</p>
                    </div>
                </div>
            </div>

            <div className="my-20 bg-base-200 shadow-xl rounded-lg flex flex-col lg:flex-row justify-center items-center md:p-4" >
                <img src="https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1000" alt="Album" className="rounded-lg h-30 md:h-70  md:w-96" />
                <div className="p-8 lg:w-1/2">
                    <h2 className="text-xl md:text-3xl font-bold mb-4">Winter Pet Photography Contest!</h2>
                    <p className="md:text-lg mb-6">Does your pet love the snow? Submit their cutest winter photo and win a premium winter care package worth $100!</p>
                    <button className="btn btn-primary p-3 bg-blue-700 text-white md:w-full">Join the Contest</button>
                </div>
            </div>

        </div>
    );
};

export default Home;