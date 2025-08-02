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
    // Starters
    {
      name: "Fire-Grilled Wings",
      description: "Smoky chicken wings marinated in our secret spice blend, grilled over open flames and served with blue cheese dip.",
      price: "₹450",
      category: "starters",
      tags: ["non-vegetarian", "spicy", "signature"]
    },
    {
      name: "Charcoal Paneer Tikka",
      description: "Tender cottage cheese cubes marinated in yogurt and spices, grilled to perfection in our tandoor.",
      price: "₹380",
      category: "starters",
      tags: ["vegetarian", "signature"]
    },
    {
      name: "BBQ Prawns",
      description: "Jumbo prawns marinated in garlic butter and herbs, grilled and served with tangy cocktail sauce.",
      price: "₹650",
      category: "starters",
      tags: ["non-vegetarian", "signature"]
    },
    {
      name: "Smoky Mushroom Skewers",
      description: "Fresh button mushrooms stuffed with cheese and herbs, grilled over charcoal for that perfect smoky flavor.",
      price: "₹320",
      category: "starters",
      tags: ["vegetarian"]
    },
    {
      name: "Lamb Seekh Kebab",
      description: "Minced lamb seasoned with aromatic spices and fresh herbs, grilled on skewers in our traditional tandoor.",
      price: "₹550",
      category: "starters",
      tags: ["non-vegetarian", "spicy"]
    },
    {
      name: "Grilled Halloumi",
      description: "Mediterranean halloumi cheese grilled with olive oil, herbs, and a drizzle of honey.",
      price: "₹420",
      category: "starters",
      tags: ["vegetarian"]
    },

    // Main Course
    {
      name: "Signature Ribeye Steak",
      description: "Premium 300g ribeye steak grilled to your preference, served with garlic mashed potatoes and grilled vegetables.",
      price: "₹1,850",
      category: "mains",
      tags: ["non-vegetarian", "signature"]
    },
    {
      name: "Grilled Salmon Fillet",
      description: "Fresh Atlantic salmon fillet grilled with lemon butter, served with wild rice and steamed broccoli.",
      price: "₹1,450",
      category: "mains",
      tags: ["non-vegetarian", "healthy"]
    },
    {
      name: "BBQ Chicken Platter",
      description: "Half chicken marinated in BBQ sauce, slow-grilled and served with coleslaw and potato wedges.",
      price: "₹950",
      category: "mains",
      tags: ["non-vegetarian", "signature"]
    },
    {
      name: "Grilled Vegetable Stack",
      description: "Layers of grilled eggplant, zucchini, bell peppers, and portobello mushrooms with herbed quinoa.",
      price: "₹750",
      category: "mains",
      tags: ["vegetarian", "healthy"]
    },
    {
      name: "Tandoori Lamb Chops",
      description: "Tender lamb chops marinated in yogurt and spices, grilled in tandoor and served with mint chutney.",
      price: "₹1,650",
      category: "mains",
      tags: ["non-vegetarian", "spicy", "signature"]
    },
    {
      name: "Stuffed Bell Peppers",
      description: "Colorful bell peppers stuffed with spiced rice, vegetables, and cheese, grilled to perfection.",
      price: "₹650",
      category: "mains",
      tags: ["vegetarian"]
    },
    {
      name: "Grilled Fish Tikka",
      description: "Fresh fish fillets marinated in herbs and spices, grilled and served with lemon rice and curry sauce.",
      price: "₹850",
      category: "mains",
      tags: ["non-vegetarian", "healthy"]
    },
    {
      name: "Paneer Steak",
      description: "Thick paneer slices marinated and grilled, served with pepper sauce and grilled vegetables.",
      price: "₹720",
      category: "mains",
      tags: ["vegetarian", "signature"]
    },

    // Desserts
    {
      name: "Grilled Pineapple Delight",
      description: "Fresh pineapple rings grilled with cinnamon and brown sugar, served with vanilla ice cream.",
      price: "₹350",
      category: "desserts",
      tags: ["vegetarian", "healthy"]
    },
    {
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with molten center, served with berry compote and whipped cream.",
      price: "₹420",
      category: "desserts",
      tags: ["vegetarian", "signature"]
    },
    {
      name: "Flambéed Bananas",
      description: "Caramelized bananas flambéed with rum, served with cinnamon ice cream and toasted nuts.",
      price: "₹380",
      category: "desserts",
      tags: ["vegetarian"]
    },
    {
      name: "Grilled Peach Sundae",
      description: "Grilled peach halves with honey glaze, served over vanilla ice cream with crushed amaretti.",
      price: "₹390",
      category: "desserts",
      tags: ["vegetarian"]
    },
    {
      name: "Tiramisu",
      description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.",
      price: "₹450",
      category: "desserts",
      tags: ["vegetarian"]
    },
    {
      name: "Smoked Chocolate Tart",
      description: "Rich chocolate tart with a hint of smokiness, topped with salted caramel and gold leaf.",
      price: "₹480",
      category: "desserts",
      tags: ["vegetarian", "signature"]
    },

    // Beverages
    {
      name: "Smoky Old Fashioned",
      description: "Classic whiskey cocktail with a smoky twist, garnished with charred orange peel.",
      price: "₹650",
      category: "beverages",
      tags: ["alcoholic", "signature"]
    },
    {
      name: "Grilled Lemonade",
      description: "Fresh lemonade with grilled lemon halves for that perfect smoky citrus flavor.",
      price: "₹280",
      category: "beverages",
      tags: ["non-alcoholic", "healthy"]
    },
    {
      name: "Craft Beer Selection",
      description: "Choose from our rotating selection of local craft beers, perfectly paired with grilled food.",
      price: "₹450",
      category: "beverages",
      tags: ["alcoholic"]
    },
    {
      name: "Iced Coffee Cooler",
      description: "Cold brew coffee with vanilla syrup and cream, served over ice with a cinnamon stick.",
      price: "₹320",
      category: "beverages",
      tags: ["non-alcoholic"]
    },
    {
      name: "Fresh Fruit Smoothies",
      description: "Seasonal fruit smoothies made with fresh ingredients and natural yogurt.",
      price: "₹350",
      category: "beverages",
      tags: ["non-alcoholic", "healthy"]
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
          <h2>Our Grill Menu</h2>
          <p>Discover our flame-kissed culinary masterpieces, crafted with passion and grilled to perfection</p>
        </div>
        <div className="menu-categories">
          <button 
            className={`category-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All Items
          </button>
          <button 
            className={`category-btn ${activeFilter === 'starters' ? 'active' : ''}`}
            onClick={() => handleFilterChange('starters')}
          >
            Fire Starters
          </button>
          <button 
            className={`category-btn ${activeFilter === 'mains' ? 'active' : ''}`}
            onClick={() => handleFilterChange('mains')}
          >
            Main Grill
          </button>
          <button 
            className={`category-btn ${activeFilter === 'desserts' ? 'active' : ''}`}
            onClick={() => handleFilterChange('desserts')}
          >
            Sweet Endings
          </button>
          <button 
            className={`category-btn ${activeFilter === 'beverages' ? 'active' : ''}`}
            onClick={() => handleFilterChange('beverages')}
          >
            Thirst Quenchers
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