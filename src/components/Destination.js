import React, { useState, useEffect, useRef } from 'react';
import '../styles/Destination.css';
import DestinationCard from './DestinationCard';
import destinationsData from './DestinationData';
import { fetchImage } from './fetchimages';

const Section = ({ title, destinations, user }) => {
  const containerRef = useRef(null);

  const scroll = (dir) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: dir === 'left' ? -300 : 300,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="destination-section">
      <h2>{title}</h2>
      <div className="scroll-wrapper">
        <button
          className="scroll-btn"
          onClick={() => scroll('left')}
          style={{ opacity: 0.5 }}
        >
          ←
        </button>
        <div
          className="card-grid"
          ref={containerRef}
        >
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              username={user?.username} // pass username here
            />
          ))}
        </div>
        <button
          className="scroll-btn"
          onClick={() => scroll('right')}
          style={{ opacity: 0.5 }}
        >
          →
        </button>
      </div>
    </div>
  );
};

const DestinationPage = ({ user }) => {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    const loadImages = async () => {
      const updatedDestinations = await Promise.all(
        destinationsData.map(async (dest) => {
          const img = await fetchImage(dest.name);
          return { ...dest, image: img };
        })
      );
      setDestinations(updatedDestinations);
    };
    loadImages();
  }, []);

  const grouped = {
    Popular: destinations.filter((d) => d.type === 'Popular'),
    Culture: destinations.filter((d) => d.type === 'Culture'),
    Beach: destinations.filter((d) => d.type === 'Beach'),
    Adventure: destinations.filter((d) => d.type === 'Adventure'),
  };

  return (
    <>
      <Section
        title="Popular Destinations"
        destinations={grouped.Popular}
        user={user}
      />
      <Section
        title="Culture-Oriented"
        destinations={grouped.Culture}
        user={user}
      />
      <Section
        title="Beach Escapes"
        destinations={grouped.Beach}
        user={user}
      />
      <Section
        title="Adventure Trips"
        destinations={grouped.Adventure}
        user={user}
      />
    </>
  );
};

export default DestinationPage;
