'use client';
import css from './PsychologistCard.module.css';
import Image from 'next/image';
import {
  IconHeart,
  IconStar,
  IconBriefcase2,
  IconWorld,
  IconChevronDown,
  IconHeartFilled,
} from '@tabler/icons-react';

import type { Psychologist } from '@/app/types/psychologist';
import { useModalStore } from '@/app/store/modalStore';
import { useCallback, useState } from 'react';
import { useFavoriteStore } from '@/app/store/favoritesStore';
import { useAuthStore } from '@/app/store/authStore';
import { addFavorite, removeFavorite } from '@/app/lib/api/favorites';
import ToastNotification from '@/app/components/ToastNotification/ToastNotification';
export interface PsychologistCardProps {
  psychologist: Psychologist;
  onRemoveFavorite?: (id: string) => void;
}
export default function PsychologistCard({
  psychologist,
  onRemoveFavorite,
}: PsychologistCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isToastOpen, setIsToastOpen] = useState(false);
  const openBooking = useModalStore(state => state.openBooking);
  const favorites = useFavoriteStore(state => state.favorites);
  const setFavorites = useFavoriteStore(state => state.setFavorites);
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const isFavorite = favorites.includes(psychologist._id);
  const handleBookingClick = () => {
    openBooking({
      _id: psychologist._id,
      name: psychologist.name,
      avatar_url: psychologist.avatar_url,
    });
  };
  const handleToggleExpanded = () => setIsExpanded(prev => !prev);
  const handleToastClose = useCallback(() => setIsToastOpen(false), []);
  const handleFavoriteClick = async () => {
    if (!isLoggedIn) {
      setIsToastOpen(true);
      return;
    }
    try {
      let updatedFavorite;
      if (isFavorite) {
        updatedFavorite = await removeFavorite(psychologist._id);
        onRemoveFavorite?.(psychologist._id);
      } else {
        updatedFavorite = await addFavorite(psychologist._id);
      }
      setFavorites(updatedFavorite);
    } catch (error) {
      console.error(error);
    }
  };
  const stars = [1, 2, 3, 4, 5];

  return (
    <li className={`${css.cardItem} ${isExpanded ? css.expanded : ''}`}>
      {psychologist.initial_consultation && (
        <div className={css.freeSessionBadge}>
          <svg
            className={css.wrapperIcon}
            width={12}
            height={12}
            aria-hidden="true"
          >
            <use href="/sprite.svg#icon-gift" />
          </svg>
          <span className={css.badgeText}>Free first session</span>
        </div>
      )}
      <div className={css.cardOverview}>
        <div className={css.wrapperImage}>
          <Image
            src={psychologist.avatar_url}
            width={80}
            height={80}
            alt={psychologist.name}
            className={css.image}
          />
        </div>
        <div className={css.cardDetails}>
          <h3 className={css.name}>{psychologist.name}</h3>
          <ul className={css.cardInfoList}>
            <li className={css.cardInfoItem}>
              <IconStar stroke={2} size={12} color="#FBBF24" />
              <span className={css.cardInfoText}>{psychologist.rating}</span>
            </li>
            <li className={css.cardInfoItem}>
              <IconBriefcase2 stroke={2} size={12} />
              <span className={css.cardInfoText}>
                {psychologist.experience_years} yrs exp.
              </span>
            </li>
            <li className={css.cardInfoItem}>
              <IconWorld stroke={1} size={12} />
              <span className={css.cardInfoText}>
                {psychologist.languages
                  .map(language => language.slice(0, 2).toUpperCase())
                  .join('/')}
              </span>
            </li>
          </ul>
          <ul className={css.specializationsList}>
            {psychologist.specialization.map(specialization => (
              <li key={specialization} className={css.specializationsItem}>
                {specialization}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        className={css.favourites}
        onClick={handleFavoriteClick}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={isFavorite}
      >
        {isFavorite ? (
          <IconHeartFilled aria-hidden="true" color="#707973" />
        ) : (
          <IconHeart stroke={2} aria-hidden="true" color="#707973" />
        )}
      </button>
      <p className={css.description}>{psychologist.about}</p>
      <ul className={css.conditionList}>
        {psychologist.conditions.map(condition => (
          <li key={condition} className={css.conditionItem}>
            {condition}
          </li>
        ))}
      </ul>
      <div className={css.approaches}>
        <p className={css.approachesTitle}>Therapeutic Approaches</p>
        <ul className={css.approachesList}>
          {psychologist.approaches.map(approach => (
            <li key={approach} className={css.approachesItem}>
              {approach}
            </li>
          ))}
        </ul>
      </div>
      <div className={css.reviews}>
        <p className={css.reviewsTitle}>Client Reviews</p>
        <ul className={css.reviewsList}>
          {psychologist.reviews.map(review => {
            const roundedRating = Math.round(review.rating * 2) / 2;
            return (
              <li key={review.comment} className={css.reviewsItem}>
                <div className={css.reviewer}>
                  <div className={css.reviewerInfo}>
                    <span className={css.reviewerLogo}>
                      {review.reviewer
                        .split(' ')
                        .map(char => char[0])
                        .join('.') + '.'}
                    </span>
                    <div className={css.reviewerMark}>
                      <div className={css.reviewerName}>{review.reviewer}</div>
                      <div className={css.reviewerRating}>
                        {stars.map(star => {
                          if (star <= roundedRating) {
                            return (
                              <IconStar
                                key={star}
                                stroke={2}
                                size={12}
                                color="#FBBF24"
                                className={css.starYellowIcon}
                              />
                            );
                          } else if (star - roundedRating === 0.5) {
                            return (
                              <div key={star} className={css.partStarWrapper}>
                                <IconStar
                                  stroke={2}
                                  size={12}
                                  color="#707973"
                                  className={css.starGrayIcon}
                                />
                                <div className={css.yellowStarWrapper}>
                                  <IconStar
                                    stroke={2}
                                    size={12}
                                    color="#FBBF24"
                                    className={css.starYellowIcon}
                                  />
                                </div>
                              </div>
                            );
                          } else {
                            return (
                              <IconStar
                                key={star}
                                stroke={2}
                                size={12}
                                color="#707973"
                                className={css.starGrayIcon}
                              />
                            );
                          }
                        })}
                      </div>
                    </div>
                  </div>
                  <div className={css.reviewDate}>March 2025</div>
                </div>
                <p className={css.reviewText}>{review.comment}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={css.cardBooking}>
        <div className={css.sessionPrice}>
          <strong className={css.sessionPriceNumber}>
            {psychologist.price_per_hour}$
          </strong>
          <span className={css.sessionPriceText}>/session</span>
        </div>
        <div className={css.wrapperBtns}>
          <button
            className={css.readMoreBtn}
            type="button"
            onClick={handleToggleExpanded}
            aria-expanded={isExpanded}
          >
            <span className={css.readMoreBtnText}>
              {isExpanded ? 'Read less' : 'Read more'}
            </span>
            <IconChevronDown
              stroke={2}
              size={24}
              aria-hidden="true"
              className={`${css.arrowIcon} ${isExpanded ? css.arrowIconRotate : ''}`}
            />
          </button>
          <button
            className={css.bookingBtn}
            type="button"
            onClick={handleBookingClick}
          >
            Book a session
          </button>
        </div>
      </div>
      {isToastOpen && <ToastNotification onClose={handleToastClose} />}
    </li>
  );
}
