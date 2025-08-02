import React, { useState } from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  tags: string[];
}

const Menu: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const menuItems: MenuItem[] = [
    {
      name: "Grilled Tandoori Chicken",
      description: "Succulent chicken marinated in traditional spices, grilled to perfection in our tandoor oven.",
      price: "₹850",
      category: "non-vegetarian",
      tags: ["non-vegetarian", "signature"]
    },
    {
      name: "Paneer Tikka Masala",
      description: "Tender cottage cheese cubes in a rich, creamy tomato-based gravy with aromatic spices.",
      price: "₹650",
      category: "vegetarian",
      tags: ["vegetarian", "popular"]
    },
    {
      name: "Hyderabadi Biryani",
      description: "Aromatic basmati rice layered with tender mutton, cooked in traditional Hyderabadi style.",
      price: "₹950",
      category: "special",
      tags: ["non-vegetarian", "special", "signature"]
    },
    {
      name: "Dal Makhani",
      description: "Creamy black lentils slow-cooked overnight with butter, cream, and traditional spices.",
      price: "₹550",
      category: "vegetarian",
      tags: ["vegetarian"]
    },
    {
      name: "Grilled Fish Tikka",
      description: "Fresh fish fillets marinated in herbs and spices, grilled to perfection with mint chutney.",
      price: "₹750",
      category: "non-vegetarian",
      tags: ["non-vegetarian", "healthy"]
    },
    {
      name: "Stuffed Kulcha",
      description: "Soft, fluffy bread stuffed with spiced potatoes, served with chole and pickles.",
      price: "₹350",
      category: "vegetarian",
      tags: ["vegetarian"]
    },
    {
      name: "Lamb Seekh Kebab",
      description: "Minced lamb seasoned with aromatic spices, grilled on skewers in our tandoor.",
      price: "₹800",
      category: "special",
      tags: ["non-vegetarian", "special"]
    },
    {
      name: "Malai Kofta",
      description: "Soft paneer and potato dumplings in a rich, creamy cashew-based curry.",
      price: "₹600",
      category: "vegetarian",
      tags: ["vegetarian", "popular"]
    },
    {
      name: "Butter Chicken",
      description: "Tender chicken pieces in a creamy, mildly spiced tomato-based curry - a true classic.",
      price: "₹750",
      category: "non-vegetarian",
      tags: ["non-vegetarian", "popular"]
    },
    {
      name: "Veg Platter Special",
      description: "A combination of our finest vegetarian dishes including dal, sabzi, rice, and fresh naan.",
      price: "₹700",
      category: "special",
      tags: ["vegetarian", "special"]
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeFilter);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header">
          <h2>Our Menu</h2>
          <p>Discover our carefully crafted culinary offerings</p>
        </div>
        <div className="menu-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All Items
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'vegetarian' ? 'active' : ''}`}
            onClick={() => handleFilterChange('vegetarian')}
          >
            Vegetarian
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'non-vegetarian' ? 'active' : ''}`}
            onClick={() => handleFilterChange('non-vegetarian')}
          >
            Non-Vegetarian
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'special' ? 'active' : ''}`}
            onClick={() => handleFilterChange('special')}
          >
            Chef's Special
          </button>
        </div>
        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <div key={index} className="menu-item">
              <div className="menu-item-header">
                <h4>{item.name}</h4>
                <span className="menu-item-price">{item.price}</span>
              </div>
              <p>{item.description}</p>
              <div className="menu-item-tags">
                {item.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={`menu-tag ${tag}`}>
                    {tag.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;