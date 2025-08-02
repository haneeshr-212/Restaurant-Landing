import React from 'react';

const Gallery: React.FC = () => {
  const galleryItems = [
    {
      image: "https://images.pexels.com/photos/1058277/pexels-photo-1058277.jpeg",
      title: "Master Grill in Action"
    },
    {
      image: "https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg",
      title: "Perfect Steak Preparation"
    },
    {
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
      title: "Chef's Special Creation"
    },
    {
      image: "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg",
      title: "Flame-Grilled Perfection"
    },
    {
      image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
      title: "Rustic Dining Atmosphere"
    },
    {
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
      title: "Outdoor Grill Experience"
    }
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2>Grill Gallery</h2>
          <p>Witness the artistry of flame and flavor</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item">
              <img src={item.image} alt={item.title} />
              <div className="gallery-overlay">
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;