import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// SITE INFO ===========================
const SITE = {
  name: "Conservation Organization",
  slogan: "Protecting Nature & Empowering Communities",
  description: "Grassroots conservation initiatives protecting natural habitats and supporting local communities.",
  location: {
    name: "Sample Conservation Area",
    coords: [-2.0725, 32.9078]  // Example: Lamadi, Tanzania
  },
  orgEmail: "your@email.org",
  address: "123 Rural Rd, City, Country"
};

// SERVICES ============================
const services = [
  {
    id: 'habitat',
    icon: '🌳',
    title: 'Habitat Restoration',
    description: 'Native tree planting, wetland revitalization, and ecosystem repair for wildlife and people.'
  },
  {
    id: 'community',
    icon: '🧑‍🌾',
    title: 'Community Engagement',
    description: 'Involving communities in stewardship, training, and sustainable resource use.'
  },
  {
    id: 'water',
    icon: '💧',
    title: 'Water Protection',
    description: 'Watershed management, clean-ups, and pollution mitigation from source to river and lake.'
  },
  {
    id: 'species',
    icon: '🦋',
    title: 'Biodiversity Monitoring',
    description: 'Protecting threatened species through research, data collection, and local involvement.'
  },
  {
    id: 'education',
    icon: '📚',
    title: 'Education & Youth',
    description: 'Nature clubs, eco-literacy, and environmental leadership for the next generation.'
  },
  {
    id: 'climate',
    icon: '🌱',
    title: 'Climate Action',
    description: 'Climate-resilient agriculture, reforestation, and nature-based solutions to adapt and mitigate.'
  }
];

// PROJECTS =============================
const projects = [
  {
    id: 1, 
    title: 'Wetland Revitalization Initiative',
    timeframe: '2025-2026',
    summary: 'Restoring 15 hectares of critical wetland with community involvement, aimed at improving water quality and biodiversity.'
  },
  {
    id: 2, 
    title: 'Youth Conservation Leadership Program',
    timeframe: '2025',
    summary: 'Training 40+ local youth leaders in conservation basics and project management for their communities.'
  },
  {
    id: 3, 
    title: 'Biodiversity Watch Patrols',
    timeframe: 'Ongoing',
    summary: 'Community data-gathering on flora & fauna, reporting poaching, and ecosystem threats in protected zones.'
  }
];

// VOLUNTEER / GET INVOLVED ============
const involvement = [
  "Join tree planting and habitat restoration days",
  "Support clean-ups, outreach, and school eco-clubs",
  "Participate in biodiversity walks and citizen science",
  "Donate to fund our projects or provide materials",
  "Volunteer professional skills (media, IT, research)",
];

// IMAGES ==============================
const HERO_IMG = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80";
const ABOUT_IMG = "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80";

// MAIN COMPONENTS =====================

function Header() {
  return (
    <header>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems:'center', padding:'1em 1.5em', maxWidth: 1140, margin:'auto'}}>
        <h1 style={{margin:0, fontSize: '1.15em', letterSpacing:'2px'}}>{SITE.name}</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#getinvolved">Get Involved</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="section hero" id="home" style={{alignItems:'center'}}>
      <div className="hero-content">
        <h2 style={{fontSize:'2.3em', fontWeight:700, margin:'0 0 .5em 0', color:'#234236'}}>{SITE.slogan}</h2>
        <p style={{marginBottom:'1.2em', color:'#273c2c', fontSize:'1.15em'}}>{SITE.description}</p>
        <div style={{marginBottom: 12}}>
          <a href="#getinvolved" className="btn" style={{marginRight:12}}>Get Involved</a>
          <a href="#projects" className="btn" style={{background:'#2563eb'}}>See Projects</a>
        </div>
      </div>
      <div className="hero-image">
        <img src={HERO_IMG} alt="Conservation Landscape" loading="lazy" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section" id="about">
      <div style={{display:'flex', flexWrap:'wrap', gap: '2em', alignItems:'center'}}>
        <div style={{flex:'1 1 320px'}}>
          <h3 style={{fontSize:'1.6em', marginBottom:8, color:'#206030'}}>About Us</h3>
          <p>
            <b>{SITE.name}</b> is dedicated to conserving natural habitats and improving community livelihoods through practical, local-led conservation, restoration, and eco-education. Our focus is on long-term stewardship, climate action, and maintaining the beauty and function of ecosystems for future generations.
          </p>
        </div>
        <div style={{flex:'1 1 260px', minWidth:'200px', marginLeft: 'auto'}}>
          <img src={ABOUT_IMG} style={{width:'100%', borderRadius:7}} alt="River landscape" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section" id="services">
      <h3 style={{fontSize:'1.6em', marginBottom:16, color:'#206030'}}>Our Services</h3>
      <div className="cards">
        {services.map(s => (
          <div className="card" key={s.id}>
            <span className="card-icon">{s.icon}</span>
            <div>
              <b style={{fontSize:'1.12em'}}>{s.title}</b>
              <div style={{fontSize:'.99em', color:'#185028', marginTop:4}}>{s.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <h3 style={{fontSize:'1.6em', marginBottom:16, color:'#206030'}}>Featured Projects</h3>
      <div className="projects-list">
        {projects.map(p => (
          <div key={p.id}>
            <div>
              <b style={{fontSize:'1.1em'}}>{p.title}</b>
              <div style={{fontSize:'.99em', color:'#234236', marginTop:3}}>{p.summary}</div>
            </div>
            <div style={{fontSize:'.93em', color:'#35ae69', fontWeight:600}}>{p.timeframe}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="section" style={{padding: '1.6em 1em 1.6em 1em', background: '#e6f7fa', marginBottom:'2.5em'}}>
      <h3 style={{fontSize:'1.3em', marginBottom:8, color:'#206030'}}>Where We Work</h3>
      <p style={{marginBottom:10, color:'#234236'}}>{SITE.location.name || "Conservation Area"}</p>
      <MapContainer center={SITE.location.coords} zoom={12} scrollWheelZoom={false} style={{height: 320, width:'100%', borderRadius:7}}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={SITE.location.coords}>
          <Popup>
            {SITE.location.name || "Conservation Area"}<br/>
            {SITE.address}
          </Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}

function GetInvolved() {
  return (
    <section className="section" id="getinvolved">
      <h3 style={{fontSize:'1.6em', marginBottom:10, color:'#206030'}}>Get Involved</h3>
      <ul style={{margin:'1em 0 1.5em 1.3em', fontSize:'1.11em', color:'#295820'}}>
        {involvement.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
      <a href="#contact" className="btn">Contact Us</a>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <h3 style={{fontSize:'1.6em', marginBottom:6, color:'#206030'}}>Contact</h3>
      <div style={{margin:'1.2em 0', fontSize:'1.07em'}}>
        <b>Email:</b> <a href={`mailto:${SITE.orgEmail}`} style={{color:'#16a34a'}}>{SITE.orgEmail}</a><br/>
        <b>Address:</b> {SITE.address}
      </div>
      <div>
        <b>Follow us:</b>
        <a href="#" style={{marginLeft:12, color:'#2563eb'}}>Facebook</a>
        <a href="#" style={{marginLeft:12, color:'#2563eb'}}>Instagram</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      &copy; {new Date().getFullYear()} {SITE.name} &middot; All rights reserved.
    </footer>
  );
}

// MAIN APP ===================
export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <MapSection />
      <GetInvolved />
      <Contact />
      <Footer />
    </>
  );
}