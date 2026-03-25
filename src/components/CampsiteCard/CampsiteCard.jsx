import React from 'react'
import './CampsiteCard.css'
import { Link } from 'react-router-dom'

const CampsiteCard = ({ id, photo, title, location, price, rating, reviews, type }) => {
    return (
        <div className="campsite__card">
            <div className="campsite__img">
                <img src={photo} alt={title} />
                <span className="campsite__type">{type || 'Camping'}</span>
                <span className="campsite__rating">
                    <i className="ri-star-fill"></i> {rating || '4.8'}
                    <small>({reviews || 120})</small>
                </span>
            </div>
            <div className="campsite__info">
                <div className="campsite__location">
                    <i className="ri-map-pin-line"></i>
                    <span>{location}</span>
                </div>
                <h5 className="campsite__title">
                    <Link to={`/tours/${id}`}>{title}</Link>
                </h5>
                <div className="campsite__footer">
                    <div className="campsite__price">
                        <span>From</span>
                        <strong> £{price}</strong>
                        <small>/night</small>
                    </div>
                    <Link to={`/tours/${id}`} className="campsite__btn">
                        View Site <i className="ri-arrow-right-line"></i>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default CampsiteCard
