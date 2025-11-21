'use client';

import { useState } from 'react';

const hotels = [
  {
    id: 1,
    name: "Soma Bay Grand Residence",
    year: 2024,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%234A90E2' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3ESoma Bay Grand%3C/text%3E%3C/svg%3E",
    distance: "45 km from Hurghada Airport",
    beachType: "Private pristine beach",
    reefAccess: "House reef 20m from shore",
    features: [
      "Opened January 2024",
      "600m private beach",
      "Direct house reef access",
      "Marine biology center",
      "Professional dive center",
      "Coral restoration program"
    ],
    coralHighlight: "Untouched coral garden with over 200 species of coral and marine life. Daily snorkeling tours included. The house reef is considered one of the best preserved in the Red Sea."
  },
  {
    id: 2,
    name: "Makadi Bay Sapphire Resort",
    year: 2023,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%2326C6DA' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3EMakadi Sapphire%3C/text%3E%3C/svg%3E",
    distance: "30 km south of Hurghada",
    beachType: "Blue Flag certified beach",
    reefAccess: "Reef accessible from jetty",
    features: [
      "Opened December 2023",
      "800m Blue Flag beach",
      "Protected marine sanctuary",
      "PADI 5-star dive center",
      "Underwater photography tours",
      "Glass-bottom boat excursions"
    ],
    coralHighlight: "Award-winning reef protection program. Featuring vibrant soft corals, sea turtles, and dolphins. The resort's 400m jetty provides easy access to deeper reef sections with minimal environmental impact."
  },
  {
    id: 3,
    name: "Sahl Hasheesh Pearl",
    year: 2023,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23AB47BC' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3ESahl Hasheesh Pearl%3C/text%3E%3C/svg%3E",
    distance: "18 km south of Hurghada",
    beachType: "Crescent-shaped lagoon beach",
    reefAccess: "Shallow reef 15m from shore",
    features: [
      "Opened September 2023",
      "1km pristine sandy beach",
      "Crystal-clear lagoon",
      "Family-friendly reef access",
      "Snorkeling equipment included",
      "Marine education program"
    ],
    coralHighlight: "Perfect for beginners and families. Shallow coral gardens 1-3m deep, teeming with colorful fish. The protected bay creates calm conditions year-round. Certified eco-resort with active coral planting initiatives."
  },
  {
    id: 4,
    name: "El Gouna Coral Heights",
    year: 2024,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23EF5350' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3EEl Gouna Coral%3C/text%3E%3C/svg%3E",
    distance: "25 km north of Hurghada",
    beachType: "Private marina beach",
    reefAccess: "Boat access to pristine reefs",
    features: [
      "Opened March 2024",
      "Modern eco-luxury design",
      "Private yacht to reef sites",
      "3 dive boats included",
      "Red Sea research partnership",
      "Daily reef expeditions"
    ],
    coralHighlight: "Access to multiple untouched reef sites including Abu Ramada and Gota Abu Ramada. Daily boat trips to world-class dive sites. Partnership with Red Sea Marine Research Institute for guided educational tours."
  },
  {
    id: 5,
    name: "Magawish Bay Emerald",
    year: 2023,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%2366BB6A' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle'%3EMagawish Emerald%3C/text%3E%3C/svg%3E",
    distance: "5 km from Hurghada center",
    beachType: "Sandy beach with reef access",
    reefAccess: "200m swimming to house reef",
    features: [
      "Opened November 2023",
      "700m private beach",
      "Natural bay protection",
      "On-site marine biologist",
      "Reef monitoring program",
      "Night snorkeling tours"
    ],
    coralHighlight: "Exceptional biodiversity with documented 180+ coral species. The house reef features a natural coral amphitheater at 8m depth. Special night diving program to observe nocturnal marine life and coral spawning events."
  }
];

export default function Home() {
  const [selectedHotel, setSelectedHotel] = useState<number | null>(null);

  return (
    <div className="container">
      <header className="header">
        <h1>🏖️ Hurghada's Newest 5-Star Beach Hotels</h1>
        <p>Discover luxury resorts with pristine beaches and live coral reefs</p>
      </header>

      <div className="hotels-grid">
        {hotels.map((hotel) => (
          <div
            key={hotel.id}
            className="hotel-card"
            onClick={() => setSelectedHotel(selectedHotel === hotel.id ? null : hotel.id)}
          >
            <img
              src={hotel.image}
              alt={hotel.name}
              className="hotel-image"
            />
            <div className="hotel-content">
              <div className="hotel-header">
                <h2 className="hotel-name">{hotel.name}</h2>
                <span className="year-badge">{hotel.year}</span>
              </div>

              <div className="stars">★★★★★</div>

              <ul className="features">
                <li><span className="icon">📍</span>{hotel.distance}</li>
                <li><span className="icon">🏖️</span>{hotel.beachType}</li>
                <li><span className="icon">🐠</span>{hotel.reefAccess}</li>
              </ul>

              {selectedHotel === hotel.id && (
                <>
                  <ul className="features" style={{ marginTop: '15px' }}>
                    {hotel.features.map((feature, idx) => (
                      <li key={idx}><span className="icon">✓</span>{feature}</li>
                    ))}
                  </ul>

                  <div className="highlight">
                    <h3>🪸 Coral Reef Highlights</h3>
                    <p>{hotel.coralHighlight}</p>
                  </div>
                </>
              )}

              <button className="cta-button">
                {selectedHotel === hotel.id ? 'Show Less' : 'View Details'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>All hotels feature world-class diving facilities and coral reef conservation programs</p>
        <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
          🌊 Red Sea · Egypt · Best Coral Reefs in the Mediterranean Region
        </p>
      </footer>
    </div>
  );
}
