import React from 'react';
import { ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      image: "https://images.pexels.com/photos/1058277/pexels-photo-1058277.jpeg",
      date: "January 18, 2025",
      category: "Grilling Tips",
      title: "Mastering the Perfect Grill Marks",
      excerpt: "Learn the secrets behind achieving those Instagram-worthy grill marks that not only look amazing but also enhance the flavor of your favorite cuts."
    },
    {
      image: "https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg",
      date: "January 12, 2025",
      category: "New Menu",
      title: "Winter Warmers on the Grill",
      excerpt: "Discover our new winter menu featuring hearty grilled dishes that will warm your soul during the cooler months in Hyderabad."
    },
    {
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
      date: "January 8, 2025",
      category: "Events",
      title: "Live Grilling Nights Every Friday",
      excerpt: "Join us every Friday evening for our live grilling demonstrations where our master chefs showcase their techniques and share grilling secrets."
    }
  ];

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-header">
          <h2>From The Grill</h2>
          <p>Stories, tips, and updates from our kitchen</p>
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