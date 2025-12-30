import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaHeart, FaStar, FaFilter, FaSearch, FaSort, FaGrid, FaList, FaArrowRight, FaChartLine, FaUsers, FaBox, FaDollarSign } from 'react-icons/fa';

const CategoryDashboard = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterPrice, setFilterPrice] = useState('all');
  const [filterGender, setFilterGender] = useState('all');

  const categories = [
    {
      id: 1,
      name: "Formal Suits",
      icon: "🤵",
      image: "/src/utils/images/business-suit.svg",
      itemCount: 145,
      avgPrice: 12999,
      rating: 4.8,
      description: "Two-piece & three-piece suits, Business & corporate wear",
      trending: true,
      newArrivals: 22,
      onSale: 15,
      gender: "men",
      subcategories: ["Two-piece suits", "Three-piece suits", "Business suits", "Corporate wear"]
    },
    {
      id: 2,
      name: "Formal Shirts",
      icon: "👔",
      image: "/src/utils/images/white-dress-shirt.svg",
      itemCount: 189,
      avgPrice: 2499,
      rating: 4.7,
      description: "Solid, striped, textured shirts in Slim & regular fit",
      trending: true,
      newArrivals: 35,
      onSale: 20,
      gender: "men",
      subcategories: ["Solid shirts", "Striped shirts", "Textured shirts", "Slim fit", "Regular fit"]
    },
    {
      id: 3,
      name: "Formal Trousers",
      icon: "👖",
      image: "/src/utils/images/dress-pants.svg",
      itemCount: 156,
      avgPrice: 4999,
      rating: 4.6,
      description: "Tailored pants, Pleated & flat-front trousers",
      trending: false,
      newArrivals: 18,
      onSale: 12,
      gender: "men",
      subcategories: ["Tailored pants", "Pleated trousers", "Flat-front trousers"]
    },
    {
      id: 4,
      name: "Blazers & Jackets",
      icon: "🧥",
      image: "/src/utils/images/charcoal-blazer.svg",
      itemCount: 203,
      avgPrice: 7999,
      rating: 4.5,
      description: "Single & double-breasted blazers for Office & event wear",
      trending: true,
      newArrivals: 28,
      onSale: 18,
      gender: "men",
      subcategories: ["Single-breasted", "Double-breasted", "Office blazers", "Event jackets"]
    },
    {
      id: 5,
      name: "Waistcoats (Vests)",
      icon: "🦺",
      image: "/src/utils/images/professional-tie.svg",
      itemCount: 89,
      avgPrice: 3499,
      rating: 4.4,
      description: "Matching & contrast style waistcoats",
      trending: false,
      newArrivals: 12,
      onSale: 8,
      gender: "men",
      subcategories: ["Matching waistcoats", "Contrast waistcoats"]
    },
    {
      id: 6,
      name: "Men's Formal Footwear",
      icon: "👞",
      image: "/src/utils/images/formal-shoes.svg",
      itemCount: 167,
      avgPrice: 5999,
      rating: 4.6,
      description: "Oxfords, Derbies, and Loafers for formal occasions",
      trending: true,
      newArrivals: 25,
      onSale: 15,
      gender: "men",
      subcategories: ["Oxfords", "Derbies", "Loafers"]
    },
    {
      id: 7,
      name: "Women's Blazers & Coats",
      icon: "🧥",
      image: "/src/utils/images/charcoal-blazer.svg",
      itemCount: 134,
      avgPrice: 8999,
      rating: 4.7,
      description: "Structured blazers and Office coats for women",
      trending: true,
      newArrivals: 20,
      onSale: 14,
      gender: "women",
      subcategories: ["Structured blazers", "Office coats", "Professional jackets"]
    },
    {
      id: 8,
      name: "Women's Formal Tops & Shirts",
      icon: "👚",
      image: "/src/utils/images/white-dress-shirt.svg",
      itemCount: 198,
      avgPrice: 2999,
      rating: 4.6,
      description: "Button-down shirts and Elegant blouses",
      trending: true,
      newArrivals: 32,
      onSale: 22,
      gender: "women",
      subcategories: ["Button-down shirts", "Elegant blouses", "Formal tops"]
    },
    {
      id: 9,
      name: "Women's Formal Trousers & Pants",
      icon: "👖",
      image: "/src/utils/images/dress-pants.svg",
      itemCount: 145,
      avgPrice: 4499,
      rating: 4.5,
      description: "Cigarette pants and Straight-fit trousers",
      trending: false,
      newArrivals: 18,
      onSale: 10,
      gender: "women",
      subcategories: ["Cigarette pants", "Straight-fit trousers", "Formal pants"]
    },
    {
      id: 10,
      name: "Women's Formal Skirts",
      icon: "👗",
      image: "/src/utils/images/formal-skirt.svg",
      itemCount: 112,
      avgPrice: 3499,
      rating: 4.4,
      description: "Pencil skirts and A-line skirts for office wear",
      trending: false,
      newArrivals: 15,
      onSale: 8,
      gender: "women",
      subcategories: ["Pencil skirts", "A-line skirts", "Office skirts"]
    },
    {
      id: 11,
      name: "Women's Formal Dresses",
      icon: "👗",
      image: "/src/utils/images/womens-formal.svg",
      itemCount: 87,
      avgPrice: 6999,
      rating: 4.8,
      description: "Sheath dresses and Office midi dresses",
      trending: true,
      newArrivals: 14,
      onSale: 6,
      gender: "women",
      subcategories: ["Sheath dresses", "Office midi dresses", "Formal dresses"]
    },
    {
      id: 12,
      name: "Women's Formal Footwear",
      icon: "👠",
      image: "/src/utils/images/formal-shoes.svg",
      itemCount: 156,
      avgPrice: 4999,
      rating: 4.5,
      description: "Heels, Pumps, and Closed-toe flats",
      trending: true,
      newArrivals: 22,
      onSale: 12,
      gender: "women",
      subcategories: ["Heels", "Pumps", "Closed-toe flats"]
    }
  ];

  const stats = {
    totalCategories: categories.length,
    totalItems: categories.reduce((sum, cat) => sum + cat.itemCount, 0),
    avgRating: (categories.reduce((sum, cat) => sum + cat.rating, 0) / categories.length).toFixed(1),
    totalNewArrivals: categories.reduce((sum, cat) => sum + cat.newArrivals, 0)
  };

  const filteredCategories = categories
    .filter(cat => cat.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(cat => {
      if (filterGender === 'all') return true;
      return cat.gender === filterGender;
    })
    .filter(cat => {
      if (filterPrice === 'low') return cat.avgPrice < 4000;
      if (filterPrice === 'medium') return cat.avgPrice >= 4000 && cat.avgPrice < 7000;
      if (filterPrice === 'high') return cat.avgPrice >= 7000;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price') return a.avgPrice - b.avgPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'items') return b.itemCount - a.itemCount;
      return 0;
    });

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem 0',
        marginBottom: '2rem'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Category Dashboard
            </h1>
            <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>
              Manage and explore our formal wear collection
            </p>
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { icon: FaBox, label: 'Total Categories', value: stats.totalCategories, color: '#667eea' },
            { icon: FaShoppingBag, label: 'Total Items', value: stats.totalItems.toLocaleString(), color: '#10b981' },
            { icon: FaStar, label: 'Average Rating', value: `${stats.avgRating} ⭐`, color: '#f59e0b' },
            { icon: FaChartLine, label: 'New Arrivals', value: stats.totalNewArrivals, color: '#ef4444' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: `${stat.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <stat.icon style={{ fontSize: '1.5rem', color: stat.color }} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.25rem' }}>
                  {stat.label}
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>
                  {stat.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters and Controls */}
        <div style={{
          background: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: '1', minWidth: '250px' }}>
                <FaSearch style={{ 
                  position: 'absolute', 
                  left: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: '#94a3b8'
                }} />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                />
              </div>
              
              <select
                value={filterGender}
                onChange={(e) => setFilterGender(e.target.value)}
                style={{
                  padding: '0.75rem 1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Genders</option>
                <option value="men">Men's Wear</option>
                <option value="women">Women's Wear</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.75rem 1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="rating">Sort by Rating</option>
                <option value="items">Sort by Items</option>
              </select>

              <select
                value={filterPrice}
                onChange={(e) => setFilterPrice(e.target.value)}
                style={{
                  padding: '0.75rem 1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Prices</option>
                <option value="low">Under ₹4,000</option>
                <option value="medium">₹4,000 - ₹7,000</option>
                <option value="high">Above ₹7,000</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '0.75rem',
                  border: viewMode === 'grid' ? '2px solid #667eea' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: viewMode === 'grid' ? '#667eea' : 'white',
                  color: viewMode === 'grid' ? 'white' : '#64748b',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <FaGrid />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '0.75rem',
                  border: viewMode === 'list' ? '2px solid #667eea' : '1px solid #e2e8f0',
                  borderRadius: '8px',
                  background: viewMode === 'list' ? '#667eea' : 'white',
                  color: viewMode === 'list' ? 'white' : '#64748b',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <FaList />
              </button>
            </div>
          </div>
        </div>

        {/* Categories Grid/List */}
        <div style={{
          display: viewMode === 'grid' 
            ? 'grid' 
            : 'flex',
          gridTemplateColumns: viewMode === 'grid' 
            ? 'repeat(auto-fit, minmax(350px, 1fr))' 
            : 'none',
          gap: '1.5rem',
          flexDirection: viewMode === 'list' ? 'column' : 'row'
        }}>
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              style={{
                background: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onClick={() => setSelectedCategory(category)}
            >
              <div style={{
                display: viewMode === 'grid' ? 'block' : 'flex',
                height: viewMode === 'grid' ? 'auto' : '200px'
              }}>
                <div style={{
                  width: viewMode === 'grid' ? '100%' : '200px',
                  height: viewMode === 'grid' ? '200px' : '100%',
                  background: category.gender === 'men' 
                    ? 'linear-gradient(135deg, #3b82f620, #1d4ed820)' 
                    : 'linear-gradient(135deg, #ec489920, #be185d20)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '4rem',
                  position: 'relative'
                }}>
                  {category.icon}
                  {category.trending && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: '#ef4444',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      Trending
                    </div>
                  )}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    background: category.gender === 'men' ? '#3b82f6' : '#ec4899',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {category.gender}
                  </div>
                </div>
                
                <div style={{ padding: '1.5rem', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.25rem' }}>
                        {category.name}
                      </h3>
                      <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>
                        {category.description}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: viewMode === 'grid' ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
                    gap: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Items</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0f172a' }}>
                        {category.itemCount}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Avg Price</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0f172a' }}>
                        ₹{category.avgPrice.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Rating</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0f172a' }}>
                        {category.rating} ⭐
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>New</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#10b981' }}>
                        +{category.newArrivals}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    flexWrap: 'wrap',
                    marginBottom: '1rem'
                  }}>
                    {category.subcategories.slice(0, 3).map((sub, idx) => (
                      <span key={idx} style={{
                        background: '#f1f5f9',
                        color: '#475569',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 500
                      }}>
                        {sub}
                      </span>
                    ))}
                    {category.subcategories.length > 3 && (
                      <span style={{
                        background: '#f1f5f9',
                        color: '#475569',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 500
                      }}>
                        +{category.subcategories.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    flexWrap: 'wrap'
                  }}>
                    {category.onSale > 0 && (
                      <span style={{
                        background: '#ef444420',
                        color: '#ef4444',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}>
                        {category.onSale} on sale
                      </span>
                    )}
                    <span style={{
                      background: '#10b98120',
                      color: '#10b981',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      {category.newArrivals} new
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Category Detail Modal */}
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '1rem'
            }}
            onClick={() => setSelectedCategory(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{
                background: 'white',
                borderRadius: '16px',
                maxWidth: '600px',
                width: '100%',
                maxHeight: '90vh',
                overflow: 'auto',
                padding: '2rem'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>
                  {selectedCategory.name}
                </h2>
                <button
                  onClick={() => setSelectedCategory(null)}
                  style={{
                    background: '#f1f5f9',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '1.25rem'
                  }}
                >
                  ×
                </button>
              </div>
              
              <div style={{
                background: `linear-gradient(135deg, #667eea20, #764ba220)`,
                borderRadius: '12px',
                padding: '3rem',
                textAlign: 'center',
                fontSize: '5rem',
                marginBottom: '1.5rem'
              }}>
                {selectedCategory.icon}
              </div>
              
              <p style={{ color: '#64748b', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                {selectedCategory.description}
              </p>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                {[
                  { label: 'Total Items', value: selectedCategory.itemCount },
                  { label: 'Average Price', value: `₹${selectedCategory.avgPrice.toLocaleString()}` },
                  { label: 'Rating', value: `${selectedCategory.rating} ⭐` },
                  { label: 'New Arrivals', value: selectedCategory.newArrivals }
                ].map((item, index) => (
                  <div key={index} style={{
                    background: '#f8fafc',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.25rem' }}>
                      {item.label}
                    </p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a' }}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              
              <div style={{
                marginBottom: '1.5rem'
              }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#0f172a', marginBottom: '0.75rem' }}>
                  Subcategories
                </h4>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}>
                  {selectedCategory.subcategories.map((sub, idx) => (
                    <span key={idx} style={{
                      background: '#f1f5f9',
                      color: '#475569',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      fontSize: '0.875rem',
                      fontWeight: 500
                    }}>
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              
              <button style={{
                width: '100%',
                background: '#667eea',
                color: 'white',
                border: 'none',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                View Products
                <FaArrowRight />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CategoryDashboard;
