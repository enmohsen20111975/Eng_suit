// Infrastructure Engineering Calculators
const InfrastructureCalculators = {
    // Storm Water Drainage (Rational Method)
    stormDrainage: function (area, rainfall, runoffCoeff) {
        // Q = C × I × A / 360
        // Q = flow (m³/h), C = runoff coefficient, I = rainfall (mm/h), A = area (hectares)

        var flowRate = (runoffCoeff * rainfall * area) / 360; // m³/h
        var flowRateLps = flowRate / 3.6; // L/s

        // Pipe sizing (Manning's equation simplified)
        var velocity = 1.5; // m/s typical for storm water
        var pipeArea = (flowRate / 3600) / velocity;
        var pipeDiameter = Math.sqrt((4 * pipeArea) / Math.PI) * 1000; // mm

        // Standard pipe sizes
        var standardSizes = [150, 200, 250, 300, 375, 450, 525, 600, 675, 750, 900, 1050, 1200, 1350, 1500];
        var selectedSize = standardSizes[0];
        for (var i = 0; i < standardSizes.length; i++) {
            if (standardSizes[i] >= pipeDiameter) {
                selectedSize = standardSizes[i];
                break;
            }
        }

        return {
            flowRate: flowRate.toFixed(2) + ' m³/h',
            flowRateLps: flowRateLps.toFixed(2) + ' L/s',
            pipeDiameter: selectedSize + ' mm',
            velocity: velocity + ' m/s',
            method: 'Rational Method'
        };
    },

    // Road Geometric Design (Horizontal Curve)
    roadCurve: function (designSpeed, radius, superElevation) {
        // Design speed in km/h, radius in m, superelevation in %
        var speedMs = designSpeed / 3.6; // Convert to m/s

        // Centrifugal ratio
        var e = superElevation / 100;
        var f = 0.15; // Side friction factor

        // Check if radius is adequate
        var minRadius = (speedMs * speedMs) / (9.81 * (e + f));

        // Transition length
        var transitionLength = (0.0214 * speedMs * speedMs * superElevation) / 3;

        // Sight distance
        var ssd = (0.278 * designSpeed * 2.5) + ((0.278 * designSpeed) * (0.278 * designSpeed)) / (2 * 9.81 * (0.35 + 0.01));

        return {
            minRadius: minRadius.toFixed(2) + ' m',
            providedRadius: radius + ' m',
            adequate: radius >= minRadius ? 'Yes' : 'No - Increase radius',
            transitionLength: transitionLength.toFixed(2) + ' m',
            sightDistance: ssd.toFixed(2) + ' m',
            superelevation: superElevation + ' %'
        };
    },

    // Water Supply Network (Pipe Sizing)
    waterSupply: function (population, consumption, peakFactor) {
        // Population, consumption (L/capita/day), peak factor

        var avgDemand = (population * consumption) / (24 * 3600); // L/s
        var peakDemand = avgDemand * peakFactor;

        // Pipe sizing (velocity 0.6-1.5 m/s)
        var velocity = 1.0; // m/s
        var pipeArea = (peakDemand / 1000) / velocity; // m²
        var pipeDiameter = Math.sqrt((4 * pipeArea) / Math.PI) * 1000; // mm

        // Standard pipe sizes
        var standardSizes = [50, 80, 100, 150, 200, 250, 300, 400, 500, 600, 750, 900];
        var selectedSize = standardSizes[0];
        for (var i = 0; i < standardSizes.length; i++) {
            if (standardSizes[i] >= pipeDiameter) {
                selectedSize = standardSizes[i];
                break;
            }
        }

        // Storage tank (1 day storage)
        var tankVolume = population * consumption / 1000; // m³

        return {
            avgDemand: avgDemand.toFixed(2) + ' L/s',
            peakDemand: peakDemand.toFixed(2) + ' L/s',
            pipeDiameter: selectedSize + ' mm',
            velocity: velocity + ' m/s',
            tankVolume: tankVolume.toFixed(2) + ' m³'
        };
    },

    // Sewer System Design
    sewerDesign: function (population, sewageFlow, slope) {
        // Sewage flow in L/capita/day, slope in %

        var avgFlow = (population * sewageFlow) / (24 * 3600); // L/s
        var peakFlow = avgFlow * 3.0; // Peak factor for sewage

        // Manning's equation: V = (1/n) × R^(2/3) × S^(1/2)
        var n = 0.013; // Manning's n for concrete
        var slopeDecimal = slope / 100;

        // Assume pipe running 75% full for design
        var depth = 0.75;

        // Calculate required diameter (iterative approximation)
        var diameter = Math.pow((peakFlow / 1000) / (0.3117 * Math.pow(slopeDecimal, 0.5)), 0.375); // m
        diameter = diameter * 1000; // mm

        // Standard sizes
        var standardSizes = [150, 200, 250, 300, 375, 450, 525, 600, 750, 900];
        var selectedSize = standardSizes[0];
        for (var i = 0; i < standardSizes.length; i++) {
            if (standardSizes[i] >= diameter) {
                selectedSize = standardSizes[i];
                break;
            }
        }

        // Calculate velocity
        var velocity = (1 / n) * Math.pow((selectedSize / 1000) / 4, 2 / 3) * Math.pow(slopeDecimal, 0.5);

        return {
            avgFlow: avgFlow.toFixed(2) + ' L/s',
            peakFlow: peakFlow.toFixed(2) + ' L/s',
            pipeDiameter: selectedSize + ' mm',
            slope: slope + ' %',
            velocity: velocity.toFixed(2) + ' m/s',
            selfCleansing: velocity >= 0.6 ? 'Yes' : 'No - Increase slope'
        };
    },

    // Pavement Thickness Design
    pavementDesign: function (traffic, cbr, designLife) {
        // Traffic in ESAL (Equivalent Single Axle Load), CBR in %

        // Simplified AASHTO method
        var esalLog = Math.log10(traffic);

        // Structural number
        var sn = 0;
        if (esalLog < 5) {
            sn = 2.5;
        } else if (esalLog < 6) {
            sn = 3.5;
        } else if (esalLog < 7) {
            sn = 4.5;
        } else {
            sn = 5.5;
        }

        // Layer coefficients
        var a1 = 0.44; // Asphalt
        var a2 = 0.14; // Base
        var a3 = 0.11; // Subbase

        // Thicknesses
        var asphalt = 100; // mm minimum
        var base = 150;
        var subbase = 150;

        // Adjust based on CBR
        if (cbr < 3) {
            subbase = 300;
            base = 200;
        } else if (cbr < 5) {
            subbase = 250;
            base = 175;
        }

        var totalThickness = asphalt + base + subbase;

        return {
            designLife: designLife + ' years',
            trafficESAL: traffic.toExponential(2),
            structuralNumber: sn.toFixed(2),
            asphaltThickness: asphalt + ' mm',
            baseThickness: base + ' mm',
            subbaseThickness: subbase + ' mm',
            totalThickness: totalThickness + ' mm',
            cbrValue: cbr + ' %'
        };
    },

    // Traffic Signal Timing
    trafficSignal: function (approach1Flow, approach2Flow, lostTime) {
        // Flow in vehicles/hour, lost time in seconds

        var saturationFlow = 1800; // vehicles/hour/lane

        // Calculate cycle length (Webster's formula)
        var y1 = approach1Flow / saturationFlow;
        var y2 = approach2Flow / saturationFlow;
        var Y = y1 + y2;

        var cycleLength = (1.5 * lostTime + 5) / (1 - Y);

        // Allocate green time
        var effectiveGreen = cycleLength - lostTime;
        var green1 = (y1 / Y) * effectiveGreen;
        var green2 = (y2 / Y) * effectiveGreen;

        return {
            cycleLength: cycleLength.toFixed(0) + ' seconds',
            approach1Green: green1.toFixed(0) + ' seconds',
            approach2Green: green2.toFixed(0) + ' seconds',
            yellowTime: '3 seconds (standard)',
            allRedTime: '2 seconds (standard)',
            method: 'Webster Method'
        };
    },

    // Culvert Design
    culvertDesign: function (catchmentArea, rainfall, slope) {
        // Area in hectares, rainfall in mm/h, slope in %

        // Calculate flow (Rational method)
        var c = 0.85; // Runoff coefficient for roads
        var flowRate = (c * rainfall * catchmentArea) / 360; // m³/h
        var flowRateM3s = flowRate / 3600; // m³/s

        // Culvert sizing (Manning's equation)
        var n = 0.013; // Concrete
        var slopeDecimal = slope / 100;

        // Assume circular culvert 75% full
        var diameter = Math.pow((flowRateM3s * n) / (0.3117 * Math.pow(slopeDecimal, 0.5)), 0.375); // m
        diameter = diameter * 1000; // mm

        // Standard sizes
        var standardSizes = [300, 450, 600, 750, 900, 1050, 1200, 1500, 1800, 2100];
        var selectedSize = standardSizes[0];
        for (var i = 0; i < standardSizes.length; i++) {
            if (standardSizes[i] >= diameter) {
                selectedSize = standardSizes[i];
                break;
            }
        }

        // Calculate velocity
        var area = Math.PI * Math.pow(selectedSize / 2000, 2) * 0.75;
        var velocity = flowRateM3s / area;

        return {
            flowRate: flowRate.toFixed(2) + ' m³/h',
            culvertDiameter: selectedSize + ' mm',
            slope: slope + ' %',
            velocity: velocity.toFixed(2) + ' m/s',
            headwallRequired: 'Yes',
            material: 'RCC Box / Circular Pipe'
        };
    },

    // Bridge Load Capacity
    bridgeLoad: function (span, width, designLoad) {
        // Span in m, width in m, design load in kN/m

        // Dead load (self-weight + wearing course)
        var deadLoad = 10; // kN/m² typical for concrete deck
        var totalDeadLoad = deadLoad * width * span;

        // Live load (IRC/AASHTO)
        var liveLoad = designLoad * width * span;

        // Impact factor
        var impactFactor = 1.25; // 25% for highway bridges
        var totalLoad = totalDeadLoad + (liveLoad * impactFactor);

        // Moment at center
        var moment = (totalLoad * span) / 8; // kN·m

        // Shear at support
        var shear = totalLoad / 2;

        return {
            span: span + ' m',
            width: width + ' m',
            deadLoad: totalDeadLoad.toFixed(2) + ' kN',
            liveLoad: liveLoad.toFixed(2) + ' kN',
            totalLoad: totalLoad.toFixed(2) + ' kN',
            maxMoment: moment.toFixed(2) + ' kN·m',
            maxShear: shear.toFixed(2) + ' kN',
            impactFactor: (impactFactor * 100 - 100) + ' %'
        };
    },

    // Traffic Flow (Greenberg's Model)
    trafficFlowGreenberg: (k, kOccupancy, vFree) => {
        // q = k * v_free * ln(k_j / k)
        // Assume jam density k_j = 120 veh/km
        const kj = 120;
        const speed = vFree * Math.log(kj / k);
        const flow = k * speed;

        return {
            speed: speed.toFixed(1) + ' km/h',
            flowRate: flow.toFixed(0) + ' veh/h',
            density: k + ' veh/km',
            status: speed < 20 ? 'Congested' : 'Free-flow'
        };
    },

    // Smart City IoT Node Placement
    iotNodeOptimization: (areaRadius, nodeRange, bandwidthPerNode) => {
        const area = Math.PI * Math.pow(areaRadius, 2);
        const nodeCoverage = Math.PI * Math.pow(nodeRange, 2);
        // Overlap factor for 100% coverage
        const overlapFactor = 1.3;

        const nodesRequired = Math.ceil((area / nodeCoverage) * overlapFactor);
        const totalBandwidth = nodesRequired * bandwidthPerNode;

        return {
            areaToCover: (area / 1000000).toFixed(2) + ' km²',
            nodesRequired: nodesRequired,
            nodeSpacing: (nodeRange * 1.5).toFixed(0) + ' m',
            totalNetworkCapacity: (totalBandwidth / 1000).toFixed(2) + ' Gbps'
        };
    }
};

