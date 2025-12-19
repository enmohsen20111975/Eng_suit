// Cross-Discipline / Sustainability Calculators
const CrossDisciplineCalculators = {
    // Carbon Footprint
    carbonFootprint: function (electricity, gas, diesel, water) {
        // Electricity kWh, gas m³, diesel liters, water m³

        // Emission factors (kg CO2 per unit)
        var electricityFactor = 0.82; // kg CO2/kWh
        var gasFactor = 2.0; // kg CO2/m³
        var dieselFactor = 2.68; // kg CO2/liter
        var waterFactor = 0.344; // kg CO2/m³

        var electricityEmissions = electricity * electricityFactor;
        var gasEmissions = gas * gasFactor;
        var dieselEmissions = diesel * dieselFactor;
        var waterEmissions = water * waterFactor;

        var totalEmissions = electricityEmissions + gasEmissions + dieselEmissions + waterEmissions;
        var totalTons = totalEmissions / 1000;

        return {
            electricityEmissions: electricityEmissions.toFixed(2) + ' kg CO2',
            gasEmissions: gasEmissions.toFixed(2) + ' kg CO2',
            dieselEmissions: dieselEmissions.toFixed(2) + ' kg CO2',
            waterEmissions: waterEmissions.toFixed(2) + ' kg CO2',
            totalEmissions: totalEmissions.toFixed(2) + ' kg CO2',
            totalTons: totalTons.toFixed(3) + ' tons CO2',
            recommendation: 'Offset with ' + Math.ceil(totalTons * 5) + ' trees'
        };
    },

    // LEED Points Calculator
    leedPoints: function (energyReduction, waterReduction, recycledMaterials, greenSpace) {
        // All inputs in percentage

        var points = 0;
        var breakdown = {};

        // Energy & Atmosphere (max 33 points)
        if (energyReduction >= 50) points += 18;
        else if (energyReduction >= 40) points += 15;
        else if (energyReduction >= 30) points += 12;
        else if (energyReduction >= 20) points += 9;
        else if (energyReduction >= 10) points += 6;
        breakdown.energy = points;

        // Water Efficiency (max 11 points)
        var waterPoints = 0;
        if (waterReduction >= 40) waterPoints = 11;
        else if (waterReduction >= 30) waterPoints = 8;
        else if (waterReduction >= 20) waterPoints = 5;
        else if (waterReduction >= 10) waterPoints = 3;
        points += waterPoints;
        breakdown.water = waterPoints;

        // Materials & Resources (max 13 points)
        var materialPoints = 0;
        if (recycledMaterials >= 30) materialPoints = 5;
        else if (recycledMaterials >= 20) materialPoints = 3;
        else if (recycledMaterials >= 10) materialPoints = 2;
        points += materialPoints;
        breakdown.materials = materialPoints;

        // Sustainable Sites (max 21 points)
        var sitePoints = 0;
        if (greenSpace >= 30) sitePoints = 5;
        else if (greenSpace >= 20) sitePoints = 3;
        else if (greenSpace >= 10) sitePoints = 2;
        points += sitePoints;
        breakdown.sites = sitePoints;

        // Certification levels
        var certification = 'Not Certified';
        if (points >= 80) certification = 'Platinum';
        else if (points >= 60) certification = 'Gold';
        else if (points >= 50) certification = 'Silver';
        else if (points >= 40) certification = 'Certified';

        return {
            totalPoints: points,
            certification: certification,
            energyPoints: breakdown.energy,
            waterPoints: breakdown.water,
            materialsPoints: breakdown.materials,
            sitesPoints: breakdown.sites,
            pointsNeeded: points < 40 ? (40 - points) + ' more for Certified' : 'Target achieved'
        };
    },

    // Fire Sprinkler System
    fireSprinkler: function (area, hazardClass, coverage) {
        // Area in m², hazard class (Light/Ordinary/Extra), coverage per head in m²

        var densityRates = {
            'Light': 2.25,     // mm/min
            'Ordinary': 5.0,
            'Extra': 7.5
        };

        var density = densityRates[hazardClass] || 5.0;

        // Number of heads
        var headsRequired = Math.ceil(area / coverage);

        // Flow rate per head (K=80 at 1 bar)
        var flowPerHead = 80 * Math.sqrt(1); // L/min at 1 bar

        // Design area (most remote 1500 m² or actual, whichever is less)
        var designArea = Math.min(area, 1500);
        var operatingHeads = Math.ceil(designArea / coverage);

        // Total flow
        var totalFlow = operatingHeads * flowPerHead;

        // Pump sizing (add 500 L/min for hose streams)
        var pumpFlow = totalFlow + 500;
        var pumpPressure = 8; // bar typical

        return {
            area: area + ' m²',
            hazardClass: hazardClass,
            headsRequired: headsRequired,
            operatingHeads: operatingHeads,
            flowPerHead: flowPerHead.toFixed(2) + ' L/min',
            totalFlow: pumpFlow.toFixed(2) + ' L/min',
            pumpPressure: pumpPressure + ' bar',
            standard: 'NFPA 13'
        };
    },

    // Acoustic Design
    acousticDesign: function (roomVolume, reverbTime, frequency) {
        // Room volume in m³, desired reverberation time in seconds, frequency in Hz

        // Sabine's formula: RT60 = 0.161 × V / A
        // A = total absorption
        var requiredAbsorption = (0.161 * roomVolume) / reverbTime;

        // Sound absorption coefficients (typical materials)
        var materials = {
            'Acoustic Panels': 0.85,
            'Carpet': 0.55,
            'Concrete': 0.02,
            'Glass': 0.05,
            'Wood': 0.15
        };

        // Calculate area needed for acoustic panels
        var panelArea = requiredAbsorption / materials['Acoustic Panels'];

        // Sound pressure level reduction
        var spl = 10 * Math.log10(requiredAbsorption / 1);

        return {
            roomVolume: roomVolume + ' m³',
            targetReverbTime: reverbTime + ' seconds',
            requiredAbsorption: requiredAbsorption.toFixed(2) + ' m² sabins',
            acousticPanelArea: panelArea.toFixed(2) + ' m²',
            splReduction: spl.toFixed(2) + ' dB',
            recommendation: 'Use acoustic panels on ceiling and walls'
        };
    },

    // Life Cycle Cost Analysis
    lifeCycleCost: function (initialCost, annualOperation, maintenanceCost, lifespan) {
        // All costs in currency units, lifespan in years

        var discountRate = 0.05; // 5% typical

        // Present value of operational costs
        var pvOperation = 0;
        for (var year = 1; year <= lifespan; year++) {
            pvOperation += annualOperation / Math.pow(1 + discountRate, year);
        }

        // Present value of maintenance (every 3 years)
        var pvMaintenance = 0;
        for (var year = 3; year <= lifespan; year += 3) {
            pvMaintenance += maintenanceCost / Math.pow(1 + discountRate, year);
        }

        var totalLCC = initialCost + pvOperation + pvMaintenance;
        var annualizedCost = (totalLCC * discountRate) / (1 - Math.pow(1 + discountRate, -lifespan));

        return {
            initialCost: '$' + initialCost.toFixed(0),
            operationalCost: '$' + pvOperation.toFixed(0),
            maintenanceCost: '$' + pvMaintenance.toFixed(0),
            totalLCC: '$' + totalLCC.toFixed(0),
            annualizedCost: '$' + annualizedCost.toFixed(0) + '/year',
            lifespan: lifespan + ' years',
            discountRate: (discountRate * 100) + ' %'
        };
    },

    // Rainwater Harvesting
    rainwaterHarvesting: function (roofArea, annualRainfall, demandPerDay) {
        // Roof area in m², annual rainfall in mm, demand in liters/day

        var runoffCoefficient = 0.85; // For concrete/tile roof

        // Annual collection (liters)
        var annualCollection = roofArea * (annualRainfall / 1000) * runoffCoefficient * 1000;

        // Annual demand
        var annualDemand = demandPerDay * 365;

        // Percentage met
        var percentageMet = (annualCollection / annualDemand) * 100;

        // Tank sizing (15 days storage typical)
        var tankSize = demandPerDay * 15;

        // First flush volume (1mm of rain)
        var firstFlush = roofArea * 0.001 * 1000; // liters

        return {
            roofArea: roofArea + ' m²',
            annualRainfall: annualRainfall + ' mm',
            annualCollection: annualCollection.toFixed(0) + ' liters',
            annualDemand: annualDemand.toFixed(0) + ' liters',
            demandMet: percentageMet.toFixed(2) + ' %',
            tankSize: tankSize.toFixed(0) + ' liters',
            firstFlushDiverter: firstFlush.toFixed(0) + ' liters'
        };
    },

    // Solar Gain / Shading Analysis
    solarGain: function (windowArea, orientation, glassType) {
        // Window area in m², orientation (N/S/E/W), glass type

        var shgcValues = {
            'Clear': 0.86,
            'Tinted': 0.55,
            'Low-E': 0.40,
            'Reflective': 0.25
        };

        var shgc = shgcValues[glassType] || 0.86;

        // Solar radiation (W/m²) by orientation (summer peak)
        var solarRadiation = {
            'North': 150,
            'South': 300,
            'East': 600,
            'West': 650
        };

        var radiation = solarRadiation[orientation] || 300;

        // Heat gain
        var heatGain = windowArea * radiation * shgc;
        var coolingLoad = heatGain / 1000; // kW

        // Shading coefficient
        var shadingCoeff = shgc / 0.86;

        return {
            windowArea: windowArea + ' m²',
            orientation: orientation,
            glassType: glassType,
            shgc: shgc.toFixed(2),
            solarRadiation: radiation + ' W/m²',
            heatGain: heatGain.toFixed(2) + ' W',
            coolingLoad: coolingLoad.toFixed(2) + ' kW',
            shadingRecommendation: shgc > 0.5 ? 'External shading recommended' : 'Glass OK'
        };
    },

    // Green Roof Design
    greenRoof: function (roofArea, soilDepth, plantType) {
        // Area in m², soil depth in mm, plant type (Extensive/Intensive)

        var soilDensity = 1600; // kg/m³ saturated
        var soilWeight = (roofArea * (soilDepth / 1000) * soilDensity);

        var deadLoads = {
            'Extensive': 150,  // kg/m² (50-150mm depth)
            'Intensive': 350   // kg/m² (>200mm depth)
        };

        var totalLoad = deadLoads[plantType] || 150;

        // Drainage layer
        var drainageLayer = 50; // mm

        // Stormwater retention (% of annual rainfall)
        var retention = plantType === 'Extensive' ? 50 : 75;

        // Annual maintenance cost
        var maintenance = plantType === 'Extensive' ? 50 : 150; // $/m²/year
        var annualCost = roofArea * maintenance;

        return {
            roofArea: roofArea + ' m²',
            plantType: plantType,
            soilDepth: soilDepth + ' mm',
            structuralLoad: totalLoad + ' kg/m²',
            totalWeight: (totalLoad * roofArea / 1000).toFixed(2) + ' tons',
            drainageLayer: drainageLayer + ' mm',
            stormwaterRetention: retention + ' %',
            annualMaintenance: '$' + annualCost.toFixed(0)
        };
    },

    // Multi-Criteria Decision Analysis (MCDA - Weighted Sum Model)
    mcdaAnalysis: (options) => {
        // options is an array of {name, scores: [w1, w2, w3], weights: [v1, v2, v3]}
        let results = options.map(opt => {
            let total = 0;
            opt.scores.forEach((s, i) => {
                total += s * opt.weights[i];
            });
            return { name: opt.name, score: total };
        });

        results.sort((a, b) => b.score - a.score);

        return {
            bestOption: results[0].name,
            highestScore: results[0].score.toFixed(2),
            allResults: results.map(r => `${r.name}: ${r.score.toFixed(2)}`).join(', '),
            method: 'Weighted Sum Model (WSM)'
        };
    },

    // ESG (Environmental, Social, Governance) Impact Scoring
    esgScoring: (carbonReduction, safetyIncidents, transparencyRating) => {
        // carbonReduction 0-100%, safetyIncidents (count), transparency 0-10
        const envScore = carbonReduction;
        const socialScore = Math.max(0, 100 - (safetyIncidents * 10));
        const govScore = transparencyRating * 10;

        const totalESG = (envScore + socialScore + govScore) / 3;

        return {
            environmentalScore: envScore.toFixed(0) + '/100',
            socialScore: socialScore.toFixed(0) + '/100',
            governanceScore: govScore.toFixed(0) + '/100',
            totalESGIndex: totalESG.toFixed(1) + '/100',
            sustainabilityRating: totalESG > 80 ? 'Excellent' : totalESG > 60 ? 'Good' : 'Needs Improvement'
        };
    }
};

