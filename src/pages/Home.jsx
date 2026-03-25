import React from "react";
import '../styles/home.css'
import { Container, Row, Col } from 'reactstrap';
import heroImg from '../assets/images/hero-img01.jpg'
import heroImg2 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldImg from '../assets/images/world.png'
import Subtitle from "../shared/Subtitle";
import SearchBar from '../shared/SearchBar';
import CampsiteCard from '../components/CampsiteCard/CampsiteCard';

import tourImg1 from '../assets/images/tour-img01.jpg'
import tourImg2 from '../assets/images/tour-img02.jpg'
import tourImg3 from '../assets/images/tour-img03.jpg'
import tourImg4 from '../assets/images/tour-img04.jpg'
import tourImg5 from '../assets/images/tour-img05.jpg'
import tourImg6 from '../assets/images/tour-img06.jpg'

import avatar1 from '../assets/images/ava-1.jpg'
import avatar2 from '../assets/images/ava-2.jpg'
import avatar3 from '../assets/images/ava-3.jpg'

import gallery1 from '../assets/images/gallery-01.jpg'
import gallery2 from '../assets/images/gallery-02.jpg'
import gallery3 from '../assets/images/gallery-03.jpg'
import gallery4 from '../assets/images/gallery-04.jpg'

// DATA ARRAYS
const featuredCampsites = [
    { id: 1, photo: tourImg1, title: 'Forest Edge Campsite', location: 'Lake District, UK', price: 18, rating: 4.9, reviews: 312, type: 'Tent' },
    { id: 2, photo: tourImg2, title: 'Sunset Valley Glamping', location: 'Cotswolds, UK', price: 55, rating: 4.8, reviews: 207, type: 'Glamping' },
    { id: 3, photo: tourImg3, title: 'Riverside Camping Park', location: 'Devon, UK', price: 22, rating: 4.7, reviews: 184, type: 'Camping' },
    { id: 4, photo: tourImg4, title: 'Mountain Peak Retreat', location: 'Snowdonia, Wales', price: 30, rating: 4.9, reviews: 256, type: 'Cabin' },
    { id: 5, photo: tourImg5, title: 'Seaside Pitches', location: 'Cornwall, UK', price: 28, rating: 4.6, reviews: 145, type: 'Caravan' },
    { id: 6, photo: tourImg6, title: 'Woodland Hideaway', location: 'New Forest, UK', price: 40, rating: 4.8, reviews: 198, type: 'Glamping' },
]

const campingTours = [
    { id: 11, photo: tourImg4, title: 'Alpine Peak Expedition', location: 'Swiss Alps', price: 450, rating: 4.9, reviews: 120, type: '5 Days Tour' },
    { id: 12, photo: tourImg5, title: 'Sahara Desert Safari', location: 'Sahara Desert', price: 290, rating: 4.8, reviews: 85, type: '3 Days Tour' },
    { id: 13, photo: tourImg6, title: 'Northern Lights Trek', location: 'Iceland', price: 600, rating: 5.0, reviews: 210, type: '7 Days Tour' },
]

const campingTypes = [
    { photo: tourImg1, label: 'Tent Camping' },
    { photo: tourImg2, label: 'Glamping' },
    { photo: tourImg4, label: 'Cabin & RV' },
    { photo: tourImg5, label: 'Beachside' },
    { photo: gallery1, label: 'Waterside' },
    { photo: gallery2, label: 'Eco Camping' },
    { photo: gallery3, label: 'Adventure' },
    { photo: gallery4, label: 'Stargazing' },
]

const destinations = [
    { photo: gallery1, name: 'Lake District', count: '45 sites' },
    { photo: gallery2, name: 'Cornwall', count: '38 sites' },
    { photo: gallery3, name: 'Scottish Highlands', count: '52 sites' },
    { photo: gallery4, name: 'Cotswolds', count: '29 sites' },
]

const testimonials = [
    { avatar: avatar1, name: 'Sarah M.', location: 'London', text: 'Amazing experience! Found the perfect campsite for our family in minutes. The site details were spot on and check-in was seamless.', rating: 5 },
    { avatar: avatar2, name: 'James R.', location: 'Manchester', text: 'We\'ve been using this for 3 summers now. The variety of campsites is incredible — from basic tent pitches to luxury glamping pods!', rating: 5 },
    { avatar: avatar3, name: 'Emma L.', location: 'Edinburgh', text: 'Booked a last-minute trip to the Highlands and found a beautiful riverside pitch. Couldn\'t be happier with how easy it was.', rating: 5 },
]

const Home = () => {
    return (
        <>
            {/* ===== RESTORED HERO SECTION ===== */}
            <section>
                <Container>
                    <Row>
                        <Col lg='6'>
                            <div className="hero__content">
                                <div className="hero__subtitle d-flex align-items-center">
                                    <Subtitle subtitle={'Know Before You Go'} />
                                    <img src={worldImg} alt="" />
                                </div>
                                <h1>Camping opens the door to creating <span className="highlight">memories</span></h1>
                                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ullam ipsum nobis asperiores soluta voluptas quas voluptatem. Molestiae tempora dignissimos, animi praesentium molestias perferendis porro expedita delectus. Soluta natus porro.</p>
                            </div>
                        </Col>
                        <Col lg='2'>
                            <div className="hero__img-box">
                                <img src={heroImg} alt="" />
                            </div>
                        </Col>
                        <Col lg='2'>
                            <div className="hero__img-box mt-4">
                                <video
                                    src={heroVideo}
                                    alt="camping"
                                    muted
                                    loop
                                    onMouseOver={(e) => e.target.play()}
                                    onMouseOut={(e) => e.target.pause()}
                                />
                            </div>
                        </Col>
                        <Col lg='2'>
                            <div className="hero__img-box mt-5">
                                <img src={heroImg2} alt="" />
                            </div>
                        </Col>

                        <SearchBar />
                    </Row>
                </Container>
            </section>

            {/* ===== STATS SECTION ===== */}
            <section className="stats__section mt-5">
                <Container>
                    <Row>
                        <Col lg='3' md='6' sm='6' className="mb-4">
                            <div className="stat__card">
                                <i className="ri-map-pin-2-fill"></i>
                                <h3>500+</h3>
                                <p>Campsites Listed</p>
                            </div>
                        </Col>
                        <Col lg='3' md='6' sm='6' className="mb-4">
                            <div className="stat__card">
                                <i className="ri-user-smile-line"></i>
                                <h3>10k+</h3>
                                <p>Happy Campers</p>
                            </div>
                        </Col>
                        <Col lg='3' md='6' sm='6' className="mb-4">
                            <div className="stat__card">
                                <i className="ri-star-fill"></i>
                                <h3>4.8</h3>
                                <p>Average Rating</p>
                            </div>
                        </Col>
                        <Col lg='3' md='6' sm='6' className="mb-4">
                            <div className="stat__card">
                                <i className="ri-award-line"></i>
                                <h3>50+</h3>
                                <p>Destinations</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* ===== FEATURED CAMPSITES ===== */}
            <section className="featured__section pt-0">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center mb-5">
                            <Subtitle subtitle={'Top Picks'} />
                            <h2>Featured <span className="highlight">Campsites</span></h2>
                            <p className="section__desc">Hand-picked campsites loved by our community</p>
                        </Col>
                        {featuredCampsites.map(site => (
                            <Col lg='4' md='6' sm='6' className="mb-4" key={site.id}>
                                <CampsiteCard {...site} />
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ===== CAMPSITE TOURS ===== */}
            <section className="tours__section">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center mb-5">
                            <Subtitle subtitle={'Packaged Trips'} />
                            <h2>Camping <span className="highlight">Tours</span> &amp; Expeditions</h2>
                            <p className="section__desc">Join an organized camping tour to explore the wild with expert guides.</p>
                        </Col>
                        {campingTours.map(tour => (
                            <Col lg='4' md='6' sm='6' className="mb-4" key={tour.id}>
                                <CampsiteCard {...tour} />
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ===== CAMPING TYPES ===== */}
            <section className="types__section">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center mb-5">
                            <Subtitle subtitle={'Browse by type'} />
                            <h2>What kind of <span className="highlight">camping</span> are you looking for?</h2>
                        </Col>
                        {campingTypes.map((type, index) => (
                            <Col lg='3' md='4' sm='6' xs='6' className="mb-4" key={index}>
                                <div className="type__card__img">
                                    <img src={type.photo} alt={type.label} />
                                    <div className="type__card__overlay">
                                        <span>{type.label}</span>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ===== EXPLORE BY LOCATION ===== */}
            <section className="destinations__section">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center mb-5">
                            <Subtitle subtitle={'Explore Global'} />
                            <h2>Popular <span className="highlight">Destinations</span></h2>
                            <p className="section__desc">Explore top camping regions across the world</p>
                        </Col>
                        {destinations.map((dest, index) => (
                            <Col lg='3' md='6' sm='6' className="mb-4" key={index}>
                                <div className="destination__card">
                                    <img src={dest.photo} alt={dest.name} />
                                    <div className="destination__overlay">
                                        <h5>{dest.name}</h5>
                                        <span>{dest.count}</span>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section className="testimonials__section">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center mb-5">
                            <Subtitle subtitle={'Happy Campers'} />
                            <h2>What our <span className="highlight">community</span> says</h2>
                        </Col>
                        {testimonials.map((t, index) => (
                            <Col lg='4' md='6' className="mb-4" key={index}>
                                <div className="testimonial__card">
                                    <div className="stars">
                                        {[...Array(t.rating)].map((_, i) => (
                                            <i key={i} className="ri-star-fill"></i>
                                        ))}
                                    </div>
                                    <p>"{t.text}"</p>
                                    <div className="testimonial__author">
                                        <img src={t.avatar} alt={t.name} />
                                        <div>
                                            <h6>{t.name}</h6>
                                            <small><i className="ri-map-pin-line"></i> {t.location}</small>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ===== CTA SECTION ===== */}
            <section className="cta__section">
                <Container>
                    <Row>
                        <Col lg='12' className="text-center">
                            <h2>Own a Campsite?</h2>
                            <p>Join over 500 campsite owners already listed with us and reach thousands of campers every month.</p>
                            <button className="cta__btn">List Your Site <i className="ri-arrow-right-line"></i></button>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    );
};

export default Home;