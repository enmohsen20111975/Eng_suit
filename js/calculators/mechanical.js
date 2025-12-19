// Mechanical Engineering Calculators
const MechanicalCalculators = {
    // HVAC Load Calculation per ASHRAE
    hvacLoad: (area, height, occupants, climate) => {
        // ASHRAE Fundamentals - Simplified Cooling Load
        const volume = area * height;

        // Climate factors (W/m³)
        const climateFactors = {
            hot: { sensible: 60, name: 'Hot & Humid' },
            cold: { sensible: 30, name: 'Cold' },
            moderate: { sensible: 45, name: 'Moderate' }
        };
        const climateData = climateFactors[climate] || climateFactors.moderate;

        // Envelope + internal loads
        const envelopeLoad = volume * climateData.sensible;
        const occupantLoad = occupants * 130; // 75W sensible + 55W latent
        const totalHeatGain = envelopeLoad + occupantLoad;

        // Conversions
        const coolingKW = totalHeatGain / 1000;
        const coolingTR = coolingKW / 3.517;
        const coolingBTU = coolingKW * 3412;

        return {
            designStandard: 'ASHRAE Fundamentals',
            roomVolume: volume + ' m³',
            climateZone: climateData.name,
            envelopeLoad: (envelopeLoad / 1000).toFixed(2) + ' kW',
            occupantLoad: (occupantLoad / 1000).toFixed(2) + ' kW',
            totalCoolingLoad: coolingKW.toFixed(2) + ' kW',
            coolingCapacityTR: coolingTR.toFixed(2) + ' TR',
            coolingCapacityBTU: (coolingBTU / 1000).toFixed(1) + ' kBTU/h',
            recommendedACSize: Math.ceil(coolingTR * 1.2) + ' TR (with 20% safety)',
            logic: [
                `Volume: ${area} m² × ${height} m = ${volume} m³`,
                `Climate Factor: ${climateData.sensible} W/m³ for ${climateData.name}`,
                `Envelope: ${volume} × ${climateData.sensible} = ${envelopeLoad.toFixed(0)} W`,
                `Occupants: ${occupants} × 130 W = ${occupantLoad} W`,
                `Total: ${(totalHeatGain / 1000).toFixed(2)} kW = ${coolingTR.toFixed(2)} TR`
            ]
        };
    },

    // Pump Sizing per ISO 9906
    pumpSizing: (flowRate, head, efficiency) => {
        // ISO 9906 - Rotodynamic pumps - Hydraulic performance
        const effDecimal = efficiency / 100;

        // Hydraulic power: P_h = ρ * g * Q * H / 3600
        const hydraulicPower = (1000 * 9.81 * flowRate * head) / 3600000; // kW

        // Shaft power considering pump efficiency
        const shaftPower = hydraulicPower / effDecimal;

        // Motor power with 15% safety factor
        const motorPower = shaftPower * 1.15;
        const recommendedMotor = Math.ceil(motorPower * 2) / 2; // Round to nearest 0.5 kW

        // Specific speed (dimensionless)
        const rpm = 1450; // Assume 50Hz, 4-pole motor
        const specificSpeed = (rpm * Math.sqrt(flowRate)) / Math.pow(head, 0.75);

        // Classify pump type by specific speed
        let pumpType = '';
        if (specificSpeed < 20) pumpType = 'Centrifugal (Radial)';
        else if (specificSpeed < 80) pumpType = 'Mixed Flow';
        else pumpType = 'Axial Flow';

        return {
            designStandard: 'ISO 9906:2012',
            flowRate: flowRate + ' m³/h',
            totalHead: head + ' m',
            pumpEfficiency: efficiency + '%',
            hydraulicPower: hydraulicPower.toFixed(2) + ' kW',
            shaftPower: shaftPower.toFixed(2) + ' kW',
            motorPower: motorPower.toFixed(2) + ' kW',
            recommendedMotor: recommendedMotor + ' kW',
            specificSpeed: specificSpeed.toFixed(1),
            pumpType: pumpType,
            logic: [
                `Hydraulic Power: <code class="formula">P_h = ρ × g × Q × H / 3600</code>`,
                `P_h = 1000 × 9.81 × ${flowRate} × ${head} / 3600000 = ${hydraulicPower.toFixed(2)} kW`,
                `Shaft Power: <code class="formula">P_shaft = P_h / η</code>`,
                `P_shaft = ${hydraulicPower.toFixed(2)} / ${effDecimal} = ${shaftPower.toFixed(2)} kW`,
                `Motor: ${shaftPower.toFixed(2)} × 1.15 = ${motorPower.toFixed(2)} kW → ${recommendedMotor} kW`,
                `Specific Speed: N_s = ${specificSpeed.toFixed(1)} → ${pumpType}`
            ]
        };
    },

    // Pipe Sizing with ASME B36.10M Schedule Tables
    pipeSizing: (flowRate, velocity = 2, schedule = 'schedule40') => {
        const flowRateM3s = flowRate / 3600;
        const requiredArea = (flowRateM3s / velocity) * 1e6; // mm²

        // Use PipeSchedules database
        const selectedPipe = typeof PipeSchedules !== 'undefined' ?
            PipeSchedules.findPipeSize(flowRate, velocity, schedule) : null;

        if (selectedPipe) {
            return {
                designStandard: 'ASME B36.10M - Carbon Steel Pipes',
                calculatedDiameter: Math.sqrt((4 * requiredArea) / Math.PI).toFixed(2) + ' mm',
                nominalSize: selectedPipe.nps + '" NPS',
                outerDiameter: selectedPipe.od + ' mm',
                wallThickness: selectedPipe.wt + ' mm',
                innerDiameter: selectedPipe.id + ' mm',
                schedule: schedule.replace('schedule', 'Schedule '),
                flowArea: selectedPipe.area + ' mm²',
                designVelocity: velocity + ' m/s',
                actualVelocity: selectedPipe.actualVelocity + ' m/s',
                weightPerMeter: PipeSchedules.getWeightPerMeter(selectedPipe.nps, schedule) + ' kg/m',
                logic: [
                    `<strong>Step 1: Calculate Required Flow Area</strong>`,
                    `<code class="formula">A = Q / v = ${flowRate}/3600 / ${velocity} = ${(requiredArea / 1e6).toFixed(6)} m²</code>`,
                    `Required area: ${requiredArea.toFixed(0)} mm²`,

                    `<strong>Step 2: Convert to Equivalent Diameter</strong>`,
                    `<code class="formula">D = sqrt(4A / π) = sqrt(4 × ${requiredArea.toFixed(0)} / π)</code>`,
                    `Calculated diameter: ${Math.sqrt((4 * requiredArea) / Math.PI).toFixed(2)} mm`,

                    `<strong>Step 3: Select Standard Pipe per ASME B36.10M</strong>`,
                    `Nearest standard size: <strong>${selectedPipe.nps}" NPS</strong>`,
                    `${schedule.replace('schedule', 'Schedule ')} specifications:`,
                    `• Outer Diameter (OD): ${selectedPipe.od} mm`,
                    `• Wall Thickness (WT): ${selectedPipe.wt} mm`,
                    `• Inner Diameter (ID): ${selectedPipe.id} mm`,
                    `• Flow Area: ${selectedPipe.area} mm²`,

                    `<strong>Step 4: Verify Actual Velocity</strong>`,
                    `<code class="formula">v_actual = Q / A_pipe = ${flowRate}/3600 / ${(selectedPipe.area / 1e6).toFixed(6)}</code>`,
                    `Actual velocity: ${selectedPipe.actualVelocity} m/s ${parseFloat(selectedPipe.actualVelocity) <= velocity * 1.1 ? '✓ Within 10% of design' : '⚠ Exceeds design velocity'}`,

                    `<strong>Step 5: Calculate Pipe Weight</strong>`,
                    `<code class="formula">Weight = (OD² - ID²) × π/4 × ρ_steel</code>`,
                    `Where ρ_steel = 7850 kg/m³`,
                    `Weight per meter: ${PipeSchedules.getWeightPerMeter(selectedPipe.nps, schedule)} kg/m`,

                    `<strong>Engineering Note:</strong> Typical velocity ranges:`,
                    `• Water (General Service): 1.0 - 3.0 m/s`,
                    `• Water (High Pressure): 2.5 - 4.5 m/s`,
                    `• Steam (Low Pressure): 15 - 25 m/s`,
                    `• Steam (High Pressure): 30 - 50 m/s`
                ]
            };
        }

        // Fallback if PipeSchedules not loaded
        const area = flowRateM3s / velocity;
        const diameter = Math.sqrt((4 * area) / Math.PI) * 1000;
        const standardSizes = [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300];
        const selectedSize = standardSizes.find(size => size >= diameter) || 300;

        return {
            designStandard: 'Generic Pipe Sizing (Load PipeSchedules module for ASME standards)',
            calculatedDiameter: diameter.toFixed(2) + ' mm',
            standardSize: selectedSize + ' mm',
            actualVelocity: ((flowRateM3s * 4) / (Math.PI * Math.pow(selectedSize / 1000, 2))).toFixed(2) + ' m/s',
            logic: [
                `Area Required: <code class="formula">A = Q / v</code>`,
                `Diameter: <code class="formula">D = sqrt(4A / π)</code>`,
                `Next Standard Size Selected: ${selectedSize} mm`
            ]
        };
    },

    // Pipe Friction Loss (Darcy-Weisbach)
    pipeFriction: function (flowRate, pipeSize, pipeLength, temperature = 20, roughness = 'steel_new', schedule = 'schedule40') {
        const flowRateM3s = flowRate / 3600;
        const g = 9.81;

        // Find pipe data
        const pipeData = typeof PipeSchedules !== 'undefined' ?
            PipeSchedules.getPipeData(pipeSize, schedule) : null;

        const diameter = pipeData ? pipeData.id : parseFloat(pipeSize);
        const D = diameter / 1000; // m
        const L = parseFloat(pipeLength); // m
        const Area = (Math.PI * Math.pow(D, 2)) / 4;
        const velocity = flowRateM3s / Area;

        // Fluid properties
        const nu = EngineeringStandards.fluids.water.getViscosity(parseFloat(temperature));
        const rho = 1000; // kg/m³

        // Reynolds Number
        const Re = (velocity * D) / nu;

        // Relative Roughness
        const epsilon = EngineeringStandards.pipeRoughness[roughness] || 0.045; // mm
        const relativeRoughness = epsilon / diameter;

        // Friction Factor (Colebrook-White)
        // Initial guess (Haaland equation)
        let f = 0.02;
        if (Re < 2300) {
            f = 64 / Re;
        } else if (Re > 0) {
            // Haaland Eq for initial guess
            f = Math.pow(-1.8 * Math.log10(Math.pow(relativeRoughness / 3.7, 1.1) + 6.9 / Re), -2);

            // Iterative Colebrook-White (1 iteration usually enough for engineering)
            for (let i = 0; i < 3; i++) {
                f = Math.pow(-2 * Math.log10(relativeRoughness / 3.7 + 2.51 / (Re * Math.sqrt(f))), -2);
            }
        }

        // Head Loss (hf)
        const headLoss = f * (L / D) * (Math.pow(velocity, 2) / (2 * g));
        const pressureDrop = rho * g * headLoss / 1000; // kPa

        return {
            designStandard: 'Darcy-Weisbach & Colebrook-White',
            calculatedDiameter: diameter + ' mm',
            fluidVelocity: velocity.toFixed(3) + ' m/s',
            reynoldsNumber: Re.toFixed(0),
            flowRegime: Re < 2300 ? 'Laminar' : (Re < 4000 ? 'Transitional' : 'Turbulent'),
            frictionFactor: f.toFixed(4),
            headLoss: headLoss.toFixed(3) + ' m',
            pressureDrop: pressureDrop.toFixed(2) + ' kPa',
            roughnessValue: epsilon + ' mm',
            logic: [
                `<strong>Step 1: Determine Reynolds Number (Re)</strong>`,
                `<code class="formula">Re = (v × D) / ν = (${velocity.toFixed(3)} × ${D.toFixed(3)}) / ${nu.toExponential(3)} = ${Re.toFixed(0)}</code>`,
                `Flow Regime: ${Re < 2300 ? 'Laminar' : (Re < 4000 ? 'Transitional' : 'Turbulent')}`,

                `<strong>Step 2: Determine Friction Factor (f)</strong>`,
                Re < 2300 ? `<code class="formula">f = 64 / Re = 64 / ${Re.toFixed(0)} = ${f.toFixed(4)}</code>` :
                    `Using Colebrook-White for ε/D = ${relativeRoughness.toFixed(6)}:`,
                Re >= 2300 ? `<code class="formula">1/√f = -2log₁₀( (ε/D)/3.7 + 2.51/(Re√f) )</code>` : ``,
                `Friction Factor f = ${f.toFixed(4)}`,

                `<strong>Step 3: Calculate Head Loss (h_f)</strong>`,
                `<code class="formula">h_f = f × (L/D) × (v² / 2g)</code>`,
                `h_f = ${f.toFixed(4)} × (${L} / ${D.toFixed(3)}) × (${velocity.toFixed(3)}² / (2 × 9.81)) = ${headLoss.toFixed(3)} m`,

                `<strong>Step 4: Convert to Pressure Drop</strong>`,
                `<code class="formula">ΔP = ρ × g × h_f = 1000 × 9.81 × ${headLoss.toFixed(3)} / 1000 = ${pressureDrop.toFixed(2)} kPa</code>`
            ]
        };
    },

    // Duct Sizing
    ductSizing: (airflow, velocity = 10) => {
        const airflowM3s = airflow / 3600;
        const area = airflowM3s / velocity;
        const diameter = Math.sqrt((4 * area) / Math.PI) * 1000;
        const width = Math.sqrt(2 * area) * 1000;
        const height = width / 2;

        const perimeter = Math.PI * diameter;
        const rectPerimeter = 2 * (width + height);
        const hydraulicDiameter = (4 * area * 1e6) / rectPerimeter;

        const frictionFactor = 0.02;
        const pressureDrop = frictionFactor * (1.2 * velocity * velocity / 2) * (100 / diameter);
        const rectPressureDrop = frictionFactor * (1.2 * velocity * velocity / 2) * (100 / hydraulicDiameter);

        let velocityStatus = 'Optimal';
        if (velocity > 12) velocityStatus = 'High (noise risk)';
        else if (velocity < 5) velocityStatus = 'Low (large duct)';

        return {
            designStandard: 'ASHRAE 90.1',
            airflow: airflow + ' m³/h',
            designVelocity: velocity + ' m/s',
            velocityStatus: velocityStatus,
            circularDiameter: diameter.toFixed(0) + ' mm',
            circularPressureDrop: pressureDrop.toFixed(2) + ' Pa/m',
            rectangularSize: width.toFixed(0) + ' × ' + height.toFixed(0) + ' mm (2:1 ratio)',
            rectangularHydraulicDia: hydraulicDiameter.toFixed(0) + ' mm',
            rectangularPressureDrop: rectPressureDrop.toFixed(2) + ' Pa/m',
            recommendation: diameter < 200 ? 'Use circular duct' : 'Either shape acceptable',
            logic: [
                `Flow Area: <code class="formula">A = Q / v = ${airflowM3s.toFixed(3)} / ${velocity} = ${area.toFixed(4)} m²</code>`,
                `Circular: <code class="formula">D = sqrt(4A / π) = ${diameter.toFixed(0)} mm</code>`,
                `Rectangular: <code class="formula">W = sqrt(2A) = ${width.toFixed(0)} mm, H = W/2 = ${height.toFixed(0)} mm</code>`,
                `Hydraulic Diameter: <code class="formula">Dh = 4A / P = ${hydraulicDiameter.toFixed(0)} mm</code>`,
                `Pressure Drop: <code class="formula">ΔP = f × (ρv²/2) × (L/D)</code>`,
                `Velocity Range: 5-12 m/s per ASHRAE (${velocityStatus})`
            ]
        };
    },

    // Heat Transfer per ISO 6946
    heatTransfer: (area, deltaT, uValue = 1.5) => {
        const heatLoss = uValue * area * deltaT;
        const thermalResistance = 1 / uValue;

        const annualHeatingDegreeHours = 50000;
        const annualEnergyLoss = (heatLoss * annualHeatingDegreeHours) / (1000 * deltaT);

        const heatingCostPerKWh = 0.10;
        const annualCost = annualEnergyLoss * heatingCostPerKWh;

        let insulationRating = 'Poor';
        if (uValue < 0.3) insulationRating = 'Excellent';
        else if (uValue < 0.6) insulationRating = 'Good';
        else if (uValue < 1.2) insulationRating = 'Fair';

        const recommendedUValue = 0.25;
        const potentialSavings = area * deltaT * (uValue - recommendedUValue);

        return {
            designStandard: 'ISO 6946 (Thermal Performance)',
            surfaceArea: area + ' m²',
            temperatureDiff: deltaT + ' K',
            uValue: uValue + ' W/m²·K',
            thermalResistance: thermalResistance.toFixed(3) + ' m²·K/W',
            insulationRating: insulationRating,
            heatLoss: heatLoss.toFixed(2) + ' W',
            heatLossKW: (heatLoss / 1000).toFixed(2) + ' kW',
            annualEnergyLoss: annualEnergyLoss.toFixed(0) + ' kWh/year',
            annualCost: '$' + annualCost.toFixed(2) + '/year',
            potentialSavings: potentialSavings > 0 ? (potentialSavings / 1000).toFixed(2) + ' kW (with U=0.25)' : 'Already optimal',
            recommendation: uValue > 0.6 ? 'Consider additional insulation' : 'Insulation adequate',
            logic: [
                `Heat Loss: <code class="formula">Q = U × A × ΔT</code>`,
                `Q = ${uValue} × ${area} × ${deltaT} = ${heatLoss.toFixed(2)} W`,
                `Thermal Resistance: <code class="formula">R = 1 / U = ${thermalResistance.toFixed(3)} m²·K/W</code>`,
                `Annual Energy: ${annualHeatingDegreeHours} degree-hours → ${annualEnergyLoss.toFixed(0)} kWh`,
                `Rating: ${insulationRating} (U < 0.3 = Excellent, 0.3-0.6 = Good, 0.6-1.2 = Fair)`,
                `ISO 6946 recommends U ≤ 0.25 W/m²·K for walls`
            ]
        };
    },

    // Chiller Selection per ASHRAE 90.1
    chillerSelection: (coolingLoad, inletTemp, outletTemp, chillerType) => {
        const chillerSpecs = {
            waterCooled: { eer: 6.0, name: 'Water-Cooled Centrifugal', minEER: 5.5 },
            airCooled: { eer: 3.5, name: 'Air-Cooled Screw', minEER: 2.8 },
            absorption: { eer: 1.2, name: 'Absorption', minEER: 0.6 }
        };
        const specs = chillerSpecs[chillerType] || chillerSpecs.airCooled;
        const eer = specs.eer;
        const cop = eer / 3.412;
        const powerInput = coolingLoad / cop;

        const waterFlowRate = coolingLoad / (4.18 * (inletTemp - outletTemp));
        const tonnage = coolingLoad / 3.517;
        const complianceStatus = eer >= specs.minEER ? 'Compliant' : 'Non-compliant';

        const annualOperatingHours = 4000;
        const electricityRate = 0.12;
        const annualEnergyCost = powerInput * annualOperatingHours * electricityRate;

        return {
            designStandard: 'ASHRAE 90.1-2019',
            chillerType: specs.name,
            coolingCapacity: coolingLoad.toFixed(2) + ' kW (' + tonnage.toFixed(1) + ' TR)',
            waterFlowRate: waterFlowRate.toFixed(2) + ' m³/h',
            temperatureRange: (inletTemp - outletTemp).toFixed(1) + ' K',
            eer: eer.toFixed(2),
            cop: cop.toFixed(2),
            powerInput: powerInput.toFixed(2) + ' kW',
            complianceStatus: complianceStatus + ' (Min EER: ' + specs.minEER + ')',
            annualEnergyCost: '$' + annualEnergyCost.toFixed(0) + '/year',
            recommendation: eer < 4.5 ? 'Consider high-efficiency model' : 'Efficient selection',
            logic: [
                `Cooling Load: ${coolingLoad} kW = ${tonnage.toFixed(1)} TR`,
                `COP: <code class="formula">COP = EER / 3.412 = ${eer} / 3.412 = ${cop.toFixed(2)}</code>`,
                `Power: <code class="formula">P = Load / COP = ${coolingLoad} / ${cop.toFixed(2)} = ${powerInput.toFixed(2)} kW</code>`,
                `Water Flow: <code class="formula">Q = Load / (c × ΔT) = ${waterFlowRate.toFixed(2)} m³/h</code>`,
                `ASHRAE 90.1 requires EER ≥ ${specs.minEER} for ${specs.name}`,
                `Annual Energy: ${powerInput.toFixed(2)} kW × ${annualOperatingHours} h = ${(powerInput * annualOperatingHours).toFixed(0)} kWh`
            ]
        };
    },

    // Cooling Tower Sizing
    coolingTowerSizing: (heatRejection, wetBulb, approach = 5, range = 5) => {
        const waterFlow = heatRejection / (4.18 * range);
        return {
            waterFlow: waterFlow.toFixed(2) + ' m³/h',
            outletTemp: (wetBulb + approach).toFixed(1) + ' °C',
            logic: [
                `Flow Formula: <code class="formula">Q = Heat / (c * Range)</code>`,
                `Spec Heat (c): 4.18 kJ/kg·K`
            ]
        };
    },

    // AHU Selection
    ahuSelection: (airflow, supplyTemp, returnTemp, outsideTemp, outsideAirRatio) => {
        const airflowM3s = airflow / 3600;
        const mixedTemp = (returnTemp * (1 - outsideAirRatio)) + (outsideTemp * outsideAirRatio);
        const coolingLoad = 1.2 * airflowM3s * (mixedTemp - supplyTemp);

        return {
            coolingLoad: coolingLoad.toFixed(2) + ' kW',
            mixedAirTemp: mixedTemp.toFixed(1) + ' °C',
            logic: [
                `Mixed Air: <code class="formula">Tm = (Tr * %r) + (To * %o)</code>`,
                `Capacity: <code class="formula">Q = ρ * Cp * Flow * ΔT</code>`
            ]
        };
    },

    // Boiler Sizing
    boilerSizing: (heatingLoad, efficiency = 85) => {
        const boilerCapacity = heatingLoad * 1.2;
        return {
            boilerCapacity: boilerCapacity.toFixed(2) + ' kW',
            inputRating: (boilerCapacity / (efficiency / 100)).toFixed(2) + ' kW',
            logic: [
                `Safety Margin: 20%`,
                `Input: <code class="formula">P_in = P_out / η</code>`
            ]
        };
    },

    // Refrigeration System
    refrigerationSystem: (volume, tInside, tOutside) => {
        const side = Math.pow(volume, 1 / 3);
        const surfaceArea = 6 * side * side;
        const load = 0.25 * surfaceArea * (tOutside - tInside) * 1.15;
        return {
            estimatedLoad: load.toFixed(2) + ' kW',
            logic: [
                `Surface Area (Cube): ${surfaceArea.toFixed(1)} m²`,
                `U-Value: 0.25 W/m²K`,
                `Safety Factor: 15%`
            ]
        };
    },

    // Psychrometric
    psychrometric: (db, rh) => {
        const pSat = 0.61121 * Math.exp((18.678 - db / 234.5) * (db / (257.14 + db)));
        const pV = (rh / 100) * pSat;
        const hr = 0.622 * pV / (101.325 - pV);
        return {
            humidityRatio: (hr * 1000).toFixed(2) + ' g/kg',
            logic: [
                `Sat Pressure (Antoine): ${pSat.toFixed(3)} kPa`,
                `Humidity Ratio: <code class="formula">w = 0.622 * pV / (P - pV)</code>`
            ]
        };
    },

    // Fan Selection per ISO 5801
    fanSelection: (airflow, pressure) => {
        const efficiency = 0.65;
        const airPower = (airflow * pressure) / 3600;
        const shaftPower = airPower / efficiency;
        const motorPower = shaftPower * 1.15;

        const recommendedMotor = Math.ceil(motorPower * 2) / 2;

        const staticEfficiency = efficiency * 100;
        let fanType = 'Centrifugal';
        let specificSpeed = 0;

        if (pressure < 500) {
            fanType = 'Axial';
            specificSpeed = 800;
        } else if (pressure < 2000) {
            fanType = 'Centrifugal Backward Curved';
            specificSpeed = 400;
        } else {
            fanType = 'Centrifugal Radial';
            specificSpeed = 200;
        }

        const rpm = 1450;
        const soundPower = 50 + 10 * Math.log10(airflow * pressure / 1000);

        return {
            designStandard: 'ISO 5801 (Fan Performance)',
            airflow: airflow + ' m³/h',
            staticPressure: pressure + ' Pa',
            fanType: fanType,
            airPower: airPower.toFixed(2) + ' kW',
            shaftPower: shaftPower.toFixed(2) + ' kW',
            motorPower: motorPower.toFixed(2) + ' kW',
            recommendedMotor: recommendedMotor + ' kW',
            staticEfficiency: staticEfficiency.toFixed(1) + '%',
            estimatedRPM: rpm + ' rpm',
            soundPowerLevel: soundPower.toFixed(1) + ' dB(A)',
            recommendation: pressure > 2500 ? 'Consider multiple fans in series' : 'Single fan adequate',
            logic: [
                `Air Power: <code class="formula">P_air = (Q × ΔP) / 3600</code>`,
                `P_air = (${airflow} × ${pressure}) / 3600 = ${airPower.toFixed(2)} kW`,
                `Shaft Power: <code class="formula">P_shaft = P_air / η = ${airPower.toFixed(2)} / ${efficiency} = ${shaftPower.toFixed(2)} kW</code>`,
                `Motor: ${shaftPower.toFixed(2)} × 1.15 = ${motorPower.toFixed(2)} kW → ${recommendedMotor} kW`,
                `Fan Type: ${fanType} (based on pressure: ${pressure} Pa)`,
                `Sound: ${soundPower.toFixed(1)} dB(A) per ISO 5801 empirical formula`
            ]
        };
    },

    // Compressor Sizing
    compressorSizing: (cfm, p1, p2) => {
        const ratio = (p2 + 1.013) / (p1 + 1.013);
        return {
            compressionRatio: ratio.toFixed(2),
            logic: [
                `Ratio: <code class="formula">r = P2(abs) / P1(abs)</code>`
            ]
        };
    },

    // Steam System
    steamSystem: (load, pressure) => {
        const capacity = (load * (2700 - 335)) / 3600;
        return {
            boilerRating: capacity.toFixed(2) + ' kW',
            logic: [
                `Enthalpy Diff (h_fg): ~2365 kJ/kg`
            ]
        };
    },

    // BMS Points
    bmsPointCount: (f, a, c, b) => {
        const total = (f * 50) + (a * 15) + (c * 25) + (b * 20);
        return {
            totalPoints: total,
            logic: [
                `AHU: 15 pts/unit`,
                `Chiller: 25 pts/unit`,
                `Boiler: 20 pts/unit`
            ]
        };
    },

    // Shaft Design (Torsion & Bending Combined) - Professional Design per ASME/IS Standards
    shaftDesign: (torque, bendingMoment, speed, material = 'mild_steel', standard = 'ASME') => {
        // Design codes
        const codes = {
            'ASME': {
                name: 'ASME B106.1M',
                reference: 'Design of Transmission Shafting',
                safetyFactor: 1.5,
                keyFactor: 0.75 // For keyed shafts
            },
            'IS2006': {
                name: 'IS 2006:1962',
                reference: 'Code of Practice for Use of Metal Arc Welding',
                safetyFactor: 2.0,
                keyFactor: 0.75
            },
            'DIN743': {
                name: 'DIN 743',
                reference: 'Calculation of Load Capacity of Shafts',
                safetyFactor: 1.5,
                keyFactor: 0.75
            }
        };
        const codeData = codes[standard] || codes['ASME'];

        // Material properties
        const materials = {
            'mild_steel': { Sut: 400, Syt: 250, name: 'Mild Steel (IS 2062)' },
            'carbon_steel': { Sut: 620, Syt: 380, name: 'Medium Carbon Steel (C45)' },
            'alloy_steel': { Sut: 900, Syt: 580, name: 'Alloy Steel (40Cr1)' },
            'stainless_steel': { Sut: 515, Syt: 205, name: 'Stainless Steel (304)' }
        };
        const matData = materials[material] || materials['mild_steel'];

        // Step 1: Material strength with safety factor
        const Syt = matData.Syt; // N/mm²
        const tau_design = Syt / (codeData.safetyFactor * Math.sqrt(3)); // Max shear stress theory (von Mises)
        const tau_allow = tau_design * codeData.keyFactor; // Reduced for keyed shaft

        // Step 2: Convert torque to N·mm
        const T = torque * 1000; // kN·m to N·mm
        const M = bendingMoment * 1000; // kN·m to N·mm

        // Step 3: Equivalent torque (ASME method)
        const Te = Math.sqrt(M * M + T * T);

        // Step 4: Shaft diameter from torsion equation
        // τ = 16T/(πd³) ≤ τ_allow
        const d_calc = Math.pow((16 * Te) / (Math.PI * tau_allow), 1 / 3);

        // Step 5: Standard shaft sizes (mm)
        const standardSizes = [10, 12, 16, 20, 25, 28, 30, 32, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 110, 120, 130, 140, 150];
        const d_standard = standardSizes.find(size => size >= d_calc) || standardSizes[standardSizes.length - 1];

        // Step 6: Verify selected diameter
        const tau_actual = (16 * Te) / (Math.PI * Math.pow(d_standard, 3));
        const safetyMargin = tau_allow / tau_actual;

        // Step 7: Critical speed (first mode) - simply supported shaft
        // N_critical = (60/(2π)) × √(g/δ) where δ = WL³/(48EI)
        const E = 200000; // N/mm² (steel modulus)
        const I = (Math.PI * Math.pow(d_standard, 4)) / 64;
        const weightPerLength = 7850 * (Math.PI * Math.pow(d_standard / 1000, 2) / 4); // kg/m
        const assumedLength = 1000; // mm (assume 1m span for critical speed estimate)
        const deflection = (weightPerLength * 9.81 * Math.pow(assumedLength, 3)) / (48 * E * I);
        const criticalSpeed = (60 / (2 * Math.PI)) * Math.sqrt((9810) / deflection);

        // Step 8: Operating vs critical speed check
        const speedRatio = speed / criticalSpeed;
        const resonanceWarning = (speedRatio > 0.7 && speedRatio < 1.3);

        // Step 9: Power transmission capacity
        const powerCapacity = (2 * Math.PI * speed * T) / (60 * 1e6); // kW

        return {
            designCode: codeData.name + ' - ' + codeData.reference,
            materialSpec: matData.name,
            ultimateStrength: matData.Sut + ' N/mm²',
            yieldStrength: matData.Syt + ' N/mm²',
            designShearStress: tau_design.toFixed(2) + ' N/mm² (von Mises)',
            allowableShearStress: tau_allow.toFixed(2) + ' N/mm² (keyed shaft)',
            equivalentTorque: Te.toFixed(2) + ' N·mm',
            calculatedDiameter: d_calc.toFixed(2) + ' mm',
            standardDiameter: d_standard + ' mm',
            actualShearStress: tau_actual.toFixed(2) + ' N/mm²',
            safetyFactor: safetyMargin.toFixed(2) + ' (Required: ' + codeData.safetyFactor + ')',
            safetyStatus: safetyMargin >= codeData.safetyFactor ? '✓ Safe' : '✗ Unsafe - Increase diameter',
            criticalSpeed: criticalSpeed.toFixed(0) + ' rpm',
            operatingSpeed: speed + ' rpm',
            speedRatio: speedRatio.toFixed(2),
            resonanceWarning: resonanceWarning ? '⚠ WARNING: Near critical speed! Damping required.' : '✓ Safe operating range',
            powerCapacity: powerCapacity.toFixed(2) + ' kW',
            keyRecommendation: 'Rectangular key per ' + standard,
            bearingRecommendation: 'Ball bearing for d=' + d_standard + 'mm',
            logic: [
                `<strong>Design Code: ${codeData.name}</strong>`,
                `Reference: ${codeData.reference}`,
                `Safety Factor: ${codeData.safetyFactor}`,
                `<strong>Step 1: Material Selection</strong>`,
                `Material: ${matData.name}`,
                `Yield Strength (Syt): ${matData.Syt} N/mm²`,
                `Ultimate Strength (Sut): ${matData.Sut} N/mm²`,
                `<strong>Step 2: Design Stress</strong>`,
                `Theory: Maximum Shear Stress (von Mises)`,
                `Design Stress: <code class="formula">τd = Syt/(FS×√3)</code> = ${matData.Syt}/(${codeData.safetyFactor}×1.732) = ${tau_design.toFixed(2)} N/mm²`,
                `Allowable (keyed): <code class="formula">τa = τd × 0.75</code> = ${tau_allow.toFixed(2)} N/mm²`,
                `<strong>Step 3: Loading Analysis</strong>`,
                `Torque (T): ${torque} kN·m = ${T} N·mm`,
                `Bending Moment (M): ${bendingMoment} kN·m = ${M} N·mm`,
                `<strong>Step 4: Equivalent Torque</strong>`,
                `Formula: <code class="formula">Te = √(M² + T²)</code>`,
                `Te = √(${M}² + ${T}²) = ${Te.toFixed(0)} N·mm`,
                `<strong>Step 5: Shaft Diameter (Torsion Equation)</strong>`,
                `Formula: <code class="formula">d³ = 16Te/(π×τa)</code>`,
                `Calculated: d = ${d_calc.toFixed(2)} mm`,
                `Standard: d = ${d_standard} mm`,
                `<strong>Step 6: Stress Verification</strong>`,
                `Actual Stress: <code class="formula">τ = 16Te/(πd³)</code> = ${tau_actual.toFixed(2)} N/mm²`,
                `Allowable: ${tau_allow.toFixed(2)} N/mm²`,
                `Safety Margin: ${safetyMargin.toFixed(2)} ${safetyMargin >= codeData.safetyFactor ? '✓' : '✗'}`,
                `<strong>Step 7: Critical Speed Analysis</strong>`,
                `Operating Speed: ${speed} rpm`,
                `Critical Speed (estimated): ${criticalSpeed.toFixed(0)} rpm`,
                `Speed Ratio: ${speedRatio.toFixed(2)}`,
                resonanceWarning ?
                    `⚠ CRITICAL: Operating near resonance (0.7-1.3 range)` :
                    `✓ Safe: Operating away from critical speed`,
                `<strong>Step 8: Power Capacity</strong>`,
                `Power: <code class="formula">P = 2πNT/60</code> = ${powerCapacity.toFixed(2)} kW`,
                `<strong>Engineering Summary:</strong>`,
                `Recommended shaft: ${d_standard}mm ø ${matData.name}`,
                `This design ${safetyMargin >= codeData.safetyFactor && !resonanceWarning ? 'COMPLIES' : 'REQUIRES REVISION'} with ${codeData.name}`
            ]
        };
    }
};
