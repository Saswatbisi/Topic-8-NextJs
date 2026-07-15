import Link from 'next/link'; 

export default function ServerSide({ products, requestedAt }) { 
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
            <h2>Server-Side Rendering (SSR)</h2> 
            <span className="strategyBadge badgeSSR">Server Props</span> 
          </div> 
          <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '20px' }}> 
            This page was generated on the Node.js server dynamically on every client request using <code>getServerSideProps</code>. Refreshing this page forces the timestamp to update instantly. 
          </p> 
          <div className="metaSection"> 
            <p>Method: <code>getServerSideProps(context)</code></p> 
            <p>Page Requested At: <span className="metaHighlight">{new Date(requestedAt).toLocaleTimeString()}</span></p> 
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

export async function getServerSideProps() { 
  // Pre-define dynamic lists representing server database query calls 
  const mockProducts = [ 
    { id: 1, name: "UltraWide Monitor 34\" (Live)", category: "Electronics", price: "$449.99" }, 
    { id: 2, name: "Mechanical Gaming Keyboard (Live)", category: "Accessories", price: "$129.50" }, 
    { id: 3, name: "Wireless Headphones (Live)", category: "Audio", price: "$299.00" }, 
    { id: 4, name: "Ergonomic Office Chair (Live)", category: "Furniture", price: "$349.95" }, 
    { id: 5, name: "USB-C Multi-Port Hub (Live)", category: "Accessories", price: "$59.99" } 
  ]; 
  return { 
    props: { 
      products: mockProducts, 
      requestedAt: new Date().toISOString() 
    } 
  }; 
}
