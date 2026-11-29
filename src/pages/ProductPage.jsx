import React from 'react'
import './ProductPage.css'

function ProductPage(props) {
  return (
    <div className="main-container">
       
        <h1 className="page-title">My E-commerce Store</h1>    
        
        <div className="shop-layout">
            {/* Left Side: Filter Sidebar */}
            <div className="filter-sidebar">
                <h4>Price</h4>
                <p>230</p>
                <p>250</p>
                <p>260</p>
                <p>270</p>
                <h4>Color</h4>
                <p>Blue</p>
                <p>Red</p>
                <p>Green</p>
                <p>Brown</p>
            </div>

            {/* Right Side Product Area */}
            <div className="products-section">
              <h2>All Products</h2>
              <p>Showing {props.products.length}</p>
              <div className="products-container">
                {/* map() - will create 9 ProuctsCard Components */}
                {
                  props.products.map(product=>{
                    return(
                      <div>
                        <h5>{product.name}</h5>
                        <img src={product.image} width="200" height="280" />
                    </div>
                    )
                  })
                }
              </div>
            </div>

        </div>
    </div>
  )
}
export default ProductPage

