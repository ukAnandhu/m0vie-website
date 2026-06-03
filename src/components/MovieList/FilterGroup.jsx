import React from "react";
import Star from "../../assets/glowing-star.png";


const FilterGroup = ({ minRating, onRatingClick, ratings }) => {
  return (
    <ul className="align_center movie_filter">
      {ratings.map((rate) => (
        <li
          className={
            minRating === rate
              ? "movie_filter_item active align_center"
              : "movie_filter_item align_center"
          }
          key={rate}
          onClick={() => onRatingClick(rate)}
        >
          {rate}
          <img src={Star} alt='star emoji' className='navbar_emoji' />
        </li>
      ))}
    </ul>
  );
};

export default FilterGroup;
