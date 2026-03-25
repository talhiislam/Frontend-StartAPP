import React from "react";
import '../../styles/footer.css'
import { Container, Row, Col } from 'reactstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <Container>
                <Row>
                    {/* Brand */}
                    <Col lg='3' md='6' sm='6' className="mb-4">
                        <div className="footer__brand">
                            <h5 className="footer__logo">🏕️ CampFinder</h5>
                            <p>Your home for discovering the perfect campsite anywhere in the UK. Adventure awaits.</p>
                            <div className="footer__social">
                                <a href="#!"><i className="ri-facebook-fill"></i></a>
                                <a href="#!"><i className="ri-instagram-line"></i></a>
                                <a href="#!"><i className="ri-twitter-x-line"></i></a>
                                <a href="#!"><i className="ri-youtube-line"></i></a>
                            </div>
                        </div>
                    </Col>

                    {/* Explore */}
                    <Col lg='2' md='3' sm='6' className="mb-4">
                        <h6 className="footer__heading">Explore</h6>
                        <ul className="footer__links">
                            <li><Link to='/tours'>All Campsites</Link></li>
                            <li><Link to='/tours'>Glamping</Link></li>
                            <li><Link to='/tours'>Tent Camping</Link></li>
                            <li><Link to='/tours'>Caravan Sites</Link></li>
                            <li><Link to='/tours'>Cabins &amp; Pods</Link></li>
                        </ul>
                    </Col>

                    {/* Destinations */}
                    <Col lg='2' md='3' sm='6' className="mb-4">
                        <h6 className="footer__heading">Destinations</h6>
                        <ul className="footer__links">
                            <li><a href="#!">Lake District</a></li>
                            <li><a href="#!">Cornwall</a></li>
                            <li><a href="#!">Scottish Highlands</a></li>
                            <li><a href="#!">Cotswolds</a></li>
                            <li><a href="#!">Snowdonia</a></li>
                        </ul>
                    </Col>

                    {/* Support */}
                    <Col lg='2' md='3' sm='6' className="mb-4">
                        <h6 className="footer__heading">Support</h6>
                        <ul className="footer__links">
                            <li><a href="#!">Help Centre</a></li>
                            <li><a href="#!">Contact Us</a></li>
                            <li><a href="#!">Cancellation Policy</a></li>
                            <li><a href="#!">Privacy Policy</a></li>
                            <li><a href="#!">Terms of Service</a></li>
                        </ul>
                    </Col>

                    {/* Newsletter */}
                    <Col lg='3' md='3' sm='6' className="mb-4">
                        <h6 className="footer__heading">Stay Updated</h6>
                        <p className="footer__newsletter__desc">Get the latest campsite offers and outdoor tips straight to your inbox.</p>
                        <div className="footer__newsletter">
                            <input type="email" placeholder="Your email address" />
                            <button className="footer__newsletter__btn">Subscribe</button>
                        </div>
                    </Col>
                </Row>

                <Row>
                    <Col lg='12'>
                        <div className="footer__bottom">
                            <p>© {new Date().getFullYear()} CampFinder. All rights reserved.</p>
                            <div className="footer__bottom__links">
                                <a href="#!">Privacy</a>
                                <a href="#!">Terms</a>
                                <a href="#!">Cookies</a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;