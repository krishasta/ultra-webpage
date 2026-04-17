const products = [
    {
        id: 1,
        name: "Isolation Transformer",
        category: "Transformers",
        img: "../../public/images/New folder/IS TRA.png",
        desc: "High-precision isolation transformer designed for medical and industrial electronics where safety and noise decoupling are paramount.",
        types: [
            { 
              name: "Medical Grade", 
              img: "../../public/images/New folder/IS TRA.png",
              desc: "Meets strict medical safety standards with ultra-low leakage current.",
              specs: { "Leakage Current": "< 100µA", "Isolation": "4kV", "Compliance": "IEC 60601-1" }
            },
            { 
              name: "Industrial Grade", 
              img: "../../public/images/New folder/SD TRA.png",
              desc: "Heavy-duty shielding for harsh industrial environments.",
              specs: { "Enclosure": "IP54", "Thermal Class": "H", "Overload": "150% for 60s" }
            },
            { 
              name: "Ultra-Isolation", 
              img: "../../public/images/New folder/IS TRA.png",
              desc: "Maximum noise attenuation for sensitive analytical equipment.",
              specs: { "CMRR": "120 dB", "Capacitance": "0.005 pF", "Shielding": "Multi-layer Copper" }
            }
        ],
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
        category: "Transformers",
        img: "../../public/images/New folder/7200 TRA.png",
        desc: "Optimized for high-efficiency power distribution with minimal magnetic leakage and compact form factor.",
        types: [
            { 
              name: "Standard 7200", 
              img: "../../public/images/New folder/7200 TRA.png",
              desc: "Standard high-efficiency performance for general power applications.",
              specs: { "Efficiency": "97%", "Mounting": "Potted Center" }
            },
            { 
              name: "7200-PRO", 
              img: "../../public/images/New folder/IMG_9844.png",
              desc: "Premium version with reduced footprint and enhanced dynamic regulation.",
              specs: { "Efficiency": "98.5%", "Mounting": "Din Rail / Flange" }
            }
        ],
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
        category: "Transformers",
        img: "../../public/images/New folder/SD TRA.png",
        desc: "Ruggedized standard design for general purpose industrial control circuits and automation systems.",
        types: [],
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
        category: "High Frequency",
        img: "../../public/images/New folder/high frequency.png",
        desc: "Low-loss ferrite core inductor for high-frequency switching power supplies and RF applications.",
        types: [
            { 
              name: "DIP Type", 
              img: "../../public/images/New folder/high frequency.png",
              desc: "Through-hole mounting for strong mechanical stability.",
              specs: { "Mounting": "Through-Hole", "Pin Pitch": "5.08mm" } 
            },
            { 
              name: "SMD Type", 
              img: "../../public/images/New folder/INDUCTOR.png",
              desc: "Surface mount design for high-density, automated PCB assembly.",
              specs: { "Mounting": "Surface Mount", "Profile": "Low Profile < 4mm" }
            }
        ],
        specs: {
            "Inductance": "10µH - 100mH",
            "Current Rating": "Up to 50A",
            "Core Material": "Ferrite / Nanocrystalline",
            "Frequency Range": "10kHz - 1MHz",
            "Q-Factor": "High",
            "Termination": "Leaded / Surface Mount"
        }
    },
    // { 
    //     id: 5, 
    //     name: "Step-Up Transformer", 
    //     category: "Transformers",
    //     img: "../../public/images/New folder/IMG_9844.png",
    //     specs: {
    //         "Input": "230V AC",
    //         "Output": "400V / 440V AC",
    //         "Phase": "Single Phase",
    //         "Termination": "Terminal Block",
    //         "Enclosure": "IP20 / IP54 Optional"
    //     }
    // },
    {
        id: 6,
        name: "Control Transformer",
        category: "Transformers",
        img: "../../public/images/New folder/IMG_9860.png",
        types: [],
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
        category: "High Frequency",
        img: "../../public/images/New folder/INDUCTOR.png",
        types: [],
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
        category: "Transformers",
        img: "../../public/images/New folder/IMG_9864.png",
        types: [],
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
        category: "Connectors",
        img: "../../public/images/New folder/POWERCARD.png",
        types: [
            { 
              name: "12V Version", 
              img: "../../public/images/New folder/POWERCARD.png",
              desc: "Standard 12V output for logic and general electronics.",
              specs: { "Output": "12V DC, 5A", "Ripple": "30mV p-p" }
            },
            { 
              name: "24V Version", 
              img: "../../public/images/New folder/POWERCARD.png",
              desc: "Industrial 24V bus output for PLC and automation.",
              specs: { "Output": "24V DC, 2.5A", "Ripple": "40mV p-p" }
            },
            { 
              name: "Dual Output", 
              img: "../../public/images/New folder/POWERCARD.png",
              desc: "Asymmetric +/- 15V output for operational amplifiers.",
              specs: { "Output": "+15V/-15V DC", "Tracking": "< 1%" }
            }
        ],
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
