// IT Infrastructure Calculators
const ITCalculators = {
    // Data Center Power Density
    dataCenterPower: function (rackCount, powerPerRack, redundancy) {
        // Power per rack in kW, redundancy (N, N+1, 2N)

        var totalITPower = rackCount * powerPerRack;

        // PUE (Power Usage Effectiveness)
        var pue = 1.6; // Typical for modern DC
        var totalPower = totalITPower * pue;

        // Redundancy multiplier
        var redundancyFactors = {
            'N': 1.0,
            'N+1': 1.25,
            '2N': 2.0
        };
        var redundancyFactor = redundancyFactors[redundancy] || 1.0;
        var upsCapacity = totalPower * redundancyFactor;

        // Cooling (1 ton = 3.5 kW IT load)
        var coolingTons = totalITPower / 3.5;

        return {
            itLoad: totalITPower.toFixed(2) + ' kW',
            totalPower: totalPower.toFixed(2) + ' kW',
            pue: pue.toFixed(2),
            upsCapacity: upsCapacity.toFixed(2) + ' kW',
            redundancy: redundancy,
            coolingRequired: coolingTons.toFixed(2) + ' TR',
            powerDensity: (powerPerRack).toFixed(2) + ' kW/rack'
        };
    },

    // UPS Redundancy Calculator
    upsRedundancy: function (totalLoad, configuration, batteryTime) {
        // Total load in kW, configuration (N, N+1, 2N, 2N+1)
        // Battery time in minutes

        var moduleConfigs = {
            'N': { modules: 1, availability: 99.0 },
            'N+1': { modules: 2, availability: 99.99 },
            '2N': { modules: 2, availability: 99.999 },
            '2N+1': { modules: 3, availability: 99.9999 }
        };

        var config = moduleConfigs[configuration] || moduleConfigs['N'];

        // UPS capacity per module
        var capacityPerModule = totalLoad / (config.modules - (configuration.includes('+1') ? 1 : 0));

        // Battery sizing
        var batteryAh = (totalLoad * 1000 * (batteryTime / 60)) / (48 * 0.9); // 48V system, 90% efficiency

        // Number of batteries (12V, 100Ah typical)
        var numBatteries = Math.ceil(batteryAh / 100) * 4; // 4 batteries for 48V

        return {
            configuration: configuration,
            totalLoad: totalLoad.toFixed(2) + ' kW',
            modulesRequired: config.modules,
            capacityPerModule: capacityPerModule.toFixed(2) + ' kW',
            availability: config.availability + ' %',
            batteryCapacity: batteryAh.toFixed(2) + ' Ah',
            numberOfBatteries: numBatteries + ' (12V 100Ah)',
            backupTime: batteryTime + ' minutes'
        };
    },

    // Network Bandwidth Calculator
    networkBandwidth: function (users, dataPerUser, peakFactor) {
        // Users count, data per user in Mbps, peak factor (1.5-3.0)

        var avgBandwidth = users * dataPerUser;
        var peakBandwidth = avgBandwidth * peakFactor;

        // Add overhead (20% for protocol overhead)
        var requiredBandwidth = peakBandwidth * 1.2;

        // Standard link speeds
        var standardSpeeds = [100, 1000, 10000, 40000, 100000]; // Mbps
        var selectedSpeed = standardSpeeds[0];
        for (var i = 0; i < standardSpeeds.length; i++) {
            if (standardSpeeds[i] >= requiredBandwidth) {
                selectedSpeed = standardSpeeds[i];
                break;
            }
        }

        // Link utilization
        var utilization = (requiredBandwidth / selectedSpeed) * 100;

        return {
            averageBandwidth: avgBandwidth.toFixed(2) + ' Mbps',
            peakBandwidth: peakBandwidth.toFixed(2) + ' Mbps',
            requiredBandwidth: requiredBandwidth.toFixed(2) + ' Mbps',
            recommendedLink: (selectedSpeed >= 1000 ? (selectedSpeed / 1000) + ' Gbps' : selectedSpeed + ' Mbps'),
            linkUtilization: utilization.toFixed(2) + ' %',
            status: utilization < 70 ? 'Good' : utilization < 85 ? 'Acceptable' : 'Overloaded'
        };
    },

    // Fiber Optic Link Budget
    fiberOptic: function (distance, fiberType, connectors, splices) {
        // Distance in km, fiber type (SMF/MMF), connectors count, splices count

        // Attenuation values
        var attenuation = fiberType === 'SMF' ? 0.35 : 2.5; // dB/km
        var connectorLoss = 0.5; // dB per connector
        var spliceLoss = 0.1; // dB per splice

        // Calculate total loss
        var fiberLoss = distance * attenuation;
        var connectorLoss = connectors * 0.5;
        var spliceLoss = splices * 0.1;
        var totalLoss = fiberLoss + connectorLoss + spliceLoss;

        // Add margin (3 dB)
        var margin = 3;
        var totalBudget = totalLoss + margin;

        // Typical transceiver power
        var txPower = -3; // dBm
        var rxSensitivity = -28; // dBm
        var availableBudget = txPower - rxSensitivity;

        return {
            distance: distance + ' km',
            fiberType: fiberType === 'SMF' ? 'Single Mode' : 'Multi Mode',
            fiberLoss: fiberLoss.toFixed(2) + ' dB',
            connectorLoss: connectorLoss.toFixed(2) + ' dB',
            spliceLoss: spliceLoss.toFixed(2) + ' dB',
            totalLoss: totalLoss.toFixed(2) + ' dB',
            margin: margin + ' dB',
            requiredBudget: totalBudget.toFixed(2) + ' dB',
            availableBudget: availableBudget + ' dB',
            status: totalBudget < availableBudget ? 'Pass' : 'Fail - Amplifier needed'
        };
    },

    // Cooling CFM Calculator
    coolingCFM: function (heatLoad, deltaT) {
        // Heat load in kW, temperature difference in °F

        var btu = heatLoad * 3412; // Convert kW to BTU/hr

        // CFM = BTU / (1.08 × ΔT)
        var cfm = btu / (1.08 * deltaT);

        // Convert to m³/h
        var m3h = cfm * 1.699;

        // Static pressure (typical for CRAC)
        var staticPressure = 0.5; // inches water column

        // Fan power
        var fanPower = (cfm * staticPressure) / (6356 * 0.7); // 70% efficiency

        return {
            heatLoad: heatLoad.toFixed(2) + ' kW',
            requiredCFM: cfm.toFixed(0) + ' CFM',
            requiredM3h: m3h.toFixed(0) + ' m³/h',
            temperatureDelta: deltaT + ' °F',
            staticPressure: staticPressure + ' in wc',
            fanPower: fanPower.toFixed(2) + ' HP'
        };
    },

    // Server Room Sizing
    serverRoomSize: function (serverCount, rackHeight, aisleWidth) {
        // Server count, rack height in U, aisle width in m

        var serversPerRack = 42 / rackHeight; // 42U standard rack
        var racksNeeded = Math.ceil(serverCount / serversPerRack);

        // Layout (assume 2 rows of racks, hot aisle/cold aisle)
        var racksPerRow = Math.ceil(racksNeeded / 2);

        // Dimensions
        var rackWidth = 0.6; // m
        var rackDepth = 1.2; // m
        var roomLength = racksPerRow * rackWidth + 2; // +2m for equipment
        var roomWidth = (2 * rackDepth) + (2 * aisleWidth) + 2; // 2 rows + 2 aisles + clearance

        var floorArea = roomLength * roomWidth;
        var ceilingHeight = 3.0; // m minimum

        return {
            serverCount: serverCount,
            racksRequired: racksNeeded,
            racksPerRow: racksPerRow,
            roomLength: roomLength.toFixed(2) + ' m',
            roomWidth: roomWidth.toFixed(2) + ' m',
            floorArea: floorArea.toFixed(2) + ' m²',
            ceilingHeight: ceilingHeight + ' m',
            layout: 'Hot Aisle / Cold Aisle'
        };
    },

    // Cable Management
    cableManagement: function (cables, cableType, trayWidth) {
        // Number of cables, cable type (Cat6/Fiber), tray width in mm

        var cableDiameters = {
            'Cat5e': 5,
            'Cat6': 6,
            'Cat6a': 8,
            'Fiber': 3
        };

        var diameter = cableDiameters[cableType] || 6;

        // Fill ratio (40% for signal cables)
        var fillRatio = 0.4;
        var cableArea = cables * Math.PI * Math.pow(diameter / 2, 2);
        var requiredArea = cableArea / fillRatio;

        // Tray depth (standard)
        var trayDepth = 50; // mm
        var trayArea = trayWidth * trayDepth;

        // Check capacity
        var utilization = (cableArea / trayArea) * 100;

        // Vertical rise support
        var supportSpacing = trayWidth <= 150 ? 1.5 : trayWidth <= 300 ? 2.0 : 3.0;

        return {
            cableCount: cables,
            cableType: cableType,
            cableDiameter: diameter + ' mm',
            traySize: trayWidth + ' x ' + trayDepth + ' mm',
            trayUtilization: utilization.toFixed(2) + ' %',
            supportSpacing: supportSpacing + ' m',
            status: utilization < 40 ? 'Good' : utilization < 60 ? 'Acceptable' : 'Overloaded'
        };
    },

    // Network Switch Port Calculator
    networkSwitch: function (devices, uplinkSpeed, switchSpeed) {
        // Number of devices, uplink speed (Gbps), switch speed (Gbps)

        // Ports needed
        var portsNeeded = devices;

        // Standard switch sizes
        var standardSwitches = [8, 16, 24, 48];
        var selectedSwitch = standardSwitches[0];
        for (var i = 0; i < standardSwitches.length; i++) {
            if (standardSwitches[i] >= portsNeeded) {
                selectedSwitch = standardSwitches[i];
                break;
            }
        }

        // Oversubscription ratio
        var totalDownlink = devices * switchSpeed;
        var oversubscription = totalDownlink / uplinkSpeed;

        // Power consumption (typical)
        var powerPerPort = 15; // Watts for PoE+
        var switchPower = selectedSwitch * powerPerPort;

        return {
            devicesConnected: devices,
            switchSize: selectedSwitch + ' port',
            portSpeed: switchSpeed + ' Gbps',
            uplinkSpeed: uplinkSpeed + ' Gbps',
            oversubscriptionRatio: oversubscription.toFixed(1) + ':1',
            powerConsumption: switchPower + ' W',
            poeSupport: switchSpeed >= 1 ? 'PoE+ (30W/port)' : 'PoE (15W/port)'
        };
    },

    // COCOMO II for Software Estimation
    cocomoII: (sloc, complexity = 'nominal', teamExpertise = 'high') => {
        // Effort = A * (Size)^E * Prod
        const a = 2.94;
        const e = 1.099; // Assume organic/minor complexity

        const effortFactor = complexity === 'high' ? 1.2 : complexity === 'low' ? 0.8 : 1.0;
        const skillFactor = teamExpertise === 'high' ? 0.7 : teamExpertise === 'low' ? 1.4 : 1.0;

        const effort = a * Math.pow(sloc / 1000, e) * effortFactor * skillFactor;
        const schedule = 3.67 * Math.pow(effort, 0.3);

        return {
            estimatedEffort: effort.toFixed(1) + ' Person-Months',
            estimatedTime: schedule.toFixed(1) + ' Months',
            teamSize: Math.ceil(effort / schedule) + ' Developers',
            productivity: (sloc / effort).toFixed(0) + ' LOC/PM'
        };
    },

    // Cloud Latency & Throughput Modeling
    cloudNetworkModel: (requestSize, payloadSize, bandwidthMbps, baseLatencyMs) => {
        // Transmission Time = Size / Bandwidth
        const totalSizeBits = (requestSize + payloadSize) * 8 * 1024; // KB to bits
        const transTimeMs = (totalSizeBits / (bandwidthMbps * 1000000)) * 1000;

        const totalLatency = baseLatencyMs + transTimeMs;
        const maxThroughput = (bandwidthMbps * 1000) / (8 * (requestSize + payloadSize)); // req/sec

        return {
            totalExpectedLatency: totalLatency.toFixed(2) + ' ms',
            transmissionDelay: transTimeMs.toFixed(2) + ' ms',
            baseLatency: baseLatencyMs + ' ms',
            theoreticalMaxThroughput: maxThroughput.toFixed(0) + ' requests/sec'
        };
    },

    // Database Sharding Efficiency
    dbSharding: (totalDataSize, shardCount, queryComplexity = 1.0) => {
        const dataPerShard = totalDataSize / shardCount;
        const parallelEfficiency = 0.9; // 10% overhead for coordination

        const baselineTime = totalDataSize * queryComplexity;
        const shardedTime = (baselineTime / shardCount) / parallelEfficiency;

        return {
            dataPerShard: dataPerShard.toFixed(1) + ' TB',
            improvementFactor: (baselineTime / shardedTime).toFixed(2) + 'x speedup',
            coordinationOverhead: '10%',
            searchSpaceReduction: ((1 - 1 / shardCount) * 100).toFixed(0) + '%'
        };
    }
};

