export default function handler(req, res) { 
  // Static mock products array 
  const products = [ 
    { id: 1, name: "UltraWide Monitor 34\"", category: "Electronics", price: "$449.99" }, 
    { id: 2, name: "Mechanical Gaming Keyboard", category: "Accessories", price: "$129.50" }, 
    { id: 3, name: "Wireless Noise-Canceling Headphones", category: "Audio", price: "$299.00" }, 
    { id: 4, name: "Ergonomic Office Chair", category: "Furniture", price: "$349.95" }, 
    { id: 5, name: "USB-C Multi-Port Hub", category: "Accessories", price: "$59.99" } 
  ]; 
  
  // Force a 1-second timeout delay to simulate database network query times 
  setTimeout(() => { 
    res.status(200).json({ 
      products, 
      servedAt: new Date().toISOString() 
    }); 
  }, 1000); 
}
