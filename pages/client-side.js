import { useState, useEffect } from 'react'; 
import Link from 'next/link'; 

export default function ClientSide() { 
  const [data, setData] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const [refetchIndex, setRefetchIndex] = useState(0); 

  useEffect(() => { 
    setLoading(true); 
    fetch('/api/products') 
      .then((res) => res.json()) 
      .then((resData) => { 
        setData(resData); 
        setLoading(false); 
      }); 
  }, [refetchIndex]); 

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
            <h2>Client-Side Data Fetching</h2> 
            <span className="strategyBadge badgeCSR">Client-Side (CSR)</span> 
          </div> 
          <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '20px' }}> 
            Data is fetched inside a React <code>useEffect</code> block. Triggering a refetch updates the client view dynamically without refreshing the page. 
          </p> 
          <button className="btn btnRefetch" onClick={() => setRefetchIndex(prev => prev + 1)}> 
            Refetch Client Data 
          </button> 
          <div className="metaSection"> 
            <p>API Endpoint: <code>/api/products</code></p> 
            <p>Served At: <span className="metaHighlight">{data ? new Date(data.servedAt).toLocaleTimeString() : 'Fetching...'}</span></p> 
          </div> 
          {loading ? ( 
            <div className="skeletonList"> 
              <div className="skeletonItem"></div> 
              <div className="skeletonItem"></div> 
              <div className="skeletonItem"></div> 
            </div> 
          ) : ( 
            <div className="productList"> 
              {data && data.products.map(product => ( 
                <div key={product.id} className="productItem"> 
                  <div className="productInfo"> 
                    <h4>{product.name}</h4> 
                    <p>{product.category}</p> 
                  </div> 
                  <div className="productPrice">{product.price}</div> 
                </div> 
              ))} 
            </div> 
          )} 
        </div> 
      </main> 
    </div> 
  ); 
}
