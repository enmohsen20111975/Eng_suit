// Unit Conversion System
var UnitConverter = {
    // Length conversions (to meters)
    length: {
        mm: 0.001,
        cm: 0.01,
        m: 1,
        km: 1000,
        inch: 0.0254,
        foot: 0.3048,
        yard: 0.9144,
        mile: 1609.34
    },

    // Area conversions (to m²)
    area: {
        mm2: 1e-6,
        cm2: 1e-4,
        m2: 1,
        km2: 1e6,
        inch2: 6.4516e-4,
        foot2: 0.092903,
        acre: 4046.86,
        hectare: 10000
    },

    // Volume conversions (to m³)
    volume: {
        mm3: 1e-9,
        cm3: 1e-6,
        m3: 1,
        liter: 0.001,
        gallon_us: 0.00378541,
        gallon_uk: 0.00454609,
        foot3: 0.0283168
    },

    // Pressure conversions (to Pa)
    pressure: {
        Pa: 1,
        kPa: 1000,
        MPa: 1e6,
        bar: 100000,
        psi: 6894.76,
        atm: 101325,
        mmHg: 133.322,
        inH2O: 249.089
    },

    // Force conversions (to N)
    force: {
        N: 1,
        kN: 1000,
        lbf: 4.44822,
        kgf: 9.80665,
        tonf: 9806.65
    },

    // Moment conversions (to N·m)
    moment: {
        'N·m': 1,
        'kN·m': 1000,
        'lbf·ft': 1.35582,
        'lbf·in': 0.112985
    },

    // Power conversions (to W)
    power: {
        W: 1,
        kW: 1000,
        MW: 1e6,
        HP: 745.7,
        BTU_h: 0.293071,
        TR: 3516.85  // Ton of refrigeration
    },

    // Temperature - requires special handling (not multiplicative)
    temperature: {
        toSI: function(value, from) {
            if (from === 'C') return value + 273.15;
            if (from === 'F') return (value - 32) * 5/9 + 273.15;
            if (from === 'K') return value;
            return value;
        },
        fromSI: function(valueK, to) {
            if (to === 'C') return valueK - 273.15;
            if (to === 'F') return (valueK - 273.15) * 9/5 + 32;
            if (to === 'K') return valueK;
            return valueK;
        }
    },

    // Generic converter
    convert: function(value, fromUnit, toUnit, type) {
        if (type === 'temperature') {
            const kelvin = this.temperature.toSI(value, fromUnit);
            return this.temperature.fromSI(kelvin, toUnit);
        }
        
        const unitTable = this[type];
        if (!unitTable) return null;
        
        // Convert to base unit, then to target unit
        const baseValue = value * unitTable[fromUnit];
        return baseValue / unitTable[toUnit];
    },

    // Helper for mixed unit inputs
    normalize: function(value, unit, type, targetUnit = null) {
        if (!targetUnit) {
            // Return in SI base unit
            if (type === 'temperature') {
                return this.temperature.toSI(value, unit);
            }
            return value * this[type][unit];
        }
        return this.convert(value, unit, targetUnit, type);
    },

    // Format output with proper unit
    format: function(value, unit, decimals = 2) {
        return value.toFixed(decimals) + ' ' + unit;
    }
};

// Enhanced calculator wrapper with unit handling
var CalculatorWithUnits = {
    // Cable sizing with unit conversion
    cableSizing: function(params) {
        // Convert all inputs to SI
        const current = UnitConverter.normalize(params.current, params.currentUnit || 'A', 'current');
        const length = UnitConverter.normalize(params.length, params.lengthUnit || 'm', 'length');
        const voltage = UnitConverter.normalize(params.voltage, params.voltageUnit || 'V', 'voltage');
        
        // Call original calculator
        const result = ElectricalCalculators.cableSizing(current, length, voltage, params.standard, params.circuitType, params.installMethod);
        
        // Add unit conversion info to results
        if (params.lengthUnit && params.lengthUnit !== 'm') {
            result.lengthConverted = `Input: ${params.length} ${params.lengthUnit} = ${length.toFixed(2)} m`;
        }
        
        return result;
    }
};
