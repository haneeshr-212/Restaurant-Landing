import React from 'react';
import { ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
      date: "January 15, 2025",
      category: "Menu Update",
      title: "New Winter Menu Launched",
      excerpt: "Discover our exciting new winter menu featuring seasonal ingredients and warming flavors perfect for the season."
    },
    {
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg",
      date: "January 10, 2025",
      category: "Events",
      title: "Valentine's Day Special",
      excerpt: "Join us for a romantic evening with our exclusive Valentine's Day menu and live music performance."
    },
    {
      image: "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg",
      date: "January 5, 2025",
      category: "Awards",
      title: "Best Restaurant Award 2024",
      excerpt: "We're honored to receive the 'Best Fine Dining Restaurant' award from Hyderabad Food Critics Association."
    }
  ];

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-header">
          <h2>Latest News & Updates</h2>
          <p>Stay updated with our latest offerings and events</p>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article key={index} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-category">{post.category}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="read-more">
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;