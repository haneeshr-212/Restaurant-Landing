import React from 'react';

const Gallery: React.FC = () => {
  const galleryItems = [
    {
      image: "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg",
      title: "Signature Grilled Platter"
    },
    {
      image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
      title: "Elegant Dining Area"
    },
    {
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
      title: "Master Chef in Action"
    },
    {
      image: "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg",
      title: "Premium Wine Selection"
    },
    {
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
      title: "Artisan Desserts"
    },
    {
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
      title: "Terrace Dining"
    }
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2>Gallery</h2>
          <p>A glimpse into our culinary world</p>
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