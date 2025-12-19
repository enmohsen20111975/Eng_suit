// Engineering Standards and Material Database
var EngineeringStandards = {
    // Wire sizes and ampacity tables
    wireData: {
        AWG: {
            // American Wire Gauge (NEC Table 310.16)
            sizes: [
                { awg: 14, mm2: 2.08, copper75C: 20, copper90C: 25, aluminum75C: null, aluminum90C: null },
                { awg: 12, mm2: 3.31, copper75C: 25, copper90C: 30, aluminum75C: 20, aluminum90C: 25 },
                { awg: 10, mm2: 5.26, copper75C: 35, copper90C: 40, aluminum75C: 30, aluminum90C: 35 },
                { awg: 8, mm2: 8.37, copper75C: 50, copper90C: 55, aluminum75C: 40, aluminum90C: 45 },
                { awg: 6, mm2: 13.3, copper75C: 65, copper90C: 75, aluminum75C: 50, aluminum90C: 60 },
                { awg: 4, mm2: 21.2, copper75C: 85, copper90C: 95, aluminum75C: 65, aluminum90C: 75 },
                { awg: 3, mm2: 26.7, copper75C: 100, copper90C: 115, aluminum75C: 75, aluminum90C: 85 },
                { awg: 2, mm2: 33.6, copper75C: 115, copper90C: 130, aluminum75C: 90, aluminum90C: 100 },
                { awg: 1, mm2: 42.4, copper75C: 130, copper90C: 150, aluminum75C: 100, aluminum90C: 115 },
                { awg: '1/0', mm2: 53.5, copper75C: 150, copper90C: 170, aluminum75C: 120, aluminum90C: 135 },
                { awg: '2/0', mm2: 67.4, copper75C: 175, copper90C: 195, aluminum75C: 135, aluminum90C: 150 },
                { awg: '3/0', mm2: 85.0, copper75C: 200, copper90C: 225, aluminum75C: 155, aluminum90C: 175 },
                { awg: '4/0', mm2: 107.2, copper75C: 230, copper90C: 260, aluminum75C: 180, aluminum90C: 205 },
                { awg: 250, mm2: 127, copper75C: 255, copper90C: 290, aluminum75C: 205, aluminum90C: 230 },
                { awg: 300, mm2: 152, copper75C: 285, copper90C: 320, aluminum75C: 230, aluminum90C: 255 },
                { awg: 350, mm2: 177, copper75C: 310, copper90C: 350, aluminum75C: 250, aluminum90C: 280 },
                { awg: 400, mm2: 203, copper75C: 335, copper90C: 380, aluminum75C: 270, aluminum90C: 305 },
                { awg: 500, mm2: 253, copper75C: 380, copper90C: 430, aluminum75C: 310, aluminum90C: 350 }
            ]
        },
        IEC: {
            // IEC standard cable sizes (mm²)
            sizes: [
                { mm2: 1.5, copper70C: 17.5, copper90C: 22, pvc: 17.5, xlpe: 22 },
                { mm2: 2.5, copper70C: 24, copper90C: 30, pvc: 24, xlpe: 30 },
                { mm2: 4, copper70C: 32, copper90C: 40, pvc: 32, xlpe: 40 },
                { mm2: 6, copper70C: 41, copper90C: 51, pvc: 41, xlpe: 51 },
                { mm2: 10, copper70C: 57, copper90C: 70, pvc: 57, xlpe: 70 },
                { mm2: 16, copper70C: 76, copper90C: 94, pvc: 76, xlpe: 94 },
                { mm2: 25, copper70C: 101, copper90C: 119, pvc: 101, xlpe: 119 },
                { mm2: 35, copper70C: 125, copper90C: 148, pvc: 125, xlpe: 148 },
                { mm2: 50, copper70C: 151, copper90C: 179, pvc: 151, xlpe: 179 },
                { mm2: 70, copper70C: 192, copper90C: 229, pvc: 192, xlpe: 229 },
                { mm2: 95, copper70C: 232, copper90C: 275, pvc: 232, xlpe: 275 },
                { mm2: 120, copper70C: 269, copper90C: 319, pvc: 269, xlpe: 319 },
                { mm2: 150, copper70C: 309, copper90C: 364, pvc: 309, xlpe: 364 },
                { mm2: 185, copper70C: 353, copper90C: 419, pvc: 353, xlpe: 419 },
                { mm2: 240, copper70C: 415, copper90C: 486, pvc: 415, xlpe: 486 },
                { mm2: 300, copper70C: 478, copper90C: 560, pvc: 478, xlpe: 560 }
            ]
        }
    },

    // Steel section properties
    steelSections: {
        // Universal Beams (I-Beams) - Common sizes
        UB: [
            { designation: 'UB 152x89x16', depth: 152.4, width: 88.7, mass: 16.0, Ix: 8.33e6, Zx: 109e3 },
            { designation: 'UB 203x133x25', depth: 203.2, width: 133.2, mass: 25.1, Ix: 2.84e7, Zx: 279e3 },
            { designation: 'UB 254x146x31', depth: 251.4, width: 146.4, mass: 31.1, Ix: 5.48e7, Zx: 436e3 },
            { designation: 'UB 305x165x40', depth: 303.4, width: 165.0, mass: 40.3, Ix: 1.05e8, Zx: 693e3 },
            { designation: 'UB 356x171x45', depth: 351.4, width: 171.1, mass: 45.0, Ix: 1.51e8, Zx: 859e3 },
            { designation: 'UB 406x178x54', depth: 402.3, width: 177.6, mass: 54.1, Ix: 2.27e8, Zx: 1130e3 },
            { designation: 'UB 457x191x67', depth: 453.4, width: 189.9, mass: 67.1, Ix: 3.38e8, Zx: 1490e3 },
            { designation: 'UB 533x210x82', depth: 528.3, width: 208.8, mass: 82.2, Ix: 5.47e8, Zx: 2070e3 },
            { designation: 'UB 610x229x101', depth: 602.6, width: 227.6, mass: 101.0, Ix: 8.72e8, Zx: 2890e3 }
        ],
        // Universal Columns (H-Sections)
        UC: [
            { designation: 'UC 152x152x23', depth: 152.4, width: 152.2, mass: 23.0, Ix: 1.26e7, Zx: 165e3 },
            { designation: 'UC 203x203x46', depth: 203.2, width: 203.6, mass: 46.0, Ix: 4.57e7, Zx: 449e3 },
            { designation: 'UC 254x254x73', depth: 254.0, width: 254.6, mass: 73.0, Ix: 1.11e8, Zx: 873e3 },
            { designation: 'UC 305x305x97', depth: 307.9, width: 304.8, mass: 97.0, Ix: 2.22e8, Zx: 1440e3 },
            { designation: 'UC 356x368x129', depth: 355.0, width: 368.6, mass: 129.0, Ix: 4.04e8, Zx: 2280e3 }
        ]
    },

    // Concrete properties
    concrete: {
        grades: [
            { grade: 'M15', fck: 15, design: 5, modulus: 22360, density: 24 },
            { grade: 'M20', fck: 20, design: 7, modulus: 25000, density: 25 },
            { grade: 'M25', fck: 25, design: 8.5, modulus: 27386, density: 25 },
            { grade: 'M30', fck: 30, design: 10, modulus: 29580, density: 25 },
            { grade: 'M35', fck: 35, design: 11.5, modulus: 31623, density: 25 },
            { grade: 'M40', fck: 40, design: 13, modulus: 33540, density: 25 },
            { grade: 'M45', fck: 45, design: 14.5, modulus: 35355, density: 25 },
            { grade: 'M50', fck: 50, design: 16, modulus: 37080, density: 25 }
        ]
    },

    // Building codes and standards
    codes: {
        electrical: {
            NEC: {
                name: 'NEC 2023 (National Electrical Code)',
                region: 'USA',
                voltageDrop: { branch: 3, feeder: 2, combined: 5 },
                reference: 'NFPA 70'
            },
            IEC: {
                name: 'IEC 60364 (Electrical Installations)',
                region: 'International',
                voltageDrop: { lighting: 3, power: 5 },
                reference: 'IEC 60364-5-52'
            },
            BS7671: {
                name: 'BS 7671:2018 (UK Wiring Regulations)',
                region: 'UK',
                voltageDrop: { lighting: 3, power: 5 },
                reference: '18th Edition'
            },
            AS3000: {
                name: 'AS/NZS 3000 (Australian/NZ Wiring Rules)',
                region: 'Australia/NZ',
                voltageDrop: { max: 5 },
                reference: 'AS/NZS 3000:2018'
            }
        },
        structural: {
            AISC: {
                name: 'AISC 360 (Steel Construction)',
                region: 'USA',
                safetyFactor: 1.67,
                reference: 'AISC 360-22'
            },
            Eurocode: {
                name: 'Eurocode 2 (Concrete) & 3 (Steel)',
                region: 'Europe',
                partialFactors: { concrete: 1.5, steel: 1.15 },
                reference: 'EN 1992-1-1, EN 1993-1-1'
            },
            IS456: {
                name: 'IS 456:2000 (RCC Design)',
                region: 'India',
                safetyFactor: 1.5,
                reference: 'BIS IS 456:2000'
            },
            ACI318: {
                name: 'ACI 318 (Concrete Building Code)',
                region: 'USA',
                strengthReduction: { flexure: 0.9, shear: 0.75 },
                reference: 'ACI 318-19'
            },
            BS5950: {
                name: 'BS 5950 (Structural Steel)',
                region: 'UK',
                reference: 'BS 5950-1:2000'
            }
        },
        seismic: {
            IBC: {
                name: 'IBC 2021 (International Building Code)',
                region: 'USA',
                reference: 'IBC 2021 + ASCE 7-22'
            },
            IS1893: {
                name: 'IS 1893 (Earthquake Resistant Design)',
                region: 'India',
                zones: [1, 2, 3, 4, 5],
                reference: 'IS 1893:2016'
            },
            Eurocode8: {
                name: 'Eurocode 8 (Earthquake Design)',
                region: 'Europe',
                reference: 'EN 1998-1'
            }
        }
    },

    // Material properties database
    materials: {
        steel: {
            mild: { fy: 250, fu: 410, E: 200000, density: 7850, name: 'Mild Steel (Fe 250)' },
            hy: { fy: 415, fu: 485, E: 200000, density: 7850, name: 'High Yield Steel (Fe 415/500)' },
            structural: { fy: 345, fu: 450, E: 200000, density: 7850, name: 'Structural Steel (A36/Grade 50)' },
            stainless: { fy: 215, fu: 505, E: 193000, density: 8000, name: 'Stainless Steel (304)' }
        },
        concrete: {
            normal: { density: 24, E: 25000, poisson: 0.2, name: 'Normal Weight Concrete' },
            lightweight: { density: 18, E: 17000, poisson: 0.2, name: 'Lightweight Concrete' },
            highStrength: { density: 25, E: 35000, poisson: 0.2, name: 'High Strength Concrete' }
        },
        soil: {
            clay: { density: 18, friction: 20, cohesion: 50, bearing: 100, name: 'Clay (Medium)' },
            sand: { density: 17, friction: 30, cohesion: 0, bearing: 200, name: 'Sand (Dense)' },
            rock: { density: 22, friction: 45, cohesion: 500, bearing: 1000, name: 'Rock (Soft)' }
        }
    },

    // Fluid properties and pipe roughness
    fluids: {
        water: {
            density: 1000, // kg/m³
            viscosity: {
                // Temperature (°C) : Kinematic Viscosity (m²/s)
                10: 1.307e-6,
                15: 1.139e-6,
                20: 1.004e-6,
                25: 0.893e-6,
                30: 0.801e-6,
                40: 0.658e-6,
                50: 0.553e-6,
                60: 0.474e-6,
                80: 0.365e-6
            },
            getViscosity: function (temp) {
                const temps = Object.keys(this.viscosity).map(Number).sort((a, b) => a - b);
                if (temp <= temps[0]) return this.viscosity[temps[0]];
                if (temp >= temps[temps.length - 1]) return this.viscosity[temps[temps.length - 1]];

                // Simple interpolation
                for (let i = 0; i < temps.length - 1; i++) {
                    if (temp >= temps[i] && temp <= temps[i + 1]) {
                        const t1 = temps[i], t2 = temps[i + 1];
                        const v1 = this.viscosity[t1], v2 = this.viscosity[t2];
                        return v1 + (v2 - v1) * (temp - t1) / (t2 - t1);
                    }
                }
                return 1.004e-6; // default 20C
            }
        }
    },

    pipeRoughness: {
        // Absolute roughness (ε) in mm
        copper: 0.0015,
        steel_new: 0.045,
        steel_rusted: 0.15,
        pvc: 0.0015,
        galvanized: 0.15,
        concrete: 0.3
    },

    // Helper functions
    getWireSize: function (current, standard, material, temp) {
        const wireTable = standard === 'NEC' ? this.wireData.AWG : this.wireData.IEC;
        const tempKey = temp === 75 ? 'copper75C' : 'copper90C';

        for (let wire of wireTable.sizes) {
            const capacity = standard === 'NEC' ? wire[tempKey] : wire.copper90C;
            if (capacity >= current) {
                return wire;
            }
        }
        return null;
    },

    getSteelSection: function (requiredZx, type = 'UB') {
        const sections = this.steelSections[type];
        for (let section of sections) {
            if (section.Zx >= requiredZx) {
                return section;
            }
        }
        return sections[sections.length - 1]; // Return largest if none suitable
    },

    getConcreteGrade: function (fck) {
        return this.concrete.grades.find(g => g.fck === fck) || this.concrete.grades[2];
    },

    getCode: function (discipline, code) {
        return this.codes[discipline]?.[code] || null;
    }
};
