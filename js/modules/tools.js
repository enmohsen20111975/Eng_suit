// Engineering Tools & Unit Conversions
const EngineeringTools = {
    // Unit Conversion - Length
    lengthConversion: function(value, fromUnit, toUnit) {
        var meters = 0;
        
        // Convert to meters first
        var fromFactors = {
            mm: 0.001,
            cm: 0.01,
            m: 1,
            km: 1000,
            inch: 0.0254,
            foot: 0.3048,
            yard: 0.9144,
            mile: 1609.34
        };
        
        meters = value * fromFactors[fromUnit];
        
        // Convert from meters to target unit
        var toFactors = {
            mm: 1000,
            cm: 100,
            m: 1,
            km: 0.001,
            inch: 39.3701,
            foot: 3.28084,
            yard: 1.09361,
            mile: 0.000621371
        };
        
        var result = meters * toFactors[toUnit];
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(6) + ' ' + toUnit,
            conversionFactor: (result / value).toFixed(8)
        };
    },
    
    // Unit Conversion - Area
    areaConversion: function(value, fromUnit, toUnit) {
        var sqMeters = 0;
        
        var fromFactors = {
            sqmm: 0.000001,
            sqcm: 0.0001,
            sqm: 1,
            sqkm: 1000000,
            sqinch: 0.00064516,
            sqfoot: 0.092903,
            sqyard: 0.836127,
            acre: 4046.86,
            hectare: 10000
        };
        
        sqMeters = value * fromFactors[fromUnit];
        
        var toFactors = {
            sqmm: 1000000,
            sqcm: 10000,
            sqm: 1,
            sqkm: 0.000001,
            sqinch: 1550,
            sqfoot: 10.7639,
            sqyard: 1.19599,
            acre: 0.000247105,
            hectare: 0.0001
        };
        
        var result = sqMeters * toFactors[toUnit];
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(6) + ' ' + toUnit,
            conversionFactor: (result / value).toFixed(8)
        };
    },
    
    // Unit Conversion - Volume
    volumeConversion: function(value, fromUnit, toUnit) {
        var cubicMeters = 0;
        
        var fromFactors = {
            ml: 0.000001,
            liter: 0.001,
            cum: 1,
            cuft: 0.0283168,
            gallon: 0.00378541,
            barrel: 0.158987
        };
        
        cubicMeters = value * fromFactors[fromUnit];
        
        var toFactors = {
            ml: 1000000,
            liter: 1000,
            cum: 1,
            cuft: 35.3147,
            gallon: 264.172,
            barrel: 6.28981
        };
        
        var result = cubicMeters * toFactors[toUnit];
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(6) + ' ' + toUnit,
            conversionFactor: (result / value).toFixed(8)
        };
    },
    
    // Unit Conversion - Pressure
    pressureConversion: function(value, fromUnit, toUnit) {
        var pascals = 0;
        
        var fromFactors = {
            pa: 1,
            kpa: 1000,
            mpa: 1000000,
            bar: 100000,
            psi: 6894.76,
            atm: 101325,
            mmhg: 133.322,
            kgfcm2: 98066.5
        };
        
        pascals = value * fromFactors[fromUnit];
        
        var toFactors = {
            pa: 1,
            kpa: 0.001,
            mpa: 0.000001,
            bar: 0.00001,
            psi: 0.000145038,
            atm: 0.00000986923,
            mmhg: 0.00750062,
            kgfcm2: 0.0000101972
        };
        
        var result = pascals * toFactors[toUnit];
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(6) + ' ' + toUnit,
            conversionFactor: (result / value).toFixed(8)
        };
    },
    
    // Unit Conversion - Temperature
    temperatureConversion: function(value, fromUnit, toUnit) {
        var celsius = 0;
        
        // Convert to Celsius first
        if (fromUnit === 'celsius') celsius = value;
        else if (fromUnit === 'fahrenheit') celsius = (value - 32) * 5 / 9;
        else if (fromUnit === 'kelvin') celsius = value - 273.15;
        else if (fromUnit === 'rankine') celsius = (value - 491.67) * 5 / 9;
        
        // Convert from Celsius to target
        var result = 0;
        if (toUnit === 'celsius') result = celsius;
        else if (toUnit === 'fahrenheit') result = (celsius * 9 / 5) + 32;
        else if (toUnit === 'kelvin') result = celsius + 273.15;
        else if (toUnit === 'rankine') result = (celsius + 273.15) * 9 / 5;
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(4) + ' ' + toUnit,
            celsius: celsius.toFixed(4) + ' °C'
        };
    },
    
    // Unit Conversion - Power
    powerConversion: function(value, fromUnit, toUnit) {
        var watts = 0;
        
        var fromFactors = {
            w: 1,
            kw: 1000,
            mw: 1000000,
            hp: 745.7,
            btu: 0.293071,
            ton: 3516.85
        };
        
        watts = value * fromFactors[fromUnit];
        
        var toFactors = {
            w: 1,
            kw: 0.001,
            mw: 0.000001,
            hp: 0.00134102,
            btu: 3.41214,
            ton: 0.000284345
        };
        
        var result = watts * toFactors[toUnit];
        
        return {
            inputValue: value + ' ' + fromUnit,
            outputValue: result.toFixed(6) + ' ' + toUnit,
            watts: watts.toFixed(2) + ' W'
        };
    },
    
    // Material Property Calculator
    materialProperties: function(materialType) {
        var properties = {
            concrete: {
                density: '2400 kg/m³',
                compressiveStrength: '20-40 MPa',
                tensileStrength: '2-5 MPa',
                youngsModulus: '25-35 GPa',
                thermalConductivity: '1.7 W/m·K',
                specificHeat: '880 J/kg·K'
            },
            steel: {
                density: '7850 kg/m³',
                yieldStrength: '250-500 MPa',
                tensileStrength: '400-600 MPa',
                youngsModulus: '200 GPa',
                thermalConductivity: '50 W/m·K',
                specificHeat: '490 J/kg·K'
            },
            aluminum: {
                density: '2700 kg/m³',
                yieldStrength: '100-280 MPa',
                tensileStrength: '150-350 MPa',
                youngsModulus: '70 GPa',
                thermalConductivity: '237 W/m·K',
                specificHeat: '900 J/kg·K'
            },
            copper: {
                density: '8960 kg/m³',
                yieldStrength: '70-250 MPa',
                tensileStrength: '200-400 MPa',
                youngsModulus: '120 GPa',
                thermalConductivity: '400 W/m·K',
                resistivity: '0.0172 Ω·mm²/m'
            },
            timber: {
                density: '400-700 kg/m³',
                compressiveStrength: '20-50 MPa',
                tensileStrength: '50-100 MPa',
                youngsModulus: '8-15 GPa',
                thermalConductivity: '0.12 W/m·K',
                moistureContent: '12-15%'
            },
            glass: {
                density: '2500 kg/m³',
                compressiveStrength: '1000 MPa',
                tensileStrength: '40 MPa',
                youngsModulus: '70 GPa',
                thermalConductivity: '1.0 W/m·K',
                uValue: '5.8 W/m²·K'
            }
        };
        
        return properties[materialType] || {error: 'Material not found'};
    },
    
    // Standard Reference Tables
    standardReferences: function(category) {
        var tables = {
            cableSizes: {
                title: 'IEC Standard Cable Sizes',
                values: '1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500 mm²',
                standard: 'IEC 60228'
            },
            pipeSizes: {
                title: 'Standard Pipe Sizes',
                values: '15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300 mm',
                standard: 'ISO 6708'
            },
            transformerSizes: {
                title: 'Standard Transformer Ratings',
                values: '50, 100, 160, 200, 315, 500, 630, 800, 1000, 1250, 1600, 2000, 2500 kVA',
                standard: 'IEC 60076'
            },
            motorSizes: {
                title: 'Standard Motor Powers',
                values: '0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55 kW',
                standard: 'IEC 60034'
            },
            rebarSizes: {
                title: 'Standard Rebar Diameters',
                values: '6, 8, 10, 12, 16, 20, 25, 32, 40 mm',
                standard: 'ISO 6935'
            }
        };
        
        return tables[category] || {error: 'Category not found'};
    }
};
