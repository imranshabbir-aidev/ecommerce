import { useState } from 'react'
// import './App.css'
import handbag from './assets/handbag.jpg'
import sneakers from './assets/sneakers.jpg'
import watch from './assets/watch.jpg'
import wallet from './assets/wallet.jpg'
import sunglasses from './assets/sunglasses.jpg'
import backpack from './assets/backpack.jpg'
import cap from './assets/cap.jpg'
import belt from './assets/belt.jpg'
import headphone from './assets/headphone.jpg'
import ProductPage from './pages/ProductPage'

function App() {

  var products = [
  {
    id: 1,
    name: "Women's Handbag",
    category: "Bags",
    price: 45,
    color: "Black",
    size: "Medium",
    image: handbag,
    description: "Stylish black handbag for everyday use"
  },
  {
    id: 2,
    name: "Men's Sneakers",
    category: "Footwear",
    price: 65,
    color: "White",
    size: "42",
    image: sneakers,
    description: "Comfortable and trendy sneakers for casual wear"
  },
  {
    id: 3,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: 85,
    color: "Silver",
    size: "Standard",
    image: watch,
    description: "Elegant wrist watch with a modern and stylish design"
  },
  {
    id: 4,
    name: "Leather Wallet",
    category: "Accessories",
    price: 30,
    color: "Brown",
    size: "Small",
    image: wallet,
    description: "Premium leather wallet with multiple card slots"
  },
  {
    id: 5,
    name: "Fashion Sunglasses",
    category: "Eyewear",
    price: 25,
    color: "Black",
    size: "Standard",
    image: sunglasses,
    description: "Modern sunglasses offering style and everyday comfort"
  },
  {
    id: 6,
    name: "Travel Backpack",
    category: "Bags",
    price: 55,
    color: "Navy Blue",
    size: "Large",
    image: backpack,
    description: "Spacious backpack suitable for travel, school, and daily use"
  },
  {
    id: 7,
    name: "Casual Baseball Cap",
    category: "Clothing",
    price: 20,
    color: "Black",
    size: "Adjustable",
    image: cap,
    description: "Stylish adjustable baseball cap for casual outfits"
  },
  {
    id: 8,
    name: "Classic Leather Belt",
    category: "Accessories",
    price: 35,
    color: "Dark Brown",
    size: "Medium",
    image: belt,
    description: "Durable leather belt suitable for formal and casual wear"
  },
  {
    id: 9,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 75,
    color: "Black",
    size: "Standard",
    image: headphone,
    description: "High-quality wireless headphones with comfortable ear cushions"
  }
];




  return (
    <>
        
        <ProductPage products={products} />
       
    </>
  )
}

export default App
