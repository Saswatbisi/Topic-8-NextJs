import Link from 'next/link'; 

export default function StaticSite({ products, generatedAt }) { 
  return ( 
    <div className="mainLayout"> 
      <header className="header"> 
        <nav className="nav"> 
          <Link href="/" className="logo">Fetch.Lab</Link> 
          <Link href="/" className="backBtn">← Back to Dashboard</Link> 
        </nav> 
      </header> 
      <main className="mainContent"> 
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}> 
          <div className="cardHeader"> 
            <h2>Static Site Generation (SSG)</h2> 
            <span className="strategyBadge badgeSSG">Static Props</span> 
          </div> 
          <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '20px' }}> 
            This page was generated as static HTML during application compile time (using <code>getStaticProps</code>). Re-loading this page will never modify the timestamp. 
          </p> 
          <div className="metaSection"> 
            <p>Method: <code>getStaticProps()</code></p> 
            <p>HTML Built At: <span className="metaHighlight">{new Date(generatedAt).toLocaleString()}</span></p> 
          </div> 
          <div className="productList"> 
            {products.map(product => ( 
              <div key={product.id} className="productItem"> 
                <div className="productInfo"> 
                  <h4>{product.name}</h4> 
                  <p>{product.category}</p> 
                </div> 
                <div className="productPrice">{product.price}</div> 
              </div> 
            ))} 
          </div> 
        </div> 
      </main> 
    </div> 
  ); 
} 

export async function getStaticProps() { 
  // Pre-define dynamic list internally to represent build database access 
  const mockProducts = [ 
    { id: 1, name: "UltraWide Monitor 34\" (Static)", category: "Electronics", price: "$449.99" }, 
    { id: 2, name: "Mechanical Gaming Keyboard (Static)", category: "Accessories", price: "$129.50" }, 
    { id: 3, name: "Wireless Headphones (Static)", category: "Audio", price: "$299.00" }, 
    { id: 4, name: "Ergonomic Office Chair (Static)", category: "Furniture", price: "$349.95" }, 
    { id: 5, name: "USB-C Multi-Port Hub (Static)", category: "Accessories", price: "$59.99" } 
  ]; 
  return { 
    props: { 
      products: mockProducts, 
      generatedAt: new Date().toISOString() 
    } 
  }; 
}
