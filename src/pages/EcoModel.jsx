import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Leaf, Battery, Zap, MapPin, DollarSign, Award,
    TrendingDown, Globe, Users, Target, BookOpen, Trophy,
    Wind, Droplet, Sun, TreePine, Recycle, Clock
} from "lucide-react";
import "../styles/eco-model.css";

function EcoModel() {
    const [co2Saved, setCo2Saved] = useState(12547);
    const [treeCount, setTreeCount] = useState(627);
    const [batteryLevel, setBatteryLevel] = useState(85);
    const [selectedCharger, setSelectedCharger] = useState("dc-fast");
    const [drivingMode, setDrivingMode] = useState("eco");
    const [activeTab, setActiveTab] = useState("battery");
    const [rangeSlider, setRangeSlider] = useState({
        temperature: 20,
        terrain: 50,
        style: 30
    });
    const [costCompare, setCostCompare] = useState({
        annualMiles: 12000,
        fuelPrice: 4.5,
        electricRate: 0.13
    });
    const [activeChallenge, setActiveChallenge] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    const heroTaglines = [
        "Drive the Future. Protect the Planet.",
        "Zero Emissions. Infinite Possibilities.",
        "Sustainable Mobility Starts Here.",
        "Clean Energy. Pure Performance."
    ];

    const [currentTagline, setCurrentTagline] = useState(0);

    useEffect(() => {
        setIsVisible(true);

        // Animate CO2 counter
        const co2Interval = setInterval(() => {
            setCo2Saved(prev => prev + Math.floor(Math.random() * 5));
        }, 3000);

        // Rotate taglines
        const taglineInterval = setInterval(() => {
            setCurrentTagline(prev => (prev + 1) % heroTaglines.length);
        }, 4000);

        return () => {
            clearInterval(co2Interval);
            clearInterval(taglineInterval);
        };
    }, []);

    const chargerTypes = [
        { id: "level-1", name: "Level 1 (120V)", time: "24-40 hours", power: "1.4 kW" },
        { id: "level-2", name: "Level 2 (240V)", time: "6-8 hours", power: "7.2 kW" },
        { id: "dc-fast", name: "DC Fast Charge", time: "25-35 minutes", power: "150 kW" },
        { id: "ultra-fast", name: "Ultra Fast", time: "15-20 minutes", power: "350 kW" }
    ];

    const ecoMaterials = [
        { name: "Vegan Leather", eco: 95, image: "🌿", desc: "Animal-free, sustainably sourced" },
        { name: "Recycled Plastics", eco: 92, image: "♻️", desc: "Ocean-bound plastic reclaimed" },
        { name: "Bamboo Accents", eco: 98, image: "🎋", desc: "Rapidly renewable resource" },
        { name: "Cork Flooring", eco: 90, image: "🌳", desc: "Harvested without harming trees" }
    ];

    const sustainabilityScore = {
        overall: 94,
        emissions: 98,
        efficiency: 92,
        materials: 96,
        manufacturing: 89,
        recyclability: 93,
        water: 91,
        noise: 100
    };

    const testimonials = [
        {
            name: "Sarah Chen",
            location: "California, USA",
            savings: "$4,200/year",
            co2: "3.2 tons",
            quote: "Switching to electric was the best decision. My daily commute is now guilt-free and my wallet thanks me every month.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
        },
        {
            name: "Marcus Weber",
            location: "Berlin, Germany",
            savings: "€3,800/year",
            co2: "2.8 tons",
            quote: "The regenerative braking alone has changed how I drive. I feel connected to the car's efficiency in a whole new way.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
        },
        {
            name: "Aisha Patel",
            location: "London, UK",
            savings: "£3,500/year",
            co2: "3.5 tons",
            quote: "I love knowing that every mile I drive helps the environment. Plus, the instant torque is addictive!",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80"
        }
    ];

    const ecoChallenges = [
        { id: 1, name: "Eco Driver", target: "Drive 100 miles in Eco mode", reward: "500 points", progress: 67 },
        { id: 2, name: "Charge Smart", target: "Use off-peak charging 7 times", reward: "300 points", progress: 42 },
        { id: 3, name: "Zero Waste Week", target: "7 days emission-free driving", reward: "1000 points", progress: 85 }
    ];

    const calculateRange = () => {
        const baseRange = 350;
        const tempFactor = 1 - Math.abs(rangeSlider.temperature - 20) / 200;
        const terrainFactor = 1 - rangeSlider.terrain / 200;
        const styleFactor = 1 - rangeSlider.style / 150;
        return Math.round(baseRange * tempFactor * terrainFactor * styleFactor);
    };

    const calculateSavings = () => {
        const gasVehicle = (costCompare.annualMiles / 25) * costCompare.fuelPrice;
        const electricVehicle = (costCompare.annualMiles / 3.5) * costCompare.electricRate;
        const maintenance = 800; // Average annual maintenance savings
        return {
            annual: Math.round(gasVehicle - electricVehicle + maintenance),
            monthly: Math.round((gasVehicle - electricVehicle + maintenance) / 12),
            fiveYear: Math.round((gasVehicle - electricVehicle + maintenance) * 5)
        };
    };

    const savings = calculateSavings();
    const estimatedRange = calculateRange();

    return (
        <div className={`eco-model-page ${isVisible ? 'visible' : ''}`}>
            {/* Hero Section */}
            <section className="eco-hero">
                <div className="eco-hero-video">
                    <img
                        src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1800&q=80"
                        alt="Electric vehicle in nature"
                    />
                    <div className="eco-hero-overlay">
                        <motion.div
                            className="floating-leaves"
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            <Leaf className="leaf leaf-1" />
                            <Leaf className="leaf leaf-2" />
                            <Leaf className="leaf leaf-3" />
                        </motion.div>
                    </div>
                </div>

                <div className="eco-hero-content container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="eco-badge">
                            <Leaf size={24} />
                            <span>100% Electric • Zero Emissions</span>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.h1
                                key={currentTagline}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="eco-hero-title"
                            >
                                {heroTaglines[currentTagline]}
                            </motion.h1>
                        </AnimatePresence>

                        <p className="eco-hero-description">
                            Experience the future of sustainable mobility. Every journey reduces your carbon footprint
                            while delivering exhilarating performance and cutting-edge technology.
                        </p>

                        <div className="eco-stats-live">
                            <div className="stat-live">
                                <TrendingDown size={32} />
                                <div>
                                    <strong>{co2Saved.toLocaleString()} kg</strong>
                                    <span>CO₂ Saved Today</span>
                                </div>
                            </div>
                            <div className="stat-live">
                                <TreePine size={32} />
                                <div>
                                    <strong>{treeCount}</strong>
                                    <span>Trees Planted</span>
                                </div>
                            </div>
                            <div className="stat-live">
                                <Zap size={32} />
                                <div>
                                    <strong>350 mi</strong>
                                    <span>Max Range</span>
                                </div>
                            </div>
                        </div>

                        <div className="hero-actions">
                            <button className="primary-btn">Configure Your EV</button>
                            <button className="secondary-btn">Calculate Savings</button>
                        </div>
                    </motion.div>
                </div>

                <div className="scroll-indicator">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        ↓ Explore Sustainability
                    </motion.div>
                </div>
            </section>

            {/* Range & Charging Dashboard */}
            <section className="range-dashboard">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Range & Charging</p>
                        <h2>Plan Your Journey with Confidence</h2>
                    </div>

                    <div className="dashboard-layout">
                        <div className="range-calculator">
                            <div className="battery-visual">
                                <div className="battery-container">
                                    <motion.div
                                        className="battery-fill"
                                        animate={{ height: `${batteryLevel}%` }}
                                        transition={{ duration: 0.5 }}
                                    />
                                    <Battery className="battery-icon" size={80} />
                                    <span className="battery-percentage">{batteryLevel}%</span>
                                </div>
                                <div className="range-display">
                                    <strong>{estimatedRange} mi</strong>
                                    <span>Estimated Range</span>
                                </div>
                            </div>

                            <div className="range-factors">
                                <div className="factor-control">
                                    <label>
                                        <span>Temperature</span>
                                        <strong>{rangeSlider.temperature}°C</strong>
                                    </label>
                                    <input
                                        type="range"
                                        min="-10"
                                        max="40"
                                        value={rangeSlider.temperature}
                                        onChange={(e) => setRangeSlider({ ...rangeSlider, temperature: Number(e.target.value) })}
                                    />
                                </div>

                                <div className="factor-control">
                                    <label>
                                        <span>Terrain Difficulty</span>
                                        <strong>{rangeSlider.terrain}%</strong>
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={rangeSlider.terrain}
                                        onChange={(e) => setRangeSlider({ ...rangeSlider, terrain: Number(e.target.value) })}
                                    />
                                </div>

                                <div className="factor-control">
                                    <label>
                                        <span>Driving Aggressiveness</span>
                                        <strong>{rangeSlider.style}%</strong>
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={rangeSlider.style}
                                        onChange={(e) => setRangeSlider({ ...rangeSlider, style: Number(e.target.value) })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="charging-info">
                            <h3>Charging Options</h3>
                            <div className="charger-grid">
                                {chargerTypes.map(charger => (
                                    <div
                                        key={charger.id}
                                        className={`charger-card ${selectedCharger === charger.id ? 'active' : ''}`}
                                        onClick={() => setSelectedCharger(charger.id)}
                                    >
                                        <Zap size={24} />
                                        <h4>{charger.name}</h4>
                                        <div className="charger-details">
                                            <span><Clock size={16} /> {charger.time}</span>
                                            <span><Zap size={16} /> {charger.power}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="charging-network">
                                <MapPin size={20} />
                                <div>
                                    <strong>45,000+ Charging Stations</strong>
                                    <p>Find nearby stations with our integrated charging network</p>
                                </div>
                                <button className="text-btn">View Map →</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Battery Technology */}
            <section className="battery-tech">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Advanced Technology</p>
                        <h2>Next-Generation Battery Innovation</h2>
                    </div>

                    <div className="tech-tabs">
                        {['battery', 'thermal', 'regenerative'].map(tab => (
                            <button
                                key={tab}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'battery' && (
                            <motion.div
                                key="battery"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="tech-content"
                            >
                                <div className="tech-visual">
                                    <img src="https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?w=800&q=80" alt="Battery technology" />
                                    <div className="tech-hotspots">
                                        <div className="hotspot" style={{ top: '30%', left: '20%' }}>
                                            <div className="hotspot-dot"></div>
                                            <div className="hotspot-info">
                                                <strong>Cell Chemistry</strong>
                                                <p>Advanced lithium-ion with improved energy density</p>
                                            </div>
                                        </div>
                                        <div className="hotspot" style={{ top: '60%', left: '70%' }}>
                                            <div className="hotspot-dot"></div>
                                            <div className="hotspot-info">
                                                <strong>Cooling System</strong>
                                                <p>Liquid thermal management for optimal performance</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="tech-specs">
                                    <div className="spec-item">
                                        <Battery size={32} />
                                        <div>
                                            <strong>100 kWh</strong>
                                            <span>Total Capacity</span>
                                        </div>
                                    </div>
                                    <div className="spec-item">
                                        <Zap size={32} />
                                        <div>
                                            <strong>260 Wh/kg</strong>
                                            <span>Energy Density</span>
                                        </div>
                                    </div>
                                    <div className="spec-item">
                                        <Award size={32} />
                                        <div>
                                            <strong>8 Years</strong>
                                            <span>Warranty</span>
                                        </div>
                                    </div>
                                    <div className="spec-item">
                                        <Recycle size={32} />
                                        <div>
                                            <strong>95%</strong>
                                            <span>Recyclable</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'thermal' && (
                            <motion.div
                                key="thermal"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="tech-content"
                            >
                                <div className="thermal-flow">
                                    <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80" alt="Thermal management" />
                                    <div className="flow-lines">
                                        <svg viewBox="0 0 800 400">
                                            <motion.path
                                                d="M 100 200 Q 250 100 400 200 T 700 200"
                                                stroke="#4caf50"
                                                strokeWidth="3"
                                                fill="none"
                                                initial={{ pathLength: 0 }}
                                                animate={{ pathLength: 1 }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div className="thermal-info">
                                    <h3>Intelligent Thermal Management</h3>
                                    <p>Advanced liquid cooling system maintains optimal battery temperature in all conditions, extending battery life and maximizing performance.</p>
                                    <ul>
                                        <li>Active cooling during fast charging</li>
                                        <li>Heating system for cold weather</li>
                                        <li>Predictive temperature control</li>
                                        <li>90% efficiency maintained across temps</li>
                                    </ul>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'regenerative' && (
                            <motion.div
                                key="regenerative"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="tech-content"
                            >
                                <div className="regen-modes">
                                    {['eco', 'normal', 'sport'].map(mode => (
                                        <div
                                            key={mode}
                                            className={`mode-card ${drivingMode === mode ? 'active' : ''}`}
                                            onClick={() => setDrivingMode(mode)}
                                        >
                                            <h4>{mode.toUpperCase()}</h4>
                                            <div className="regen-bar">
                                                <div className="regen-fill" style={{
                                                    width: mode === 'eco' ? '90%' : mode === 'normal' ? '60%' : '30%'
                                                }}></div>
                                            </div>
                                            <p>
                                                {mode === 'eco' ? 'Maximum energy recovery' :
                                                    mode === 'normal' ? 'Balanced regeneration' :
                                                        'Minimal regen for sportiness'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="regen-benefits">
                                    <div className="benefit">
                                        <Zap size={24} />
                                        <div>
                                            <strong>Up to 25%</strong>
                                            <span>Range Extension</span>
                                        </div>
                                    </div>
                                    <div className="benefit">
                                        <Target size={24} />
                                        <div>
                                            <strong>One-Pedal</strong>
                                            <span>Driving Mode</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Eco-Friendly Materials */}
            <section className="eco-materials">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Sustainable Materials</p>
                        <h2>Crafted with Care for the Planet</h2>
                    </div>

                    <div className="materials-grid">
                        {ecoMaterials.map((material, index) => (
                            <motion.div
                                key={material.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="material-card"
                            >
                                <div className="material-icon">{material.image}</div>
                                <h3>{material.name}</h3>
                                <p>{material.desc}</p>
                                <div className="eco-rating">
                                    <div className="rating-bar">
                                        <motion.div
                                            className="rating-fill"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${material.eco}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: index * 0.1 }}
                                        />
                                    </div>
                                    <span>{material.eco}% Eco-Friendly</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="materials-certifications">
                        <Award size={24} />
                        <span>Certified Sustainable • Carbon Neutral Manufacturing • 100% Recyclable</span>
                    </div>
                </div>
            </section>

            {/* Cost Savings Calculator */}
            <section className="cost-calculator">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Financial Benefits</p>
                        <h2>Calculate Your Savings</h2>
                    </div>

                    <div className="calculator-layout">
                        <div className="calculator-inputs">
                            <div className="input-group">
                                <label>Annual Miles Driven</label>
                                <input
                                    type="number"
                                    value={costCompare.annualMiles}
                                    onChange={(e) => setCostCompare({ ...costCompare, annualMiles: Number(e.target.value) })}
                                />
                            </div>

                            <div className="input-group">
                                <label>Gas Price (per gallon)</label>
                                <div className="input-with-icon">
                                    <DollarSign size={20} />
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={costCompare.fuelPrice}
                                        onChange={(e) => setCostCompare({ ...costCompare, fuelPrice: Number(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Electricity Rate (per kWh)</label>
                                <div className="input-with-icon">
                                    <DollarSign size={20} />
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={costCompare.electricRate}
                                        onChange={(e) => setCostCompare({ ...costCompare, electricRate: Number(e.target.value) })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="savings-display">
                            <div className="savings-card major">
                                <DollarSign size={40} />
                                <div>
                                    <strong>${savings.annual.toLocaleString()}</strong>
                                    <span>Annual Savings</span>
                                </div>
                            </div>

                            <div className="savings-breakdown">
                                <div className="breakdown-item">
                                    <span>Monthly Savings</span>
                                    <strong>${savings.monthly}</strong>
                                </div>
                                <div className="breakdown-item">
                                    <span>5-Year Savings</span>
                                    <strong>${savings.fiveYear.toLocaleString()}</strong>
                                </div>
                                <div className="breakdown-item">
                                    <span>Maintenance Savings</span>
                                    <strong>$800/year</strong>
                                </div>
                            </div>

                            <div className="savings-comparison">
                                <div className="comparison-bar">
                                    <div className="bar gas">
                                        <span>Gas Vehicle</span>
                                    </div>
                                    <div className="bar electric">
                                        <span>Electric Vehicle</span>
                                    </div>
                                </div>
                            </div>

                            <button className="primary-btn">Download Full Report</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sustainability Scorecard */}
            <section className="sustainability-scorecard">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Environmental Impact</p>
                        <h2>Sustainability Performance</h2>
                    </div>

                    <div className="scorecard-layout">
                        <div className="overall-score">
                            <motion.div
                                className="score-circle"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                            >
                                <svg viewBox="0 0 200 200">
                                    <circle cx="100" cy="100" r="90" stroke="rgba(183, 107, 67, 0.2)" strokeWidth="12" fill="none" />
                                    <motion.circle
                                        cx="100"
                                        cy="100"
                                        r="90"
                                        stroke="#4caf50"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray={2 * Math.PI * 90}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 90 }}
                                        whileInView={{ strokeDashoffset: 2 * Math.PI * 90 * (1 - sustainabilityScore.overall / 100) }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2 }}
                                    />
                                </svg>
                                <div className="score-value">
                                    <strong>{sustainabilityScore.overall}</strong>
                                    <span>Overall Score</span>
                                </div>
                            </motion.div>
                        </div>

                        <div className="score-categories">
                            {Object.entries(sustainabilityScore).filter(([key]) => key !== 'overall').map(([key, value], index) => (
                                <div key={key} className="category-score">
                                    <div className="category-header">
                                        <span>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                                        <strong>{value}%</strong>
                                    </div>
                                    <div className="category-bar">
                                        <motion.div
                                            className="category-fill"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${value}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: index * 0.1 }}
                                            style={{
                                                background: value >= 95 ? '#4caf50' : value >= 90 ? '#8bc34a' : '#cddc39'
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="certifications-row">
                        <div className="cert-badge">
                            <Award size={24} />
                            <span>Energy Star Certified</span>
                        </div>
                        <div className="cert-badge">
                            <Leaf size={24} />
                            <span>Carbon Trust Standard</span>
                        </div>
                        <div className="cert-badge">
                            <Globe size={24} />
                            <span>ISO 14001 Certified</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Owner Testimonials */}
            <section className="eco-testimonials">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Real Impact Stories</p>
                        <h2>Join Thousands of Happy EV Owners</h2>
                    </div>

                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="testimonial-card"
                            >
                                <div className="testimonial-header">
                                    <img src={testimonial.image} alt={testimonial.name} />
                                    <div>
                                        <strong>{testimonial.name}</strong>
                                        <span>{testimonial.location}</span>
                                    </div>
                                </div>

                                <p className="testimonial-quote">"{testimonial.quote}"</p>

                                <div className="testimonial-stats">
                                    <div className="stat">
                                        <DollarSign size={16} />
                                        <span>{testimonial.savings} saved</span>
                                    </div>
                                    <div className="stat">
                                        <TrendingDown size={16} />
                                        <span>{testimonial.co2} CO₂ reduced</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eco Challenges */}
            <section className="eco-challenges">
                <div className="container">
                    <div className="section-header">
                        <p className="eyebrow">Gamification</p>
                        <h2>Take the Green Challenge</h2>
                    </div>

                    <div className="challenges-grid">
                        {ecoChallenges.map((challenge) => (
                            <div key={challenge.id} className="challenge-card">
                                <div className="challenge-icon">
                                    <Trophy size={32} />
                                </div>
                                <h3>{challenge.name}</h3>
                                <p>{challenge.target}</p>
                                <div className="challenge-progress">
                                    <div className="progress-bar">
                                        <motion.div
                                            className="progress-fill"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${challenge.progress}%` }}
                                            viewport={{ once: true }}
                                        />
                                    </div>
                                    <span>{challenge.progress}% Complete</span>
                                </div>
                                <div className="challenge-reward">
                                    <Award size={16} />
                                    <span>{challenge.reward}</span>
                                </div>
                                <button
                                    className="primary-btn small"
                                    onClick={() => setActiveChallenge(challenge.id)}
                                >
                                    Join Challenge
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="leaderboard-preview">
                        <h3>🏆 Community Leaderboard</h3>
                        <div className="leaderboard-list">
                            <div className="leader-item">
                                <span className="rank">1</span>
                                <span className="name">EcoDriver_Pro</span>
                                <span className="points">12,450 pts</span>
                            </div>
                            <div className="leader-item">
                                <span className="rank">2</span>
                                <span className="name">GreenCommuter</span>
                                <span className="points">11,230 pts</span>
                            </div>
                            <div className="leader-item">
                                <span className="rank">3</span>
                                <span className="name">ZeroEmissions</span>
                                <span className="points">10,890 pts</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="eco-cta">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="cta-content"
                    >
                        <Leaf size={64} className="cta-icon" />
                        <h2>Ready to Drive the Change?</h2>
                        <p>Join the sustainable mobility revolution. Experience zero emissions without compromising on performance, luxury, or convenience.</p>
                        <div className="cta-actions">
                            <button className="primary-btn large">Configure Your EV</button>
                            <button className="secondary-btn large">Schedule Test Drive</button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default EcoModel;
