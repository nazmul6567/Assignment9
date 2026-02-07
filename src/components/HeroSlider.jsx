import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const HeroSlider = () => {
    const slides = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=1200",
            title: "Keep Your Furry Friend Warm",
            description: "Discover the best winter wear for your pets. Stylish, comfortable, and warm."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1200",
            title: "Winter Grooming Essentials",
            description: "Protect those paws from the harsh cold with our premium grooming services."
        }
    ];

    return (
        <div className="w-full h-[500px] lg:h-[600px] mt-4">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                effect={'fade'}
                autoplay={{
                    delay: 4500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation, EffectFade]}
                className="mySwiper h-full rounded-box"
            >
                {slides.map(slide => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="hero h-full"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="hero-overlay bg-opacity-60 bg-black"></div>
                            <div className="hero-content text-center text-neutral-content">
                                <div className="max-w-md" data-aos="fade-up">
                                    <h1 className="mb-5 text-5xl font-bold text-white leading-tight">{slide.title}</h1>
                                    <p className="mb-5 text-gray-200 text-lg">{slide.description}</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroSlider;
