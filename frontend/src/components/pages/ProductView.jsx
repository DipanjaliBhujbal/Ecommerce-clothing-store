import React, { useState, useEffect } from 'react'

const ProductView = ({ id }) => {
  const [isOpen, setIsOpen] = useState(false)
  const btnRef = React.useRef(null)

  const handleOpen = () => setIsOpen(true)
  const handleClose = () => setIsOpen(false)

  const [bought, setBought] = useState()
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://tasteful-soda-production.up.railway.app/api/boughts/order/" + id)
      .then((response) => response.json())
      .then((data) => {
        setBought(data);
        // Loop through each "bought" item and fetch its associated product information
        const fetchProductPromises = data.map((boughtItem) => {
          return fetch("https://tasteful-soda-production.up.railway.app/api/products/" + boughtItem.productId)
            .then((response) => {
              if (!response.ok) {
                throw new Error('Failed to fetch product data');
              }
              return response.json();
            });
        });
        // Wait for all fetch requests to complete
        Promise.all(fetchProductPromises)
          .then((productDataArray) => {
            // Set the fetched product data to the state
            setProducts(productDataArray);
          })
          .catch((error) => {
            console.error('Error fetching product data:', error);
          });
      })
      .catch((error) => {
        console.error('Error fetching bought data:', error);
      });
  }, []); // Add 'id' to the dependency array to refetch when 'id' changes


  return (
    <>
      <button 
        ref={btnRef} 
        onClick={handleOpen} 
        style={{
          marginTop: '12px',
          backgroundColor: '#319795',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        View Order
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={handleClose}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
            
            <h2 style={{ marginTop: '0' }}>Order</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {products.map((product) => (
                <div key={product.id} style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '16px',
                  maxWidth: '300px'
                }}>
                  <img
                    src={product.picture}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />
                  <div style={{ marginTop: '16px' }}>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{product.name}</h3>
                    <p style={{ margin: '0', color: '#3182ce', fontSize: '24px', fontWeight: 'bold' }}>
                      ${product.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button
                onClick={handleClose}
                style={{
                  backgroundColor: '#319795',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )

}

export default ProductView