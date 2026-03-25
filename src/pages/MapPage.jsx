import React from "react";
import { Container, Row, Col } from 'reactstrap';
import Subtitle from "../shared/Subtitle";
import CampsiteCard from '../components/CampsiteCard/CampsiteCard';
import tourImg1 from '../assets/images/tour-img01.jpg'
import tourImg2 from '../assets/images/tour-img02.jpg'
import tourImg3 from '../assets/images/tour-img03.jpg'
import '../styles/home.css'

const algeriaCampsites = [
    { id: 101, title: 'Tikjda National Park', location: 'Bouira, Algeria', type: 'Mountain', price: 15, rating: 4.8, reviews: 120, photo: tourImg1 },
    { id: 102, title: 'Tassili N’Ajjer', location: 'Djanet, Algeria', type: 'Desert', price: 40, rating: 5.0, reviews: 340, photo: tourImg2 },
    { id: 103, title: 'Chrea National Park', location: 'Blida, Algeria', type: 'Forest', price: 12, rating: 4.6, reviews: 85, photo: tourImg3 },
]

const MapPage = () => {
    return (
        <section className="algeria__section" style={{ paddingTop: '120px' }}>
            <Container>
                <Row>
                    <Col lg='12' className="text-center mb-5">
                        <Subtitle subtitle={'Discover Algeria'} />
                        <h2>Top Campsites in <span className="highlight">Algeria</span></h2>
                        <p className="section__desc">Explore breathtaking landscapes from the Mediterranean to the Sahara.</p>
                    </Col>
                </Row>
                <Row>
                    <Col lg='6' md='12'>
                        <div className="algeria__list">
                            {algeriaCampsites.map(site => (
                                <div className="algeria__list__item mb-4" key={site.id}>
                                    <div className="d-flex w-100">
                                        <CampsiteCard {...site} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Col>
                    <Col lg='6' md='12'>
                        <div className="algeria__map">
                            <iframe
                                title="Algeria Camping Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13149492.203649512!2d-4.484271899999996!3d28.033886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128db7a19ebddc53%3A0xc0ae43f80c657a79!2sAlgeria!5e0!3m2!1sen!2sdz!4v1700000000000!5m2!1sen!2sdz"
                                width="100%"
                                height="100%"
                                style={{ border: 0, borderRadius: '16px', minHeight: '500px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade">
                            </iframe>
                            <div className="map__overlay__btn mt-3 text-center">
                                <a href="https://maps.google.com/?q=camping+in+algeria" target="_blank" rel="noreferrer" className="btn primary__btn">Open in Google Maps</a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default MapPage;
