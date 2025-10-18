'use client';

import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import styles from './ParallaxSection.module.css';
import Image from 'next/image';
import backgroundImg from "../../../public/images/parallax-bg.jpeg";
import LuxuryButton from '../LuxuryButton/LuxuryButton';

const ParallaxSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Siddhant Taneja",
      location: "Mumbai",
      text: "Great experience with Jayesh and his team! Best pictures and videos for our wedding. Every crew member was experienced and professional. Jayesh himself was always present at all the times during our events and was always available whenever needed.We Highly recommend Jayesh and his team.",
      rating: 5,
      event: "Wedding"
    },
    {
      id: 2,
      name: "Aarti Doshi",
      location: "Bangalore",
      text: "Jayesh is not only a master behind the camera but also a true professional. His team arrived on time, maintained a friendly and approachable demeanor, and made us feel at ease throughout the session. They patiently listened to our ideas and incorporated them seamlessly into the shoot.",
      rating: 5,
      event: "Pre-Wedding"
    },
    {
      id: 3,
      name: "Harshil Modi",
      location: "Delhi",
      text: "They were extremely patient, accommodating and always pushing us to get the best pictures. Loved their candid images and videos too. Our friends and family raved about them during and after the wedding. I would highly recommend them to every couple getting married. ",
      rating: 5,
      event: "Wedding"
    },
    {
      id: 4,
      name: "Aishwarya Patel",
      location: "Jaipur",
      text: "The cinematography is absolutely stunning! Every shot is like a work of art, capturing the most precious and unforgettable moments of our special day. The way you played with lighting, angles, and those smooth transitions had me completely mesmerized from start to finish. It's like watching a movie, but one that stars US! ",
      rating: 5,
      event: "Cinematography"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`${styles.star} ${index < rating ? styles.starFilled : styles.starEmpty}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className={styles.parallaxContainer}>
      {/* Background Image with Parallax Effect */}
      <div className={styles.parallaxBackground}>
        <Parallax speed={-8} className={styles.parallaxInner}>
          <Image 
            src={backgroundImg} 
            alt="Background" 
            fill 
            style={{ objectFit: 'cover' }}
            priority
          />
        </Parallax>
      </div>

      {/* Dark Overlay */}
      <div className={styles.overlay}></div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Header Section */}
        <div className={styles.header}>
          <h1 className={styles.title}>What Our Clients Say</h1>
          <p className={styles.subtitle}>
            Hear from couples who trusted us to capture their most precious moments. 
            Their love stories inspire us to create timeless memories.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className={styles.testimonialsGrid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              <div className={styles.cardContent}>
                <div className={styles.rating}>
                  {renderStars(testimonial.rating)}
                </div>
                <p className={styles.testimonialText}>"{testimonial.text}"</p>
                <div className={styles.clientInfo}>
                  <h4 className={styles.clientName}>{testimonial.name}</h4>
                  <p className={styles.clientLocation}>{testimonial.location}</p>
                  <span className={styles.eventType}>{testimonial.event}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={styles.cta}>
            <LuxuryButton href="https://share.google/9xEo9hG4R2tVvalwv" external="true" variant="primaryLight">
                View More Reviews
            </LuxuryButton>
        </div>
      </div>
    </div>
  );
};

export default ParallaxSection;