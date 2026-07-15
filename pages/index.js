import Link from 'next/link'; 

export default function Home() { 
  return ( 
    <div className="mainLayout"> 
      <header className="header"> 
        <nav className="nav"> 
          <Link href="/" className="logo">Fetch.Lab</Link> 
          <span className="strategyBadge badgeSSR">Topic 8 Basics</span> 
        </nav> 
      </header> 
      <main className="mainContent"> 
        <section className="hero"> 
          <h1 className="title">Next.js Data Fetching Comparison</h1> 
          <p className="subtitle"> 
            Explore the three primary rendering and fetching architectures in Next.js Pages Router side-by-side. 
          </p> 
        </section> 
        <div className="grid"> 
          {/* Card 1: Client-Side Fetching */} 
          <div className="card"> 
            <div className="cardHeader"> 
              <h3>Client-Side CSR</h3> 
              <span className="strategyBadge badgeCSR">Client-Side</span> 
            </div> 
            <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '16px' }}> 
              Fetches data on the browser using standard hooks. Ideal for dynamic dashboards. 
            </p> 
            <div className="metaSection"> 
              <p>Trigger: <span className="metaHighlight">Browser Mount</span></p> 
              <p>SEO Rating: <span className="metaHighlight" style={{ color: '#ef4444' }}>Low</span></p> 
            </div> 
            <Link href="/client-side" className="btn" style={{ marginTop: 'auto' }}> 
              Explore CSR 
            </Link> 
          </div> 

          {/* Card 2: Static Site Generation (SSG) */} 
          <div className="card"> 
            <div className="cardHeader"> 
              <h3>Static Site SSG</h3> 
              <span className="strategyBadge badgeSSG">Static props</span> 
            </div> 
            <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '16px' }}> 
              Pre-renders data during build time. Fastest response times via CDN cache. 
            </p> 
            <div className="metaSection"> 
              <p>Trigger: <span className="metaHighlight">npm run build</span></p> 
              <p>SEO Rating: <span className="metaHighlight" style={{ color: '#10b981' }}>Outstanding</span></p> 
            </div> 
            <Link href="/ssg" className="btn" style={{ marginTop: 'auto', background: 'linear-gradient(135deg, #0ea5e9, #0284c7)' }}> 
              Explore SSG 
            </Link> 
          </div> 

          {/* Card 3: Server-Side Rendering (SSR) */} 
          <div className="card"> 
            <div className="cardHeader"> 
              <h3>Server-Side SSR</h3> 
              <span className="strategyBadge badgeSSR">Server props</span> 
            </div> 
            <p className="subtitle" style={{ fontSize: '0.95rem', marginBottom: '16px' }}> 
              Compiles layouts dynamically on each request. Keeps listings always updated. 
            </p> 
            <div className="metaSection"> 
              <p>Trigger: <span className="metaHighlight">Client Request</span></p> 
              <p>SEO Rating: <span className="metaHighlight" style={{ color: '#10b981' }}>Excellent</span></p> 
            </div> 
            <Link href="/ssr" className="btn" style={{ marginTop: 'auto', background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}> 
              Explore SSR 
            </Link> 
          </div> 
        </div> 
      </main> 
      <footer className="footer"> 
        <p>© {new Date().getFullYear()} Fetch.Lab. Pages Router Data Fetching Tutorial.</p> 
      </footer> 
    </div> 
  ); 
}
