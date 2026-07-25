import React, { useState } from 'react';
import { Sparkles, ShoppingBag } from 'lucide-react';
import './Pages.css';



const GardenPage: React.FC = () => {
  const [xp, setXp] = useState(1250);
  const [plants, setPlants] = useState<{ id: string, type: 'Sunflower' | 'Lavender' | 'Bonsai', position: number }[]>([]);

  // The grid is 7x5 (35 tiles). Index 17 is the center (avatar).
  const gridSize = 35;
  const avatarPos = 17;

  const buySeed = (type: 'Sunflower' | 'Lavender' | 'Bonsai', cost: number) => {
    if (xp >= cost) {
      // Find a random empty spot in the grid that is NOT the avatarPos
      const availableSpots = [];
      for (let i = 0; i < gridSize; i++) {
        if (i !== avatarPos && !plants.some(p => p.position === i)) {
          availableSpots.push(i);
        }
      }

      if (availableSpots.length > 0) {
        const randomPos = availableSpots[Math.floor(Math.random() * availableSpots.length)];
        setXp(xp - cost);
        setPlants([...plants, { id: Date.now().toString(), type, position: randomPos }]);
      } else {
        alert("Your garden plot is full! Harvest plants to make room.");
      }
    } else {
      alert("Not enough XP!");
    }
  };

  const harvestPlants = () => {
    if (plants.length === 0) return;
    
    // Calculate reward (e.g., 20% profit on seeds)
    let reward = 0;
    plants.forEach(p => {
      if (p.type === 'Sunflower') reward += Math.floor(50 * 1.2);
      if (p.type === 'Lavender') reward += Math.floor(80 * 1.2);
      if (p.type === 'Bonsai') reward += Math.floor(150 * 1.2);
    });

    setXp(xp + reward);
    setPlants([]);
    alert(`Harvested successfully! Earned ${reward} XP.`);
  };



  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Virtual Garden</h1>
        <div className="page-actions">
          <div className="xp-badge" style={{ backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold' }}>
            {xp} XP
          </div>
          <button className="btn-primary" onClick={harvestPlants} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} /> Harvest Plants
          </button>
        </div>
      </div>

      <div className="garden-dashboard">
        <div className="garden-pixel-container">
          <div className="garden-pixel-grid">
            {Array.from({ length: gridSize }).map((_, index) => {
              if (index === avatarPos) {
                return (
                  <div key="avatar" className="grid-cell">
                    <img src="/assets/character_sprite.png" className="pixel-avatar" alt="character" />
                  </div>
                );
              }
              const plant = plants.find(p => p.position === index);
              const renderPlant = (type: 'Sunflower' | 'Lavender' | 'Bonsai') => {
                switch (type) {
                  case 'Sunflower':
                    return <div className="pixel-plant sunflower" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', animation: 'pulse 2s infinite ease-in-out' }}>🌻</div>;
                  case 'Lavender':
                    return <div className="pixel-plant lavender" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', animation: 'pulse 2s infinite ease-in-out' }}>🪻</div>;
                  case 'Bonsai':
                    return <div className="pixel-plant bonsai" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', animation: 'pulse 2s infinite ease-in-out' }}>🪴</div>;
                  default:
                    return <div className="pixel-plant">🌱</div>;
                }
              };
              return (
                <div key={index} className="grid-cell">
                  {plant && renderPlant(plant.type)}
                </div>
              );
            })}
          </div>
          {plants.length === 0 && (
            <div className="garden-overlay-text">
              Buy seeds to start planting!
            </div>
          )}
        </div>

        <div className="garden-shop">
          <div className="column-header">
            <h3><ShoppingBag size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Seed Shop</h3>
          </div>
          <div className="shop-items">
            <div className="shop-item">
              <span>Sunflower Seed</span>
              <button className="btn-primary" onClick={() => buySeed('Sunflower', 50)} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>Buy (50 XP)</button>
            </div>
            <div className="shop-item">
              <span>Lavender Seed</span>
              <button className="btn-primary" onClick={() => buySeed('Lavender', 80)} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>Buy (80 XP)</button>
            </div>
            <div className="shop-item">
              <span>Bonsai Seed</span>
              <button className="btn-primary" onClick={() => buySeed('Bonsai', 150)} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>Buy (150 XP)</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GardenPage;
