const products = [
    { 
        id: 1, 
        name: "Isolation Transformer", 
        img: "../../public/images/New folder/IS TRA.png",
        desc: "High-precision isolation transformer designed for medical and industrial electronics where safety and noise decoupling are paramount.",
        specs: {
            "Input Voltage": "110V / 230V AC",
            "Output Voltage": "110V / 230V AC",
            "Power Rating": "500VA - 5kVA",
            "Frequency": "50/60 Hz",
            "Efficiency": "> 96%",
            "Insulation Class": "Class F / H"
        }
    },
    { 
        id: 2, 
        name: "7200 Series Toroidal", 
        img: "../../public/images/New folder/7200 TRA.png",
        desc: "Optimized for high-efficiency power distribution with minimal magnetic leakage and compact form factor.",
        specs: {
            "Power Range": "100VA - 2kVA",
            "Secondary Voltage": "Customized",
            "No-Load Loss": "Minimal (< 1W)",
            "Mounting": "Center Bolt",
            "Standards": "CE / UL / RoHS",
            "Operating Temp": "-10°C to +45°C"
        }
    },
    { 
        id: 3, 
        name: "SD Type Transformer", 
        img: "../../public/images/New folder/SD TRA.png",
        desc: "Ruggedized standard design for general purpose industrial control circuits and automation systems.",
        specs: {
            "Type": "Multi-tap Input",
            "Voltage Regulation": "< 5%",
            "Dielectric Strength": "4kV / 1 min",
            "Cooling": "Natural Air",
            "Protection": "Internal Thermal Fuse",
            "Weight": "Varies by VA"
        }
    },
    { 
        id: 4, 
        name: "High Frequency Inductor", 
        img: "../../public/images/New folder/high frequency.png",
        desc: "Low-loss ferrite core inductor for high-frequency switching power supplies and RF applications.",
        specs: {
            "Inductance": "10µH - 100mH",
            "Current Rating": "Up to 50A",
            "Core Material": "Ferrite / Nanocrystalline",
            "Frequency Range": "10kHz - 1MHz",
            "Q-Factor": "High",
            "Termination": "Leaded / Surface Mount"
        }
    },
    { 
        id: 5, 
        name: "Step-Up Transformer", 
        img: "../../public/images/New folder/IMG_9844.png",
        specs: {
            "Input": "230V AC",
            "Output": "400V / 440V AC",
            "Phase": "Single Phase",
            "Termination": "Terminal Block",
            "Enclosure": "IP20 / IP54 Optional"
        }
    },
    { 
        id: 6, 
        name: "Control Transformer", 
        img: "../../public/images/New folder/IMG_9860.png",
        specs: {
            "Primary": "415V / 240V",
            "Secondary": "110V / 24V",
            "Class": "Industrial Grade",
            "Noise Level": "< 30dB",
            "Winding": "Copper (99.9% pure)"
        }
    },
    { 
        id: 7, 
        name: "Heavy Duty Inductor", 
        img: "../../public/images/New folder/INDUCTOR.png",
        specs: {
            "Application": "Line Filtering",
            "Core Type": "Silicon Steel",
            "Saturation Current": "High",
            "DCR": "Calculated for Efficiency",
            "Build": "Open Type"
        }
    },
    { 
        id: 8, 
        name: "Pulse Transformer", 
        img: "../../public/images/New folder/IMG_9864.png",
        specs: {
            "Rise Time": "Nanoseconds",
            "Isolation": "3kV AC",
            "Et Products": "High",
            "Package": "Encapsulated",
            "Common Mode": "High Rejection"
        }
    },
    { 
        id: 9, 
        name: "Power Supply Unit", 
        img: "../../public/images/New folder/POWERCARD.png",
        specs: {
            "Input Range": "Wide Range 85-264V",
            "DC Output": "12V / 24V Regulated",
            "Ripple & Noise": "< 50mV",
            "Efficiency": "DOE Level VI",
            "Dimensions": "Standard Rack Fit"
        }
    }
];

export default products;
