// Electrical Engineering Calculators
const ElectricalCalculators = {
    // Load Calculation
    loadCalculation: (power, voltage, powerFactor, systemType) => {
        const pf = powerFactor || 0.85;
        let current;

        if (systemType === '3phase') {
            current = (power * 1000) / (Math.sqrt(3) * voltage * pf);
        } else {
            current = (power * 1000) / (voltage * pf);
        }

        const apparentPower = power / pf;

        return {
            current: current.toFixed(2),
            apparentPower: apparentPower.toFixed(2),
            powerFactor: pf
        };
    },

    // Cable Sizing - Enhanced with Code Compliance
    cableSizing: (current, length, voltageSystem, standard = 'IEC', circuitType = 'power', installMethod = 'conduit') => {
        // Validate inputs
        if (!current || current <= 0) {
            throw new Error('Load Current is required and must be greater than 0');
        }
        if (!length || length <= 0) {
            throw new Error('Cable Length is required and must be greater than 0');
        }
        if (!voltageSystem || voltageSystem <= 0) {
            throw new Error('System Voltage is required and must be greater than 0');
        }
        
        // Get code requirements
        const codeData = EngineeringStandards.codes.electrical[standard];
        if (!codeData) {
            throw new Error('Invalid design standard: ' + standard + '. Please select a valid standard (IEC, NEC, BS7671, AS3000)');
        }
        const maxVdrop = circuitType === 'lighting' ? 3 : 5; // % based on circuit type
        
        // Installation method derating factors
        const deratingFactors = {
            'conduit': 0.8,
            'cableTray': 0.85,
            'directBuried': 0.9,
            'openAir': 1.0
        };
        const deratingFactor = deratingFactors[installMethod] || 0.8;
        
        // Apply safety and derating
        const designCurrent = current * 1.25 / deratingFactor;

        // Use IEC standard cable table
        const cableTable = EngineeringStandards.wireData.IEC.sizes;
        const suitableCable = cableTable.find(cable => cable.xlpe >= designCurrent);

        if (!suitableCable) {
            return {
                error: 'Current too high. Consider parallel cables or larger system.',
                designCode: codeData.name
            };
        }

        // Calculate voltage drop using accurate resistance
        // R = ρ × L / A, where ρ = 0.0172 Ω·mm²/m for copper at 20°C
        const resistance = (0.0172 * length) / suitableCable.mm2;
        const reactance = 0.08 * length / 1000; // Simplified inductive reactance
        const impedance = Math.sqrt(Math.pow(resistance, 2) + Math.pow(reactance, 2));
        
        // For 3-phase: Vd = √3 × I × Z
        const voltageDrop = Math.sqrt(3) * current * impedance;
        const voltageDropPercent = (voltageDrop / voltageSystem) * 100;
        
        // Compliance check
        const compliant = voltageDropPercent <= maxVdrop;
        
        // Power loss calculation
        const powerLoss = 3 * Math.pow(current, 2) * resistance; // 3-phase loss in watts

        return {
            cableSize: suitableCable.mm2 + ' mm²',
            ampacity: suitableCable.xlpe + ' A (XLPE insulation)',
            designCurrent: designCurrent.toFixed(2) + ' A',
            deratingFactor: (deratingFactor * 100) + '%',
            voltageDrop: voltageDrop.toFixed(2) + ' V',
            voltageDropPercent: voltageDropPercent.toFixed(2) + '%',
            maxAllowedDrop: maxVdrop + '%',
            compliance: compliant ? '✓ Compliant with ' + codeData.name : '✗ Exceeds code limits',
            powerLoss: powerLoss.toFixed(2) + ' W',
            designCode: codeData.name + ' - ' + codeData.reference,
            logic: [
                `<strong>Code Compliance Check</strong>`,
                `Standard: ${codeData.name} (${codeData.reference})`,
                `Circuit Type: ${circuitType.charAt(0).toUpperCase() + circuitType.slice(1)}`,
                `Max Voltage Drop: ${maxVdrop}% per code`,
                `<strong>Step 1: Design Current</strong>`,
                `Design Current: <code class="formula">Ib × 1.25 / Derating</code> = ${current} × 1.25 / ${deratingFactor} = ${designCurrent.toFixed(2)} A`,
                `Installation Method: ${installMethod} (Factor: ${deratingFactor})`,
                `<strong>Step 2: Cable Selection</strong>`,
                `Selected: ${suitableCable.mm2} mm² with ${suitableCable.xlpe}A capacity`,
                `<strong>Step 3: Voltage Drop Verification</strong>`,
                `Resistance: <code class="formula">R = ρ×L/A</code> = 0.0172 × ${length} / ${suitableCable.mm2} = ${resistance.toFixed(4)} Ω`,
                `Voltage Drop: <code class="formula">Vd = √3 × I × Z</code> = ${voltageDrop.toFixed(2)} V (${voltageDropPercent.toFixed(2)}%)`,
                `Result: ${compliant ? '✓ PASS' : '✗ FAIL'} - ${compliant ? 'Within' : 'Exceeds'} ${maxVdrop}% limit`
            ]
        };
    },

    // Transformer Sizing - Enhanced with IEEE/IEC Standards
    transformerSizing: (totalLoad, growthFactor = 1.25, efficiency = 0.98, standard = 'IEC', coolingType = 'ONAN') => {
        // Design per IEC 60076 or IEEE C57
        const codeData = {
            IEC: { name: 'IEC 60076', ref: 'IEC 60076-1:2011 - Power Transformers' },
            IEEE: { name: 'IEEE C57.12.00', ref: 'IEEE C57.12.00-2015 - General Requirements' }
        };
        const code = codeData[standard] || codeData.IEC;

        // Diversity factors by load type
        const diversityFactor = 0.8; // Typical for mixed loads
        const diversifiedLoad = totalLoad * diversityFactor;

        // Future growth consideration
        const futureLoad = diversifiedLoad * growthFactor;

        // Account for transformer losses
        const requiredKVA = futureLoad / efficiency;

        // Standard transformer sizes (IEC and IEEE)
        const standardSizes = [15, 25, 30, 50, 75, 100, 150, 200, 250, 300, 400, 500, 630, 750, 1000, 1250, 1500, 1600, 2000, 2500, 3150, 4000, 5000];

        const selectedSize = standardSizes.find(size => size >= requiredKVA) || standardSizes[standardSizes.length - 1];

        // Loading calculations
        const actualLoading = (totalLoad / selectedSize) * 100;
        const futureLoading = (futureLoad / selectedSize) * 100;
        const optimalLoading = futureLoading >= 50 && futureLoading <= 80;

        // Loss calculations (simplified)
        const noLoadLoss = selectedSize * 0.002; // ~0.2% of rating
        const loadLoss = selectedSize * 0.01 * Math.pow(actualLoading / 100, 2); // Copper losses
        const totalLoss = noLoadLoss + loadLoss;

        // Efficiency at actual loading
        const outputPower = totalLoad;
        const inputPower = outputPower + totalLoss;
        const actualEfficiency = (outputPower / inputPower) * 100;

        // Temperature rise (cooling type dependent)
        const coolingData = {
            ONAN: { name: 'Oil Natural Air Natural', tempRise: 60 },
            ONAF: { name: 'Oil Natural Air Forced', tempRise: 65 },
            OFAF: { name: 'Oil Forced Air Forced', tempRise: 65 },
            OFWF: { name: 'Oil Forced Water Forced', tempRise: 55 }
        };
        const cooling = coolingData[coolingType] || coolingData.ONAN;

        // Impedance (typical values)
        const impedancePercent = selectedSize <= 1000 ? 4 : selectedSize <= 2500 ? 6 : 8;

        // Short circuit capacity
        const faultCurrent = (selectedSize * 1000) / (Math.sqrt(3) * 400 * (impedancePercent / 100));

        return {
            designStandard: code.name,
            totalConnectedLoad: totalLoad.toFixed(2) + ' kW',
            diversifiedLoad: diversifiedLoad.toFixed(2) + ' kW',
            futureLoad: futureLoad.toFixed(2) + ' kW',
            requiredKVA: requiredKVA.toFixed(2) + ' kVA',
            standardSize: selectedSize + ' kVA',
            currentLoading: actualLoading.toFixed(1) + '%',
            futureLoading: futureLoading.toFixed(1) + '%',
            loadingStatus: optimalLoading ? '✓ Optimal (50-80%)' : futureLoading > 80 ? '⚠ High (>80%)' : '○ Low (<50%)',
            noLoadLoss: noLoadLoss.toFixed(2) + ' kW',
            loadLoss: loadLoss.toFixed(2) + ' kW',
            totalLoss: totalLoss.toFixed(2) + ' kW',
            actualEfficiency: actualEfficiency.toFixed(2) + '%',
            coolingType: cooling.name,
            tempRise: cooling.tempRise + '°C',
            impedance: impedancePercent + '%',
            faultCurrent: (faultCurrent / 1000).toFixed(2) + ' kA',
            logic: [
                `<strong>Design Standard: ${code.name}</strong>`,
                `Reference: ${code.ref}`,
                `<strong>Step 1: Load Assessment</strong>`,
                `Connected Load: ${totalLoad} kW`,
                `Diversity Factor: ${diversityFactor} (${(diversityFactor * 100)}%)`,
                `Diversified Load: <code class="formula">LD = L × DF</code> = ${totalLoad} × ${diversityFactor} = ${diversifiedLoad.toFixed(2)} kW`,
                `<strong>Step 2: Future Growth</strong>`,
                `Growth Factor: ${growthFactor} (${((growthFactor - 1) * 100).toFixed(0)}% increase)`,
                `Future Load: <code class="formula">LF = LD × GF</code> = ${diversifiedLoad.toFixed(2)} × ${growthFactor} = ${futureLoad.toFixed(2)} kW`,
                `<strong>Step 3: Transformer Rating</strong>`,
                `Efficiency: ${efficiency} (${(efficiency * 100)}%)`,
                `Required kVA: <code class="formula">S = LF / η</code> = ${futureLoad.toFixed(2)} / ${efficiency} = ${requiredKVA.toFixed(2)} kVA`,
                `Standard Size: ${selectedSize} kVA`,
                `<strong>Step 4: Loading Analysis</strong>`,
                `Current Loading: <code class="formula">(L / S) × 100</code> = ${actualLoading.toFixed(1)}%`,
                `Future Loading: ${futureLoading.toFixed(1)}%`,
                `Status: ${optimalLoading ? '✓ Optimal range (50-80%)' : futureLoading > 80 ? '⚠ Consider larger size' : '○ Underutilized'}`,
                `<strong>Step 5: Loss Calculation</strong>`,
                `No-Load Loss: ~0.2% of rating = ${noLoadLoss.toFixed(2)} kW`,
                `Load Loss: <code class="formula">P_cu = P_rated × (L%)²</code> = ${loadLoss.toFixed(2)} kW`,
                `Total Loss: ${totalLoss.toFixed(2)} kW`,
                `Actual Efficiency: ${actualEfficiency.toFixed(2)}%`,
                `<strong>Step 6: Technical Specifications</strong>`,
                `Cooling: ${cooling.name} (${coolingType})`,
                `Temperature Rise: ${cooling.tempRise}°C (per ${standard})`,
                `Impedance: ${impedancePercent}% (typical for ${selectedSize} kVA)`,
                `Fault Current: ${(faultCurrent / 1000).toFixed(2)} kA`,
                `<strong>Engineering Recommendations:</strong>`,
                `Transformer loading ${futureLoading.toFixed(1)}% at full future load.`,
                `Consider ${coolingType} cooling for ${selectedSize} kVA rating.`,
                `Verify protection coordination with ${(faultCurrent / 1000).toFixed(2)} kA fault level.`,
                `Install temperature monitoring (Winding + Oil temp) per ${code.name}.`
            ]
        };
    },

    // Power Factor Correction
    powerFactorCorrection: (activePower, currentPF, targetPF, voltage = 400, standard = 'IEC') => {
        // Power factor correction per IEEE 1459 / IEC 61921
        const codeData = {
            name: standard === 'IEC' ? 'IEC 61921' : 'IEEE 1459',
            reference: standard === 'IEC' ? 'IEC 61921:2017 - Power capacitors' : 'IEEE 1459-2010'
        };

        // Convert power factors to angles
        const currentAngle = Math.acos(currentPF);
        const targetAngle = Math.acos(targetPF);
        
        // Calculate reactive powers
        const currentReactivePower = activePower * Math.tan(currentAngle);
        const targetReactivePower = activePower * Math.tan(targetAngle);
        const requiredKVAR = currentReactivePower - targetReactivePower;

        // Apparent powers
        const currentKVA = activePower / currentPF;
        const targetKVA = activePower / targetPF;
        const kVAReduction = currentKVA - targetKVA;

        // Calculate current before and after correction
        const currentBefore = (currentKVA * 1000) / (Math.sqrt(3) * voltage);
        const currentAfter = (targetKVA * 1000) / (Math.sqrt(3) * voltage);
        const currentReduction = currentBefore - currentAfter;
        const currentReductionPercent = (currentReduction / currentBefore) * 100;

        // Energy savings estimate (simplified)
        const lineResistance = 0.1; // Assumed 0.1 ohm line resistance
        const powerLossBefore = 3 * Math.pow(currentBefore, 2) * lineResistance;
        const powerLossAfter = 3 * Math.pow(currentAfter, 2) * lineResistance;
        const powerLossSaving = powerLossBefore - powerLossAfter;

        // Capacitor bank sizing
        const standardCapacitorSizes = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300];
        const selectedCapacitorSize = standardCapacitorSizes.find(size => size >= Math.abs(requiredKVAR)) || 300;

        // Cost benefit analysis (simplified)
        const monthlySavingKWH = powerLossSaving * 720; // 720 hours/month
        const costPerKWH = 0.15; // $0.15 per kWh (adjustable)
        const monthlySaving = monthlySavingKWH * costPerKWH;

        return {
            requiredKVAR: Math.abs(requiredKVAR).toFixed(2) + ' kVAR',
            selectedCapacitorSize: selectedCapacitorSize + ' kVAR',
            currentReactivePower: currentReactivePower.toFixed(2) + ' kVAR',
            targetReactivePower: targetReactivePower.toFixed(2) + ' kVAR',
            currentKVA: currentKVA.toFixed(2) + ' kVA',
            targetKVA: targetKVA.toFixed(2) + ' kVA',
            kVAReduction: kVAReduction.toFixed(2) + ' kVA',
            currentBefore: currentBefore.toFixed(2) + ' A',
            currentAfter: currentAfter.toFixed(2) + ' A',
            currentReduction: currentReduction.toFixed(2) + ' A (' + currentReductionPercent.toFixed(1) + '%)',
            powerLossSaving: powerLossSaving.toFixed(2) + ' kW',
            monthlySaving: monthlySaving.toFixed(2) + ' USD/month',
            designStandard: codeData.name,
            logic: [
                `<strong>Design Standard: ${codeData.name}</strong>`,
                `Reference: ${codeData.reference}`,
                `<strong>Step 1: Current Power Factor Analysis</strong>`,
                `Active Power (P): ${activePower} kW`,
                `Current Power Factor: ${currentPF}`,
                `Current Angle: <code class="formula">φ₁ = cos⁻¹(${currentPF})</code> = ${(currentAngle * 180 / Math.PI).toFixed(2)}°`,
                `<strong>Step 2: Reactive Power Calculation</strong>`,
                `Current Reactive Power: <code class="formula">Q₁ = P × tan(φ₁)</code>`,
                `Q₁ = ${activePower} × tan(${(currentAngle * 180 / Math.PI).toFixed(2)}°) = ${currentReactivePower.toFixed(2)} kVAR`,
                `Current Apparent Power: <code class="formula">S₁ = P / cos(φ₁)</code> = ${currentKVA.toFixed(2)} kVA`,
                `<strong>Step 3: Target Power Factor</strong>`,
                `Target Power Factor: ${targetPF}`,
                `Target Angle: <code class="formula">φ₂ = cos⁻¹(${targetPF})</code> = ${(targetAngle * 180 / Math.PI).toFixed(2)}°`,
                `Target Reactive Power: <code class="formula">Q₂ = P × tan(φ₂)</code> = ${targetReactivePower.toFixed(2)} kVAR`,
                `Target Apparent Power: ${targetKVA.toFixed(2)} kVA`,
                `<strong>Step 4: Required Capacitor Size</strong>`,
                `Formula: <code class="formula">Qc = Q₁ - Q₂</code>`,
                `Qc = ${currentReactivePower.toFixed(2)} - ${targetReactivePower.toFixed(2)} = ${Math.abs(requiredKVAR).toFixed(2)} kVAR`,
                `Standard Capacitor: ${selectedCapacitorSize} kVAR`,
                `<strong>Step 5: Current Reduction</strong>`,
                `Current Before: <code class="formula">I₁ = S₁/(√3×V)</code> = ${currentBefore.toFixed(2)} A`,
                `Current After: <code class="formula">I₂ = S₂/(√3×V)</code> = ${currentAfter.toFixed(2)} A`,
                `Reduction: ${currentReduction.toFixed(2)} A (${currentReductionPercent.toFixed(1)}%)`,
                `<strong>Step 6: Energy Savings</strong>`,
                `Power Loss Before: <code class="formula">P_loss1 = 3×I₁²×R</code> = ${powerLossBefore.toFixed(2)} kW`,
                `Power Loss After: <code class="formula">P_loss2 = 3×I₂²×R</code> = ${powerLossAfter.toFixed(2)} kW`,
                `Loss Reduction: ${powerLossSaving.toFixed(2)} kW`,
                `Monthly Saving: ${monthlySavingKWH.toFixed(0)} kWh × $${costPerKWH}/kWh = $${monthlySaving.toFixed(2)}`,
                `<strong>Engineering Note:</strong>`,
                `Capacitor bank reduces line current by ${currentReductionPercent.toFixed(1)}%.`,
                `Consider harmonic filters if non-linear loads exceed 20%.`,
                `Install detuned reactors (6% or 7%) to prevent resonance.`
            ]
        };
    },

    // Generator Sizing
    generatorSizing: (runningLoad, startingLoad, altitude = 0, temperature = 25, fuelType = 'diesel') => {
        // ISO 8528 / NFPA 110 Generator Sizing with Derating Factors
        
        // Starting load multiplier based on motor starting method
        const startingMultiplier = 3.0; // DOL starting (conservative)
        const startingKVA = startingLoad * startingMultiplier;
        
        // Total load requirement
        const totalKVA = runningLoad + startingKVA;
        
        // Derating factors per ISO 8528-1
        // Altitude derating: 4% per 500m above 1000m
        let altitudeDeratingFactor = 1.0;
        if (altitude > 1000) {
            const excessAltitude = altitude - 1000;
            altitudeDeratingFactor = 1 - (excessAltitude / 500 * 0.04);
        }
        
        // Temperature derating: Power reduces above 25°C
        let temperatureDeratingFactor = 1.0;
        if (temperature > 25) {
            temperatureDeratingFactor = 1 - ((temperature - 25) / 10 * 0.01);
        }
        
        // Combined derating
        const combinedDeratingFactor = altitudeDeratingFactor * temperatureDeratingFactor;
        
        // Required generator capacity (before derating)
        const requiredKVA = totalKVA / combinedDeratingFactor;
        
        // Standard generator sizes per ISO 8528
        const standardSizes = [10, 15, 20, 30, 45, 60, 75, 80, 100, 125, 150, 175, 200, 250, 300, 350, 400, 500, 625, 750, 1000, 1250, 1500, 2000];
        const selectedSize = standardSizes.find(size => size >= requiredKVA) || 2000;
        
        // Actual loading percentage
        const loadingPercent = (totalKVA / (selectedSize * combinedDeratingFactor)) * 100;
        const loadingStatus = loadingPercent < 70 ? '✓ Good (30% reserve)' : loadingPercent < 85 ? '⚠ Adequate' : '✗ Overloaded';
        
        // Fuel consumption estimation
        const fuelConsumptionFactors = {
            diesel: 0.22, // L/kWh at 75% load
            gas: 0.35,    // m³/kWh
            hfo: 0.25     // L/kWh (Heavy Fuel Oil)
        };
        const fuelFactor = fuelConsumptionFactors[fuelType] || 0.22;
        const estimatedFuelConsumption = (runningLoad * 0.8) * fuelFactor; // At 80% PF
        
        // Runtime based on fuel tank (typical 8-hour capacity)
        const typicalTankSize = selectedSize * 0.6; // Liters (rule of thumb)
        const runtime = typicalTankSize / estimatedFuelConsumption;
        
        // Sound power level (ISO 8528-10)
        const soundPowerLevel = 95 + (10 * Math.log10(selectedSize / 100)); // dB(A)
        const soundPressureAt7m = soundPowerLevel - 17; // At 7m distance
        const soundCompliance = soundPressureAt7m < 75 ? '✓ Residential compliant (<75 dB)' : '⚠ May require enclosure';
        
        // Alternator specification
        const alternatorType = selectedSize < 100 ? '2-pole (3000/3600 RPM)' : '4-pole (1500/1800 RPM)';
        const voltageRegulation = '±1% (Automatic Voltage Regulator)';
        
        // Starting method
        let startingMethod = '';
        if (selectedSize <= 30) startingMethod = 'Electric start (12V battery)';
        else if (selectedSize <= 200) startingMethod = 'Electric start (24V battery)';
        else startingMethod = 'Electric start (24V/48V battery bank)';

        return {
            designStandard: 'ISO 8528-1:2018 / NFPA 110:2019',
            runningLoad: runningLoad.toFixed(2) + ' kVA',
            startingLoad: startingLoad.toFixed(2) + ' kVA',
            startingMethod: 'DOL (3× multiplier)',
            totalLoadRequirement: totalKVA.toFixed(2) + ' kVA',
            altitude: altitude + ' m' + (altitude > 1000 ? ' ⚠ Derating required' : ''),
            altitudeDerating: (altitudeDeratingFactor * 100).toFixed(1) + '%',
            ambientTemperature: temperature + ' °C' + (temperature > 25 ? ' ⚠ Derating required' : ''),
            temperatureDerating: (temperatureDeratingFactor * 100).toFixed(1) + '%',
            combinedDerating: (combinedDeratingFactor * 100).toFixed(1) + '%',
            requiredGenKVA: requiredKVA.toFixed(2) + ' kVA (at site conditions)',
            recommendedSize: selectedSize + ' kVA',
            generatorType: fuelType.toUpperCase() + ' Generator Set',
            alternatorSpec: alternatorType,
            voltageRegulation: voltageRegulation,
            startingSystem: startingMethod,
            actualLoading: loadingPercent.toFixed(1) + '%',
            loadingStatus: loadingStatus,
            reserveCapacity: ((selectedSize * combinedDeratingFactor - totalKVA) / (selectedSize * combinedDeratingFactor) * 100).toFixed(1) + '%',
            fuelConsumption: estimatedFuelConsumption.toFixed(2) + ' L/h (or m³/h)',
            typicalTankSize: typicalTankSize.toFixed(0) + ' L',
            estimatedRuntime: runtime.toFixed(1) + ' hours (full tank)',
            soundPowerLevel: soundPowerLevel.toFixed(1) + ' dB(A) (ISO 8528-10)',
            soundPressureAt7m: soundPressureAt7m.toFixed(1) + ' dB(A) at 7m',
            soundCompliance: soundCompliance,
            logic: [
                `<strong>Step 1: Calculate Starting Load Requirements</strong>`,
                `<code class="formula">Starting kVA = Starting Load × Multiplier</code>`,
                `For Direct-On-Line (DOL) starting: Multiplier = 3.0`,
                `Starting kVA = ${startingLoad} × 3.0 = ${startingKVA.toFixed(2)} kVA`,
                
                `<strong>Step 2: Calculate Total Load Requirement</strong>`,
                `<code class="formula">Total kVA = Running Load + Starting kVA</code>`,
                `Total kVA = ${runningLoad} + ${startingKVA.toFixed(2)} = ${totalKVA.toFixed(2)} kVA`,
                
                `<strong>Step 3: Apply Altitude Derating (ISO 8528-1)</strong>`,
                altitude > 1000 ? 
                    `Altitude ${altitude}m exceeds 1000m baseline` : 
                    `Altitude ${altitude}m: No derating required (≤1000m)`,
                altitude > 1000 ? 
                    `<code class="formula">Derating = 4% per 500m above 1000m</code>` : '',
                altitude > 1000 ? 
                    `Excess altitude = ${altitude - 1000}m → Derating = ${((1 - altitudeDeratingFactor) * 100).toFixed(1)}%` : '',
                `Altitude derating factor = ${(altitudeDeratingFactor * 100).toFixed(1)}%`,
                
                `<strong>Step 4: Apply Temperature Derating</strong>`,
                temperature > 25 ? 
                    `Temperature ${temperature}°C exceeds 25°C baseline` :
                    `Temperature ${temperature}°C: No derating required (≤25°C)`,
                temperature > 25 ? 
                    `<code class="formula">Derating = 1% per 10°C above 25°C</code>` : '',
                temperature > 25 ? 
                    `Temperature excess = ${temperature - 25}°C → Derating = ${((1 - temperatureDeratingFactor) * 100).toFixed(1)}%` : '',
                `Temperature derating factor = ${(temperatureDeratingFactor * 100).toFixed(1)}%`,
                
                `<strong>Step 5: Calculate Required Generator Capacity</strong>`,
                `<code class="formula">Required kVA = Total kVA / (Altitude Factor × Temp Factor)</code>`,
                `Required kVA = ${totalKVA.toFixed(2)} / (${altitudeDeratingFactor.toFixed(3)} × ${temperatureDeratingFactor.toFixed(3)})`,
                `Required kVA = ${totalKVA.toFixed(2)} / ${combinedDeratingFactor.toFixed(3)} = ${requiredKVA.toFixed(2)} kVA`,
                
                `<strong>Step 6: Select Standard Generator Size</strong>`,
                `Standard sizes per ISO 8528: 10, 15, 20, 30, 45, 60, 75, 80, 100...kVA`,
                `Selected: ${selectedSize} kVA ${selectedSize > requiredKVA * 1.3 ? '(oversized for future growth)' : ''}`,
                
                `<strong>Step 7: Verify Loading</strong>`,
                `<code class="formula">Loading% = (Total kVA / Derated Capacity) × 100</code>`,
                `Derated capacity = ${selectedSize} × ${(combinedDeratingFactor * 100).toFixed(1)}% = ${(selectedSize * combinedDeratingFactor).toFixed(2)} kVA`,
                `Loading = (${totalKVA.toFixed(2)} / ${(selectedSize * combinedDeratingFactor).toFixed(2)}) × 100 = ${loadingPercent.toFixed(1)}%`,
                `Status: ${loadingStatus}`,
                loadingPercent > 85 ? `⚠ Loading exceeds 85% - consider next size up` : `✓ Loading within recommended 70-85% range`,
                
                `<strong>Step 8: Fuel Consumption Estimate</strong>`,
                `<code class="formula">Fuel = kW × Load Factor × Consumption Factor</code>`,
                `For ${fuelType.toUpperCase()}: ${fuelFactor} L/kWh at 75% load`,
                `Fuel consumption = ${(runningLoad * 0.8).toFixed(2)} kW × ${fuelFactor} = ${estimatedFuelConsumption.toFixed(2)} L/h`,
                `Runtime = Tank size / Consumption = ${typicalTankSize.toFixed(0)}L / ${estimatedFuelConsumption.toFixed(2)}L/h = ${runtime.toFixed(1)} hours`,
                
                `<strong>Step 9: Sound Level Check (ISO 8528-10)</strong>`,
                `<code class="formula">LwA = 95 + 10 × log₁₀(kVA/100)</code>`,
                `Sound Power Level = 95 + 10 × log₁₀(${selectedSize}/100) = ${soundPowerLevel.toFixed(1)} dB(A)`,
                `Sound Pressure at 7m = ${soundPowerLevel.toFixed(1)} - 17 = ${soundPressureAt7m.toFixed(1)} dB(A)`,
                `${soundCompliance}`,
                
                `<strong>Engineering Recommendations:</strong>`,
                `• ISO 8528-1:2018 reciprocating internal combustion engine driven AC generators`,
                `• NFPA 110:2019 emergency and standby power systems`,
                `• Reserve capacity: ${((selectedSize * combinedDeratingFactor - totalKVA) / (selectedSize * combinedDeratingFactor) * 100).toFixed(1)}% available for future loads`,
                selectedSize < 100 ? `• Single-bearing alternator suitable for this size` : `• Two-bearing alternator recommended for ≥100kVA`,
                soundPressureAt7m > 75 ? `• Install acoustic enclosure or locate >15m from occupied areas` : `• Sound levels acceptable for most installations`,
                altitude > 1500 ? `• Consider turbocharged engine for high altitude operation` : '',
                `• Install automatic transfer switch (ATS) per NFPA 110 Section 6.4`,
                `• Fuel tank capacity for minimum 8-hour runtime (${typicalTankSize.toFixed(0)}L)`,
                `• Weekly automatic test run: 30 minutes at 30% load minimum`,
                `• Annual load bank test to verify rated capacity per ISO 8528-5`
            ].filter(Boolean)
        };
    },

    // Short Circuit Analysis - Enhanced with IEC 60909
    shortCircuit: (voltage, transformerKVA, impedance, standard = 'IEC') => {
        // Fault current calculation per IEC 60909
        const codeData = standard === 'IEC' ? 
            { name: 'IEC 60909', ref: 'IEC 60909-0:2016' } : 
            { name: 'IEEE 1584', ref: 'IEEE 1584-2018' };
        
        const baseKVA = transformerKVA;
        const zPercent = impedance / 100;
        
        // Maximum fault current (at transformer terminals)
        const faultCurrent = (baseKVA * 1000) / (Math.sqrt(3) * voltage * zPercent);
        
        // Prospective Short Circuit Current (PSCC)
        const pscc = faultCurrent / 1000; // in kA
        
        // Breaking capacity required (with safety margin)
        const breakingCapacity = pscc * 1.5; // 50% safety factor
        
        // Device selection based on fault level
        let deviceType = '';
        let icn = 0; // Rated breaking capacity
        if (breakingCapacity <= 6) {
            deviceType = 'MCB (Miniature Circuit Breaker)';
            icn = Math.ceil(breakingCapacity / 3) * 3; // Round up to 3, 6, 10 kA
        } else if (breakingCapacity <= 50) {
            deviceType = 'MCCB (Molded Case Circuit Breaker)';
            icn = Math.ceil(breakingCapacity / 10) * 10; // Round up to 10, 25, 35, 50 kA
        } else if (breakingCapacity <= 100) {
            deviceType = 'ACB (Air Circuit Breaker)';
            icn = Math.ceil(breakingCapacity / 20) * 20; // Round up to 65, 80, 100 kA
        } else {
            deviceType = 'VCB (Vacuum Circuit Breaker)';
            icn = Math.ceil(breakingCapacity / 25) * 25;
        }
        
        // Let-through energy (for protection coordination)
        const clearingTime = 0.02; // Assume 20ms clearing time
        const letThroughEnergy = Math.pow(pscc * 1000, 2) * clearingTime;

        return {
            faultCurrent: faultCurrent.toFixed(2) + ' A',
            psccKA: pscc.toFixed(2) + ' kA',
            breakingCapacity: breakingCapacity.toFixed(2) + ' kA',
            deviceType: deviceType,
            recommendedIcn: icn + ' kA',
            letThroughEnergy: (letThroughEnergy / 1e6).toFixed(2) + ' MA²s',
            designCode: codeData.name + ' - ' + codeData.ref,
            logic: [
                `<strong>Fault Current Calculation (${codeData.name})</strong>`,
                `Base Formula: <code class="formula">If = S / (√3 × V × Z%)</code>`,
                `Transformer Rating: ${baseKVA} kVA`,
                `System Voltage: ${voltage} V`,
                `Impedance: ${(zPercent * 100).toFixed(1)}%`,
                `<strong>Step 1: Calculate Fault Current</strong>`,
                `If = ${baseKVA} × 1000 / (√3 × ${voltage} × ${zPercent})`,
                `If = ${faultCurrent.toFixed(2)} A = ${pscc.toFixed(2)} kA`,
                `<strong>Step 2: Required Breaking Capacity</strong>`,
                `With 50% safety margin: ${breakingCapacity.toFixed(2)} kA`,
                `<strong>Step 3: Device Selection</strong>`,
                `Recommended: ${deviceType}`,
                `Minimum Rating (Icn): ${icn} kA`,
                `<strong>Critical: Verify actual impedance from transformer nameplate!</strong>`
            ]
        };
    },

    // Lighting Design (Lumen Method)
    lightingDesign: (roomLength, roomWidth, roomHeight, targetLux, lightingType = 'led') => {
        // IEC 60598 / IESNA RP-1 Lighting Design using Lumen Method
        const area = roomLength * roomWidth;
        const workingPlaneHeight = 0.8; // Standard working plane
        const mountingHeight = roomHeight - workingPlaneHeight;
        
        // Room Index (Cavity Ratio)
        const roomIndex = (roomLength * roomWidth) / ((roomLength + roomWidth) * mountingHeight);
        
        // Classify room geometry
        let roomType = '';
        if (roomIndex < 1) roomType = 'Narrow/Deep room';
        else if (roomIndex < 2) roomType = 'Average room';
        else if (roomIndex < 3) roomType = 'Wide/Shallow room';
        else roomType = 'Large open space';

        // Light fixture specifications
        const lightTypes = {
            led: { 
                lumensPerFixture: 4000, 
                wattage: 40, 
                uf: 0.5, 
                lifespan: 50000,
                efficacy: 100,
                name: 'LED (High Efficiency)'
            },
            fluorescent: { 
                lumensPerFixture: 3200, 
                wattage: 58, 
                uf: 0.45, 
                lifespan: 20000,
                efficacy: 55,
                name: 'Fluorescent T8'
            },
            halogen: { 
                lumensPerFixture: 2000, 
                wattage: 100, 
                uf: 0.4, 
                lifespan: 2000,
                efficacy: 20,
                name: 'Halogen Incandescent'
            }
        };

        const selectedType = lightTypes[lightingType];
        const utilizationFactor = selectedType.uf;
        const maintenanceFactor = 0.8; // Light loss factor

        // Total lumens required (Lumen Method)
        const totalLumens = (targetLux * area) / (utilizationFactor * maintenanceFactor);

        // Number of fixtures
        const numFixtures = Math.ceil(totalLumens / selectedType.lumensPerFixture);

        // Actual illuminance achieved
        const actualLux = (numFixtures * selectedType.lumensPerFixture * utilizationFactor * maintenanceFactor) / area;

        // Fixture spacing
        const spacingBetweenFixtures = Math.sqrt(area / numFixtures);
        const spacingToMountingHeight = spacingBetweenFixtures / mountingHeight;
        const uniformityGood = spacingToMountingHeight <= 1.5;

        // Power consumption
        const totalWattage = numFixtures * selectedType.wattage;
        const wattPerSqM = totalWattage / area;

        // Energy cost (assuming 10 hours/day, 365 days, $0.12/kWh)
        const annualEnergy = (totalWattage / 1000) * 10 * 365; // kWh/year
        const annualCost = annualEnergy * 0.12;

        // Recommended illuminance levels per IEC
        let applicationNote = '';
        if (targetLux < 100) applicationNote = 'Storage, corridors';
        else if (targetLux < 300) applicationNote = 'General offices, classrooms';
        else if (targetLux < 500) applicationNote = 'Technical drawing, laboratories';
        else if (targetLux < 750) applicationNote = 'Detailed work, inspection';
        else applicationNote = 'Precision work, surgery';

        return {
            designStandard: 'IEC 60598 / IESNA RP-1-12 Lumen Method',
            lightingType: selectedType.name,
            roomDimensions: `${roomLength} × ${roomWidth} × ${roomHeight} m`,
            floorArea: area.toFixed(2) + ' m²',
            roomIndex: roomIndex.toFixed(2) + ' (' + roomType + ')',
            targetIlluminance: targetLux + ' lux (' + applicationNote + ')',
            requiredLumens: totalLumens.toFixed(0) + ' lm',
            lumensPerFixture: selectedType.lumensPerFixture + ' lm',
            numberOfFixtures: numFixtures,
            fixtureSpacing: spacingBetweenFixtures.toFixed(2) + ' m',
            uniformityRatio: spacingToMountingHeight.toFixed(2) + (uniformityGood ? ' ✓ Good' : ' ⚠ May cause shadows'),
            actualIlluminance: actualLux.toFixed(0) + ' lux',
            illuminanceStatus: actualLux >= targetLux ? '✓ Meets requirement' : '✗ Below target',
            totalPower: totalWattage.toFixed(0) + ' W',
            powerDensity: wattPerSqM.toFixed(2) + ' W/m²',
            efficacy: selectedType.efficacy + ' lm/W',
            annualEnergy: annualEnergy.toFixed(0) + ' kWh/year',
            annualCost: '$' + annualCost.toFixed(2) + '/year',
            fixtureLifespan: (selectedType.lifespan / 1000).toFixed(0) + 'k hours',
            logic: [
                `<strong>Step 1: Calculate Room Index (Cavity Ratio)</strong>`,
                `<code class="formula">RI = (L × W) / ((L + W) × H_m)</code>`,
                `Where H_m = mounting height - working plane = ${roomHeight} - 0.8 = ${mountingHeight} m`,
                `RI = (${roomLength} × ${roomWidth}) / ((${roomLength} + ${roomWidth}) × ${mountingHeight})`,
                `Room Index = ${roomIndex.toFixed(2)} → ${roomType}`,
                
                `<strong>Step 2: Select Utilization Factor based on Room Index</strong>`,
                `For ${roomType} with ${selectedType.name}:`,
                `Utilization Factor (UF) = ${utilizationFactor}`,
                `Maintenance Factor (MF) = ${maintenanceFactor} (accounts for dirt, aging)`,
                
                `<strong>Step 3: Calculate Required Lumens (Lumen Method)</strong>`,
                `<code class="formula">Φ = (E × A) / (UF × MF)</code>`,
                `Where E = target illuminance, A = floor area`,
                `Φ = (${targetLux} lux × ${area.toFixed(2)} m²) / (${utilizationFactor} × ${maintenanceFactor})`,
                `Required Lumens = ${totalLumens.toFixed(0)} lm`,
                
                `<strong>Step 4: Calculate Number of Fixtures</strong>`,
                `<code class="formula">N = Φ_total / Φ_fixture</code>`,
                `N = ${totalLumens.toFixed(0)} / ${selectedType.lumensPerFixture} = ${(totalLumens / selectedType.lumensPerFixture).toFixed(2)}`,
                `Number of fixtures (rounded up) = ${numFixtures}`,
                
                `<strong>Step 5: Determine Fixture Spacing</strong>`,
                `<code class="formula">Spacing = sqrt(Area / N)</code>`,
                `Spacing = sqrt(${area.toFixed(2)} / ${numFixtures}) = ${spacingBetweenFixtures.toFixed(2)} m`,
                `Spacing-to-Mounting-Height ratio = ${spacingToMountingHeight.toFixed(2)}`,
                uniformityGood ? `✓ Ratio ≤ 1.5 ensures good uniformity` : `⚠ Ratio > 1.5 may cause uneven lighting - consider more fixtures`,
                
                `<strong>Step 6: Verify Actual Illuminance</strong>`,
                `<code class="formula">E_actual = (N × Φ_fixture × UF × MF) / A</code>`,
                `E_actual = (${numFixtures} × ${selectedType.lumensPerFixture} × ${utilizationFactor} × ${maintenanceFactor}) / ${area.toFixed(2)}`,
                `Actual Illuminance = ${actualLux.toFixed(0)} lux ${actualLux >= targetLux ? '✓ Meets target' : '✗ Below target'}`,
                
                `<strong>Step 7: Calculate Power & Energy</strong>`,
                `Total Power = ${numFixtures} fixtures × ${selectedType.wattage} W = ${totalWattage} W`,
                `Power Density = ${wattPerSqM.toFixed(2)} W/m² ${wattPerSqM < 15 ? '✓ Energy efficient' : '⚠ High power density'}`,
                `Luminous Efficacy = ${selectedType.efficacy} lm/W ${selectedType.efficacy > 80 ? '✓ High efficiency' : ''}`,
                `Annual Energy (10h/day): ${annualEnergy.toFixed(0)} kWh/year`,
                `Annual Cost (@$0.12/kWh): $${annualCost.toFixed(2)}/year`,
                
                `<strong>Engineering Recommendations:</strong>`,
                `• IEC 60598 standards for fixture safety and performance`,
                `• IESNA RP-1-12 recommended illuminance: ${targetLux} lux for ${applicationNote}`,
                lightingType === 'led' ? `• LED selected: Excellent choice - 100+ lm/W, 50k hour lifespan` : `• Consider LED upgrade: 2.5× more efficient than current selection`,
                `• Fixture spacing ${spacingBetweenFixtures.toFixed(2)}m provides ${uniformityGood ? 'good' : 'marginal'} uniformity`,
                actualLux >= targetLux * 1.1 ? `• Over-lit by ${((actualLux/targetLux - 1) * 100).toFixed(0)}% - consider dimming controls` : '',
                `• Maintain fixtures annually to preserve ${maintenanceFactor} maintenance factor`,
                `• Use daylight sensors and occupancy controls for additional 30-50% energy savings`
            ].filter(Boolean)
        };
    },

    // UPS Sizing
    upsSizing: (totalLoad, runtime, batteryVoltage = 48, efficiency = 0.9) => {
        const powerFactor = 0.8;
        const requiredKVA = totalLoad / (efficiency * powerFactor);
        
        const standardSizes = [1, 2, 3, 5, 6, 10, 15, 20, 30, 40, 60, 80, 100, 120, 160, 200];
        const selectedUPS = standardSizes.find(size => size >= requiredKVA) || 200;
        
        const upsKW = selectedUPS * powerFactor;
        const loadPercent = (totalLoad / upsKW) * 100;
        
        const powerW = totalLoad * 1000;
        const batteryAh = (powerW * runtime) / (batteryVoltage * efficiency);
        
        const numBatteries = batteryVoltage / 12;
        const batteryAhPer = batteryAh;
        
        const standardBatteries = [7, 12, 17, 26, 33, 40, 65, 100, 150, 200];
        const selectedBattery = standardBatteries.find(size => size >= batteryAhPer) || 200;
        
        const rechargeTime = (selectedBattery * numBatteries * batteryVoltage) / (selectedUPS * 1000 * 0.1);
        
        const annualDowntime = 4;
        const annualEnergyCost = totalLoad * annualDowntime * 0.12;
        const upsCost = selectedUPS * 500;
        const batteryCost = numBatteries * selectedBattery * 3;

        return {
            designStandard: 'IEC 62040-3 (UPS Performance)',
            loadKW: totalLoad.toFixed(2) + ' kW',
            requiredKVA: requiredKVA.toFixed(2) + ' kVA',
            recommendedUPS: selectedUPS + ' kVA (Online Double-Conversion)',
            upsKW: upsKW.toFixed(2) + ' kW',
            loadingPercent: loadPercent.toFixed(1) + '%',
            efficiency: (efficiency * 100).toFixed(0) + '%',
            powerFactor: powerFactor.toFixed(2),
            runtimeRequired: runtime + ' hours',
            batteryVoltage: batteryVoltage + ' V DC',
            batteryCapacity: batteryAh.toFixed(2) + ' Ah',
            numberOfBatteries: numBatteries + ' × 12V',
            batterySize: selectedBattery + ' Ah per battery',
            totalBatteryBank: (selectedBattery * numBatteries).toFixed(0) + ' Ah at ' + batteryVoltage + 'V',
            rechargeTime: rechargeTime.toFixed(1) + ' hours (to 90%)',
            estimatedCost: '$' + (upsCost + batteryCost).toFixed(0),
            annualProtectionValue: '$' + annualEnergyCost.toFixed(0) + ' (prevented losses)',
            recommendation: loadPercent > 80 ? 'Consider next size for efficiency' : 'Sizing adequate',
            logic: [
                `Required: <code class="formula">kVA = kW / (η × PF) = ${totalLoad} / (${efficiency} × ${powerFactor}) = ${requiredKVA.toFixed(2)} kVA</code>`,
                `Selected: ${selectedUPS} kVA → ${upsKW.toFixed(2)} kW (at PF=${powerFactor})`,
                `Loading: ${totalLoad} / ${upsKW.toFixed(2)} = ${loadPercent.toFixed(1)}%`,
                `Battery Capacity: <code class="formula">Ah = (P × t) / (V × η)</code>`,
                `Ah = (${powerW} × ${runtime}) / (${batteryVoltage} × ${efficiency}) = ${batteryAh.toFixed(2)} Ah`,
                `Batteries: ${batteryVoltage}V = ${numBatteries} × 12V in series`,
                `Per Battery: ${batteryAhPer.toFixed(2)} Ah → ${selectedBattery} Ah (standard size)`,
                `IEC 62040-3 VFI (Double-Conversion) recommended for critical loads`
            ]
        };
    },

    // Solar PV System
    solarPVSystem: (dailyLoad, sunHours = 5, systemVoltage = 48, efficiency = 0.8) => {
        // Daily energy requirement
        const dailyEnergy = dailyLoad; // kWh

        // PV array size
        const pvArrayKW = (dailyEnergy / (sunHours * efficiency));

        // Number of panels (assuming 300W panels)
        const panelWatt = 300;
        const numPanels = Math.ceil((pvArrayKW * 1000) / panelWatt);

        // Battery bank sizing (for 2 days autonomy)
        const batteryAh = (dailyEnergy * 1000 * 2) / systemVoltage;

        // Charge controller
        const panelCurrent = (pvArrayKW * 1000) / systemVoltage;
        const chargeController = panelCurrent * 1.25; // 25% safety factor

        // Inverter sizing
        const inverterKW = dailyLoad / 5; // Assuming 5 hours usage
        const recommendedInverter = Math.ceil(inverterKW * 1.2); // 20% safety

        return {
            pvArraySize: pvArrayKW.toFixed(2) + ' kW',
            numberOfPanels: numPanels + ' panels (300W each)',
            batteryCapacity: batteryAh.toFixed(0) + ' Ah',
            chargeController: chargeController.toFixed(2) + ' A',
            inverterSize: recommendedInverter + ' kW',
            estimatedCost: '$' + (numPanels * 150 + batteryAh * 2 + recommendedInverter * 500).toFixed(0)
        };
    },

    // Earthing Conductor Sizing
    earthingConductor: (faultCurrent, faultTime = 1) => {
        // K factor for copper = 143
        const kFactor = 143;

        // Minimum conductor size: A = (I × √t) / k
        const minArea = (faultCurrent * Math.sqrt(faultTime)) / kFactor;

        // Standard conductor sizes
        const standardSizes = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
        const selectedSize = standardSizes.find(size => size >= minArea) || 300;

        return {
            minimumArea: minArea.toFixed(2) + ' mm²',
            recommendedSize: selectedSize + ' mm²',
            material: 'Copper',
            faultClearingTime: faultTime + ' second(s)'
        };
    },

    // Busbar Sizing - Enhanced with Detailed Equations
    busbarSizing: (current, busbarsPerPhase = 1, material = 'copper') => {
        // Current density: Copper = 1.2 A/mm² (continuous duty), Aluminum = 0.8 A/mm²
        // Based on IEC 61439 and industry practice
        const materialData = {
            copper: {
                currentDensity: 1.2,
                name: 'Copper',
                conductivity: '100% IACS',
                tempRise: '35°C',
                standard: 'IEC 61439'
            },
            aluminum: {
                currentDensity: 0.8,
                name: 'Aluminum',
                conductivity: '61% IACS',
                tempRise: '35°C',
                standard: 'IEC 61439'
            }
        };

        const matData = materialData[material] || materialData['copper'];
        const currentDensity = matData.currentDensity;
        const currentPerBar = current / busbarsPerPhase;

        // Minimum cross-section area
        const minArea = currentPerBar / currentDensity;

        // Standard busbar sizes (width x thickness in mm)
        const standardSizes = [
            { w: 20, t: 3, area: 60 }, { w: 25, t: 3, area: 75 }, { w: 25, t: 5, area: 125 },
            { w: 30, t: 5, area: 150 }, { w: 40, t: 5, area: 200 }, { w: 50, t: 5, area: 250 },
            { w: 60, t: 5, area: 300 }, { w: 60, t: 10, area: 600 }, { w: 80, t: 10, area: 800 },
            { w: 100, t: 10, area: 1000 }
        ];

        const selectedSize = standardSizes.find(size => size.area >= minArea) || standardSizes[standardSizes.length - 1];

        // Actual current density with selected size
        const actualCurrentDensity = currentPerBar / selectedSize.area;

        // Temperature rise estimate
        const tempRise = (actualCurrentDensity / currentDensity) * 35;

        // Safety margin
        const safetyMargin = (selectedSize.area / minArea).toFixed(2);

        return {
            currentPerBar: currentPerBar.toFixed(2) + ' A',
            minimumArea: minArea.toFixed(2) + ' mm²',
            recommendedSize: selectedSize.w + ' x ' + selectedSize.t + ' mm',
            actualArea: selectedSize.area + ' mm²',
            actualCurrentDensity: actualCurrentDensity.toFixed(2) + ' A/mm²',
            designCurrentDensity: currentDensity + ' A/mm²',
            estimatedTempRise: tempRise.toFixed(1) + '°C',
            safetyMargin: safetyMargin,
            material: matData.name,
            designStandard: matData.standard,
            logic: [
                `<strong>Design Standard: ${matData.standard}</strong>`,
                `Material: ${matData.name} (${matData.conductivity})`,
                `Temperature Rise Limit: ${matData.tempRise} above ambient`,
                `<strong>Step 1: Current Distribution</strong>`,
                `Total Current: ${current} A`,
                `Busbars Per Phase: ${busbarsPerPhase}`,
                `Current Per Bar: <code class="formula">I_bar = I_total / n</code> = ${current} / ${busbarsPerPhase} = ${currentPerBar.toFixed(2)} A`,
                `<strong>Step 2: Current Density Selection</strong>`,
                `Material: ${matData.name}`,
                `Design Current Density: <code class="formula">J = ${currentDensity} A/mm²</code>`,
                `Basis: Continuous duty with ${matData.tempRise} temperature rise`,
                `<strong>Step 3: Minimum Cross-Section Area</strong>`,
                `Formula: <code class="formula">A_min = I_bar / J</code>`,
                `A_min = ${currentPerBar.toFixed(2)} / ${currentDensity} = ${minArea.toFixed(2)} mm²`,
                `<strong>Step 4: Standard Size Selection</strong>`,
                `Selected Size: ${selectedSize.w} mm × ${selectedSize.t} mm`,
                `Actual Area: ${selectedSize.area} mm²`,
                `<strong>Step 5: Verification</strong>`,
                `Actual Current Density: <code class="formula">J_actual = I_bar / A_actual</code>`,
                `J_actual = ${currentPerBar.toFixed(2)} / ${selectedSize.area} = ${actualCurrentDensity.toFixed(2)} A/mm²`,
                `Design Limit: ${currentDensity} A/mm²`,
                `Status: ${actualCurrentDensity <= currentDensity ? '✓ OK' : '✗ Exceeds limit'}`,
                `<strong>Step 6: Temperature Rise Estimate</strong>`,
                `Formula: <code class="formula">ΔT ≈ (J_actual / J_design) × 35°C</code>`,
                `ΔT = (${actualCurrentDensity.toFixed(2)} / ${currentDensity}) × 35 = ${tempRise.toFixed(1)}°C`,
                `<strong>Step 7: Safety Margin</strong>`,
                `Safety Margin: <code class="formula">SM = A_actual / A_min</code> = ${safetyMargin}`,
                `<strong>Engineering Note:</strong>`,
                `This design is based on ${matData.standard} for continuous duty.`,
                `For outdoor installations, consider IP rating and corrosion protection.`,
                `Verify support spacing based on mechanical stress and fault current.`
            ]
        };
    },

    // Motor Starting Analysis
    motorStarting: (motorKW, voltage, startMethod = 'dol', standard = 'IEC', sourceImpedance = 5) => {
        // Motor starting analysis per IEC 60947-4-1 / NEMA MG1
        const codeData = {
            IEC: { name: 'IEC 60947-4-1', ref: 'Low-voltage switchgear - Contactors and starters' },
            NEMA: { name: 'NEMA MG1', ref: 'Motors and Generators' }
        };
        const code = codeData[standard] || codeData.IEC;

        // Motor full load current (3-phase)
        const powerFactor = 0.85;
        const efficiency = 0.90;
        const motorHP = motorKW * 1.341;
        const fullLoadCurrent = (motorKW * 1000) / (Math.sqrt(3) * voltage * powerFactor);

        // Starting method characteristics
        const startingMethods = {
            dol: { 
                name: 'Direct On Line (DOL)',
                currentMultiplier: 6.0,
                torqueMultiplier: 1.0,
                startingTime: 'Fast (2-5s)',
                voltageRequired: 1.0
            },
            starDelta: { 
                name: 'Star-Delta Starter',
                currentMultiplier: 2.0,
                torqueMultiplier: 0.33,
                startingTime: 'Medium (5-10s)',
                voltageRequired: 1.0
            },
            softStarter: { 
                name: 'Soft Starter',
                currentMultiplier: 3.5,
                torqueMultiplier: 0.7,
                startingTime: 'Adjustable (5-30s)',
                voltageRequired: 0.7
            },
            vfd: { 
                name: 'Variable Frequency Drive',
                currentMultiplier: 1.2,
                torqueMultiplier: 1.5,
                startingTime: 'Very Slow (10-60s)',
                voltageRequired: 1.0
            }
        };

        const method = startingMethods[startMethod] || startingMethods.dol;
        const startingCurrent = fullLoadCurrent * method.currentMultiplier;

        // Voltage dip calculation per IEC 60947
        // ΔV = (I_start × Z_source) / V_nominal
        const voltageDropPercent = (startingCurrent * sourceImpedance) / voltage;
        const voltageDip = voltage * voltageDropPercent;
        const voltageAtStart = voltage - voltageDip;
        const voltageDropPercentDisplay = (voltageDropPercent * 100).toFixed(1);

        // Check if voltage dip is acceptable (typically < 10-15%)
        const voltageAcceptable = voltageDropPercent < 0.15;

        // Starting torque
        const fullLoadTorque = (motorKW * 9550) / 1500; // Assume 1500 rpm
        const startingTorque = fullLoadTorque * method.torqueMultiplier * 2.5; // Typical 2.5x FL torque

        // Contactor/breaker sizing
        const contactorRating = fullLoadCurrent * 1.5;
        const breakerRating = fullLoadCurrent * 2.5;

        // Cable sizing (simplified)
        const cableRating = fullLoadCurrent * 1.25;

        // Energy during start
        const startingEnergy = motorKW * parseFloat(method.startingTime.match(/\d+/)[0]) / 3600;

        return {
            designStandard: code.name,
            motorRating: motorKW + ' kW (' + motorHP.toFixed(2) + ' HP)',
            fullLoadCurrent: fullLoadCurrent.toFixed(2) + ' A',
            startingMethod: method.name,
            startingCurrent: startingCurrent.toFixed(2) + ' A (' + method.currentMultiplier + 'x FLC)',
            currentRatio: method.currentMultiplier + ' : 1',
            voltageDip: voltageDip.toFixed(2) + ' V (' + voltageDropPercentDisplay + '%)',
            voltageAtStart: voltageAtStart.toFixed(2) + ' V',
            voltageStatus: voltageAcceptable ? '✓ Acceptable (<15%)' : '✗ Excessive (>15%)',
            startingTorque: startingTorque.toFixed(2) + ' N·m',
            torqueRatio: (method.torqueMultiplier * 2.5).toFixed(2) + ' : 1',
            startingTime: method.startingTime,
            contactorRating: contactorRating.toFixed(2) + ' A',
            breakerRating: breakerRating.toFixed(2) + ' A',
            cableRating: cableRating.toFixed(2) + ' A',
            startingEnergy: startingEnergy.toFixed(2) + ' kWh',
            logic: [
                `<strong>Design Standard: ${code.name}</strong>`,
                `Reference: ${code.ref}`,
                `<strong>Step 1: Motor Specifications</strong>`,
                `Motor Power: ${motorKW} kW (${motorHP.toFixed(2)} HP)`,
                `Voltage: ${voltage} V (3-phase)`,
                `Power Factor: ${powerFactor}`,
                `Efficiency: ${efficiency}`,
                `<strong>Step 2: Full Load Current</strong>`,
                `Formula: <code class="formula">I_FL = P / (√3 × V × cos φ)</code>`,
                `I_FL = ${motorKW * 1000} / (√3 × ${voltage} × ${powerFactor})`,
                `I_FL = ${fullLoadCurrent.toFixed(2)} A`,
                `<strong>Step 3: Starting Method</strong>`,
                `Method: ${method.name}`,
                `Starting Current Multiplier: ${method.currentMultiplier}x`,
                `Starting Torque Multiplier: ${method.torqueMultiplier}x`,
                `<strong>Step 4: Starting Current</strong>`,
                `Formula: <code class="formula">I_start = I_FL × K</code>`,
                `I_start = ${fullLoadCurrent.toFixed(2)} × ${method.currentMultiplier}`,
                `I_start = ${startingCurrent.toFixed(2)} A`,
                `<strong>Step 5: Voltage Dip Analysis</strong>`,
                `Source Impedance: ${sourceImpedance}%`,
                `Formula: <code class="formula">ΔV = (I_start × Z%) / 100</code>`,
                `Voltage Dip: ${voltageDip.toFixed(2)} V (${voltageDropPercentDisplay}%)`,
                `Voltage at Start: ${voltageAtStart.toFixed(2)} V`,
                `Compliance: ${voltageAcceptable ? '✓ Within 15% limit' : '✗ Exceeds 15% limit'}`,
                `<strong>Step 6: Starting Torque</strong>`,
                `Full Load Torque: ${fullLoadTorque.toFixed(2)} N·m`,
                `Starting Torque: ${startingTorque.toFixed(2)} N·m`,
                `Torque Ratio: ${(method.torqueMultiplier * 2.5).toFixed(2)} : 1`,
                `<strong>Step 7: Equipment Sizing</strong>`,
                `Contactor: <code class="formula">I_c = 1.5 × I_FL</code> = ${contactorRating.toFixed(2)} A`,
                `Circuit Breaker: <code class="formula">I_cb = 2.5 × I_FL</code> = ${breakerRating.toFixed(2)} A`,
                `Cable: <code class="formula">I_cable = 1.25 × I_FL</code> = ${cableRating.toFixed(2)} A`,
                `<strong>Engineering Recommendations:</strong>`,
                voltageDropPercent > 0.15 ? 
                    `⚠ Voltage dip ${voltageDropPercentDisplay}% exceeds limit. Consider:
                    - Larger cable size to reduce impedance
                    - Soft starter or VFD to limit inrush
                    - Dedicated motor feeder from main switchboard` :
                    `✓ Voltage dip ${voltageDropPercentDisplay}% is acceptable.`,
                `Starting method: ${method.name} suitable for ${motorKW} kW motor.`,
                `Protection: Use Type 2 coordination per ${code.name}.`
            ]
        };
    },

    // Harmonic Analysis
    harmonicAnalysis: (fundamental, h3, h5, h7, h9) => {
        // IEEE 519 / IEC 61000-2-2 Harmonic Analysis
        const sumSquares = Math.pow(h3, 2) + Math.pow(h5, 2) + Math.pow(h7, 2) + Math.pow(h9, 2);
        const thd = (Math.sqrt(sumSquares) / fundamental) * 100;

        // Individual harmonic percentages
        const h3Percent = (h3 / fundamental) * 100;
        const h5Percent = (h5 / fundamental) * 100;
        const h7Percent = (h7 / fundamental) * 100;
        const h9Percent = (h9 / fundamental) * 100;

        // Power factor degradation
        const distortionFactor = 1 / Math.sqrt(1 + Math.pow(thd / 100, 2));
        const truePowerFactor = 0.95 * distortionFactor; // Assume displacement PF = 0.95

        // IEEE 519 limits (General system, <69kV)
        const ieee519LimitTHD = 5.0; // %
        const ieee519LimitIndividual = 3.0; // % for any single harmonic

        // Compliance checks
        const thdCompliant = thd <= ieee519LimitTHD;
        const h3Compliant = h3Percent <= ieee519LimitIndividual;
        const h5Compliant = h5Percent <= ieee519LimitIndividual;
        const h7Compliant = h7Percent <= ieee519LimitIndividual;
        const h9Compliant = h9Percent <= ieee519LimitIndividual;
        const overallCompliant = thdCompliant && h3Compliant && h5Compliant && h7Compliant && h9Compliant;

        // Filter sizing
        const needsFilter = !overallCompliant;
        const filterKVAR = needsFilter ? (fundamental * thd / 100) * 1.5 : 0;

        // Filter type recommendation
        let filterType = 'None required';
        if (needsFilter) {
            if (h3Percent > ieee519LimitIndividual) filterType = '3rd Harmonic (180 Hz) Trap Filter';
            else if (h5Percent > ieee519LimitIndividual) filterType = '5th Harmonic (300 Hz) High-Pass Filter';
            else filterType = 'Broadband Harmonic Filter (3rd-9th)';
        }

        // K-Factor rating for transformers
        const kFactor = 1 + ((Math.pow(3, 2) * Math.pow(h3Percent / 100, 2)) +
                              (Math.pow(5, 2) * Math.pow(h5Percent / 100, 2)) +
                              (Math.pow(7, 2) * Math.pow(h7Percent / 100, 2)) +
                              (Math.pow(9, 2) * Math.pow(h9Percent / 100, 2)));

        // Recommended K-factor
        let recommendedK = 'K-1 (Standard)';
        if (kFactor >= 20) recommendedK = 'K-20 or higher';
        else if (kFactor >= 13) recommendedK = 'K-13';
        else if (kFactor >= 9) recommendedK = 'K-9';
        else if (kFactor >= 4) recommendedK = 'K-4';

        return {
            designStandard: 'IEEE 519-2014 / IEC 61000-2-2',
            fundamentalCurrent: fundamental.toFixed(2) + ' A',
            thd: thd.toFixed(2) + ' %',
            thdStatus: thdCompliant ? '✓ Pass (≤5%)' : '✗ Fail (>5%)',
            thirdHarmonic: h3Percent.toFixed(2) + '% ' + (h3Compliant ? '✓' : '✗'),
            fifthHarmonic: h5Percent.toFixed(2) + '% ' + (h5Compliant ? '✓' : '✗'),
            seventhHarmonic: h7Percent.toFixed(2) + '% ' + (h7Compliant ? '✓' : '✗'),
            ninthHarmonic: h9Percent.toFixed(2) + '% ' + (h9Compliant ? '✓' : '✗'),
            distortionFactor: distortionFactor.toFixed(4),
            truePowerFactor: truePowerFactor.toFixed(3),
            overallCompliance: overallCompliant ? '✓ IEEE 519 Compliant' : '✗ Exceeds IEEE 519 Limits',
            needsFilter: needsFilter ? 'Yes - Required' : 'No - Clean power',
            filterType: filterType,
            filterSize: filterKVAR.toFixed(2) + ' kVAR',
            kFactor: kFactor.toFixed(2),
            transformerRating: recommendedK,
            logic: [
                `<strong>Step 1: Calculate Individual Harmonic Distortion</strong>`,
                `<code class="formula">HD_n = (I_n / I_1) × 100%</code>`,
                `3rd Harmonic: (${h3} / ${fundamental}) × 100 = ${h3Percent.toFixed(2)}% ${h3Compliant ? '✓ Pass' : '✗ Exceeds 3% limit'}`,
                `5th Harmonic: (${h5} / ${fundamental}) × 100 = ${h5Percent.toFixed(2)}% ${h5Compliant ? '✓ Pass' : '✗ Exceeds 3% limit'}`,
                `7th Harmonic: (${h7} / ${fundamental}) × 100 = ${h7Percent.toFixed(2)}% ${h7Compliant ? '✓ Pass' : '✗ Exceeds 3% limit'}`,
                `9th Harmonic: (${h9} / ${fundamental}) × 100 = ${h9Percent.toFixed(2)}% ${h9Compliant ? '✓ Pass' : '✗ Exceeds 3% limit'}`,
                
                `<strong>Step 2: Calculate Total Harmonic Distortion (THD)</strong>`,
                `<code class="formula">THD = sqrt(I₃² + I₅² + I₇² + I₉²) / I₁ × 100%</code>`,
                `THD = sqrt(${h3}² + ${h5}² + ${h7}² + ${h9}²) / ${fundamental} × 100`,
                `THD = sqrt(${sumSquares.toFixed(2)}) / ${fundamental} × 100 = ${thd.toFixed(2)}%`,
                `IEEE 519 Limit: 5.0% ${thdCompliant ? '✓ Compliant' : '✗ Non-compliant'}`,
                
                `<strong>Step 3: Calculate Distortion Power Factor</strong>`,
                `<code class="formula">PF_distortion = 1 / sqrt(1 + (THD/100)²)</code>`,
                `PF_distortion = 1 / sqrt(1 + (${thd.toFixed(2)}/100)²) = ${distortionFactor.toFixed(4)}`,
                `True Power Factor = Displacement PF × Distortion PF`,
                `True PF = 0.95 × ${distortionFactor.toFixed(4)} = ${truePowerFactor.toFixed(3)}`,
                
                `<strong>Step 4: Calculate K-Factor for Transformer Rating</strong>`,
                `<code class="formula">K = 1 + Σ(h² × (I_h/I₁)²)</code>`,
                `K = 1 + (3² × ${(h3Percent/100).toFixed(4)}²) + (5² × ${(h5Percent/100).toFixed(4)}²) + (7² × ${(h7Percent/100).toFixed(4)}²) + (9² × ${(h9Percent/100).toFixed(4)}²)`,
                `K-Factor = ${kFactor.toFixed(2)}`,
                `Recommended Transformer: ${recommendedK}`,
                
                `<strong>Step 5: Determine Filter Requirements</strong>`,
                needsFilter ? `Harmonic filter required: ${filterType}` : 'No filter required - harmonics within limits',
                needsFilter ? `<code class="formula">Filter kVAR = I₁ × (THD/100) × 1.5 safety factor</code>` : '',
                needsFilter ? `Filter Size = ${fundamental} × (${thd.toFixed(2)}/100) × 1.5 = ${filterKVAR.toFixed(2)} kVAR` : '',
                
                `<strong>Engineering Recommendations:</strong>`,
                `• IEEE 519-2014 limits: THD ≤ 5%, Individual harmonics ≤ 3%`,
                `• IEC 61000-2-2 compatibility levels for 50/60 Hz systems`,
                overallCompliant ? `• System compliant - no mitigation required` : `• Install ${filterType} to reduce harmonics`,
                `• Use ${recommendedK} transformer for harmonic loads`,
                distortionFactor < 0.95 ? `• Power factor correction may be less effective due to harmonics` : `• Good power factor - harmonics not significantly affecting system`,
                `• Monitor with power quality analyzer per IEEE 519-2014 Section 10`
            ].filter(Boolean)
        };
    },

    // Emergency Lighting per NFPA 101 & IEC 60598-2-22
    emergencyLighting: (area, exitDistance, ceilingHeight = 3) => {
        const minimumLux = 1;
        const exitSignSpacing = 30;
        const backupDuration = 3;
        
        const roomIndex = area / (ceilingHeight * (2 * Math.sqrt(area)));
        const utilizationFactor = roomIndex < 1 ? 0.4 : roomIndex < 2 ? 0.5 : 0.6;
        
        const lumensRequired = (area * minimumLux) / utilizationFactor;
        const lumensPerFixture = 300;
        const numFixtures = Math.ceil(lumensRequired / lumensPerFixture);
        
        const spacing = Math.sqrt(area / numFixtures);
        const actualLux = (numFixtures * lumensPerFixture * utilizationFactor) / area;
        
        const numExitSigns = Math.ceil(exitDistance / exitSignSpacing);
        
        const powerPerFixture = 8;
        const powerPerExitSign = 5;
        const totalPower = (numFixtures * powerPerFixture) + (numExitSigns * powerPerExitSign);
        
        const systemVoltage = 12;
        const batteryAh = (totalPower * backupDuration) / systemVoltage;
        const batteryAhWithMargin = batteryAh * 1.25;
        const recommendedBattery = Math.ceil(batteryAhWithMargin / 10) * 10;
        
        const complianceCheck = actualLux >= minimumLux && backupDuration >= 3;

        return {
            designStandard: 'NFPA 101 (Life Safety Code) / IEC 60598-2-22',
            floorArea: area + ' m²',
            ceilingHeight: ceilingHeight + ' m',
            minimumIlluminance: minimumLux + ' lux',
            numberOfFixtures: numFixtures,
            fixtureSpacing: spacing.toFixed(1) + ' m',
            actualIlluminance: actualLux.toFixed(2) + ' lux',
            numberOfExitSigns: numExitSigns,
            exitSignSpacing: exitSignSpacing + ' m',
            totalPower: totalPower.toFixed(2) + ' W',
            backupDuration: backupDuration + ' hours',
            batteryVoltage: systemVoltage + ' V DC',
            requiredCapacity: batteryAh.toFixed(2) + ' Ah',
            recommendedBattery: recommendedBattery + ' Ah (with 25% margin)',
            complianceStatus: complianceCheck ? 'COMPLIANT' : 'NON-COMPLIANT',
            fixtureType: 'LED emergency luminaire, self-contained',
            recommendation: spacing > 10 ? 'Increase fixture count for better coverage' : 'Design adequate',
            logic: [
                `Room Index: <code class="formula">k = A / (h × P) = ${roomIndex.toFixed(2)}</code>`,
                `Utilization Factor: ${(utilizationFactor * 100).toFixed(0)}% (based on k=${roomIndex.toFixed(2)})`,
                `Required Lumens: <code class="formula">Φ = (E × A) / UF = (${minimumLux} × ${area}) / ${utilizationFactor} = ${lumensRequired.toFixed(0)} lm</code>`,
                `Fixtures: ${lumensRequired.toFixed(0)} / ${lumensPerFixture} = ${numFixtures}`,
                `Exit Signs: ${exitDistance} m / ${exitSignSpacing} m = ${numExitSigns}`,
                `Battery: <code class="formula\">Ah = (P × t) / V = (${totalPower} × ${backupDuration}) / ${systemVoltage} = ${batteryAh.toFixed(2)} Ah</code>`,
                `NFPA 101 requires: ≥1 lux average, 3-hour backup, max 12m spacing`,
                `Compliance: ${complianceCheck ? 'PASS' : 'FAIL'} (Actual: ${actualLux.toFixed(2)} lux, ${backupDuration}h)`
            ]
        };
    },

    // Fire Alarm Cable Sizing
    fireAlarmCable: (loopLength, numDevices, voltage = 24) => {
        // Typical device current: 50mA
        const deviceCurrent = 0.05;
        const totalCurrent = numDevices * deviceCurrent;

        // Max voltage drop: 10% for fire alarm
        const maxVoltageDrop = voltage * 0.1;

        // Cable resistance calculation
        // R = (ρ × L) / A, where ρ for copper = 0.0172 Ω·mm²/m
        const loopResistance = (totalCurrent * loopLength * 2 * 0.0172) / maxVoltageDrop;

        // Standard fire cable sizes
        const cableSizes = [0.5, 0.75, 1.0, 1.5, 2.5];
        const selectedSize = cableSizes.find(size => size >= loopResistance) || 2.5;

        // Loop resistance with selected cable
        const actualResistance = (0.0172 * loopLength * 2) / selectedSize;
        const actualVoltageDrop = totalCurrent * actualResistance;

        return {
            totalCurrent: (totalCurrent * 1000).toFixed(2) + ' mA',
            maxVoltageDrop: maxVoltageDrop.toFixed(2) + ' V',
            cableSize: selectedSize + ' mm²',
            actualVoltageDrop: actualVoltageDrop.toFixed(2) + ' V',
            loopResistance: actualResistance.toFixed(2) + ' Ω',
            cableType: 'FP200 or equivalent fire-rated'
        };
    },

    // Cable Tray Sizing
    cableTray: (numCables, cableDiameter, cableType = 'power') => {
        // Fill ratio: Power cables 40%, Control cables 50%
        const fillRatio = cableType === 'power' ? 0.4 : 0.5;

        // Total cable area
        const cableArea = numCables * Math.PI * Math.pow(cableDiameter / 2, 2);

        // Required tray area
        const trayArea = cableArea / fillRatio;

        // Standard tray widths (mm)
        const standardWidths = [50, 75, 100, 150, 200, 300, 450, 600, 750, 900];
        const trayDepth = 50; // Standard depth

        const requiredWidth = Math.sqrt(trayArea);
        const selectedWidth = standardWidths.find(w => w >= requiredWidth) || 900;

        // Support spacing (per IEC)
        const supportSpacing = selectedWidth <= 150 ? 1.5 : selectedWidth <= 300 ? 2.0 : 3.0;

        return {
            totalCableArea: cableArea.toFixed(2) + ' mm²',
            requiredTrayArea: trayArea.toFixed(2) + ' mm²',
            traySize: selectedWidth + ' x ' + trayDepth + ' mm',
            fillRatio: (fillRatio * 100) + '%',
            supportSpacing: supportSpacing + ' m',
            cableType: cableType.charAt(0).toUpperCase() + cableType.slice(1)
        };
    },

    // Switchgear Selection
    switchgearSelection: (ratedCurrent, faultLevel, voltage = 400) => {
        // Apply safety factor
        const safetyFactor = 1.25;
        const requiredRating = ratedCurrent * safetyFactor;

        // Standard switchgear ratings
        const standardRatings = [100, 160, 250, 400, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000];
        const selectedRating = standardRatings.find(r => r >= requiredRating) || 4000;

        // Breaking capacity (kA)
        const breakingCapacity = faultLevel;

        // Switchgear type selection
        let swType = '';
        if (breakingCapacity <= 10) swType = 'MCCB';
        else if (breakingCapacity <= 50) swType = 'MCCB with high breaking capacity';
        else if (breakingCapacity <= 100) swType = 'ACB';
        else swType = 'VCB';

        return {
            ratedCurrent: selectedRating + ' A',
            breakingCapacity: breakingCapacity + ' kA',
            switchgearType: swType,
            voltage: voltage + ' V',
            standard: 'IEC 61439',
            ipRating: 'IP42 minimum (IP54 for harsh environments)'
        };
    },

    // Voltage Drop Calculation
    voltageDrop: (current, length, cableSize, voltage = 400, material = 'copper', standard = 'IEC', circuitType = 'power', systemType = '3phase') => {
        // Resistivity: Copper = 0.0172, Aluminum = 0.0282 Ω·mm²/m at 20°C
        const resistivity = material === 'copper' ? 0.0172 : 0.0282;

        // Get code data
        const codes = {
            'IEC': { name: 'IEC 60364-5-52', power: 5, lighting: 3, feeder: 5, branch: 3 },
            'NEC': { name: 'NEC 210.19(A)', power: 5, lighting: 3, feeder: 5, branch: 3 },
            'BS7671': { name: 'BS 7671', power: 5, lighting: 3, feeder: 5, branch: 3 },
            'AS3000': { name: 'AS/NZS 3000', power: 5, lighting: 3, feeder: 5, branch: 3 }
        };
        const codeData = codes[standard] || codes['IEC'];

        // Determine voltage drop limit based on circuit type
        const maxVdropPercent = circuitType === 'lighting' ? codeData.lighting : codeData.power;

        // Resistance: R = (ρ × L) / A
        const resistance = (resistivity * length) / cableSize;

        // Reactance (approximate for power cables)
        const reactance = 0.08 * (length / 1000); // Simplified: ~0.08 Ω/km

        // Impedance: Z = √(R² + X²)
        const impedance = Math.sqrt(resistance * resistance + reactance * reactance);

        // Voltage drop calculation based on system type
        let vDrop, formula;
        if (systemType === '3phase') {
            vDrop = Math.sqrt(3) * current * impedance;
            formula = 'Vd = √3 × I × Z';
        } else if (systemType === '1phase') {
            vDrop = 2 * current * impedance; // Single phase, two conductors
            formula = 'Vd = 2 × I × Z';
        } else {
            vDrop = Math.sqrt(3) * current * impedance; // Default to 3-phase
            formula = 'Vd = √3 × I × Z';
        }

        // Percentage voltage drop
        const vDropPercent = (vDrop / voltage) * 100;

        // Compliance check
        const compliant = vDropPercent <= maxVdropPercent;

        // Power loss in cable
        const powerLoss = 3 * current * current * resistance; // 3-phase power loss

        // Recommendation
        let recommendation = '';
        if (!compliant) {
            // Suggest next cable size
            const wireTable = EngineeringStandards.wireData.IEC;
            let nextSize = null;
            for (let i = 0; i < wireTable.length; i++) {
                if (wireTable[i].mm2 > cableSize) {
                    nextSize = wireTable[i].mm2;
                    break;
                }
            }
            recommendation = nextSize ? 'Increase cable size to ' + nextSize + ' mm² or reduce run length' : 'Use larger cable or reduce length';
        } else {
            const margin = maxVdropPercent - vDropPercent;
            recommendation = margin > 1 ? 'Voltage drop acceptable with good safety margin' : 'Voltage drop acceptable but close to limit';
        }

        return {
            voltageDrop: vDrop.toFixed(2) + ' V',
            voltageDropPercent: vDropPercent.toFixed(2) + '%',
            maxAllowedPercent: maxVdropPercent + '%',
            resistance: resistance.toFixed(4) + ' Ω',
            impedance: impedance.toFixed(4) + ' Ω',
            powerLoss: powerLoss.toFixed(2) + ' W',
            compliant: compliant ? '✓ Compliant' : '✗ Non-Compliant',
            designCode: codeData.name,
            recommendation: recommendation,
            logic: [
                `<strong>Design Code Reference</strong>`,
                `Standard: ${codeData.name}`,
                `Circuit Type: ${circuitType.charAt(0).toUpperCase() + circuitType.slice(1)}`,
                `Max Voltage Drop: ${maxVdropPercent}% per code`,
                `<strong>Step 1: Cable Parameters</strong>`,
                `Material: ${material.charAt(0).toUpperCase() + material.slice(1)} (ρ = ${resistivity} Ω·mm²/m at 20°C)`,
                `Cable Size: ${cableSize} mm²`,
                `Run Length: ${length} m`,
                `<strong>Step 2: Electrical Properties</strong>`,
                `Resistance: <code class="formula">R = ρ×L/A</code> = ${resistivity} × ${length} / ${cableSize} = ${resistance.toFixed(4)} Ω`,
                `Reactance: <code class="formula">X ≈ 0.08×L/1000</code> = ${reactance.toFixed(4)} Ω`,
                `Impedance: <code class="formula">Z = √(R²+X²)</code> = ${impedance.toFixed(4)} Ω`,
                `<strong>Step 3: Voltage Drop Calculation</strong>`,
                `System: ${systemType === '3phase' ? 'Three-Phase' : 'Single-Phase'}`,
                `Formula: <code class="formula">${formula}</code>`,
                `Voltage Drop: ${vDrop.toFixed(2)} V = ${vDropPercent.toFixed(2)}%`,
                `<strong>Step 4: Code Compliance</strong>`,
                `Limit: ${maxVdropPercent}% per ${codeData.name}`,
                `Result: ${compliant ? '✓ PASS' : '✗ FAIL'}`,
                `Power Loss: ${powerLoss.toFixed(2)} W`,
                `<strong>Engineering Note:</strong> ${recommendation}`
            ]
        };
    },

    // Diversity Factor per NEC Article 220
    diversityFactor: (loads) => {
        const totalConnectedLoad = loads.reduce((sum, load) => sum + load, 0);
        const numLoads = loads.length;
        
        let diversityFactor = 1.0;
        let demandFactorTable = '';
        
        if (numLoads <= 3) {
            diversityFactor = 1.0;
            demandFactorTable = '100% (3 or fewer circuits)';
        } else if (numLoads <= 10) {
            diversityFactor = 0.80;
            demandFactorTable = '80% (4-10 circuits, NEC 220.84)';
        } else if (numLoads <= 20) {
            diversityFactor = 0.70;
            demandFactorTable = '70% (11-20 circuits)';
        } else if (numLoads <= 40) {
            diversityFactor = 0.60;
            demandFactorTable = '60% (21-40 circuits)';
        } else {
            diversityFactor = 0.55;
            demandFactorTable = '55% (>40 circuits)';
        }
        
        const maximumDemand = totalConnectedLoad * diversityFactor;
        const diversityPercent = diversityFactor * 100;
        const coincidenceFactor = diversityFactor;
        const utilizationFactor = 0.85;
        const designLoad = maximumDemand * utilizationFactor;
        
        const largestLoad = Math.max(...loads);
        const simultaneityFactor = (maximumDemand - largestLoad) / (totalConnectedLoad - largestLoad) || 0;

        return {
            designStandard: 'NEC Article 220.84',
            totalConnectedLoad: totalConnectedLoad.toFixed(2) + ' kW',
            numberOfLoads: numLoads,
            largestLoad: largestLoad.toFixed(2) + ' kW',
            diversityFactor: diversityFactor.toFixed(2),
            demandFactorTable: demandFactorTable,
            diversityPercent: diversityPercent.toFixed(0) + '%',
            coincidenceFactor: coincidenceFactor.toFixed(2),
            simultaneityFactor: simultaneityFactor.toFixed(2),
            maximumDemand: maximumDemand.toFixed(2) + ' kW',
            utilizationFactor: utilizationFactor.toFixed(2) + ' (85%)',
            designLoad: designLoad.toFixed(2) + ' kW',
            recommendation: 'Use design load for transformer/feeder sizing',
            logic: [
                `Total Connected: ${loads.join(' + ')} = ${totalConnectedLoad.toFixed(2)} kW`,
                `Demand Factor: ${diversityPercent.toFixed(0)}% per ${demandFactorTable}`,
                `Maximum Demand: <code class="formula">${totalConnectedLoad.toFixed(2)} × ${diversityFactor.toFixed(2)} = ${maximumDemand.toFixed(2)} kW</code>`,
                `Design Load: <code class="formula">${maximumDemand.toFixed(2)} × ${utilizationFactor} = ${designLoad.toFixed(2)} kW</code>`,
                `NEC 220.84: Apply demand factors from Table 220.84 for dwelling units`,
                `Simultaneity: ${(simultaneityFactor * 100).toFixed(0)}% (excludes largest load)`
            ]
        };
    },

    // Grounding Grid Design per IEEE 80-2013
    groundingGrid: (soilResistivity, faultCurrent, gridArea) => {
        const faultTime = 0.5;
        const bodyWeight = 50;
        
        const gridResistance = (soilResistivity / (4 * Math.sqrt(gridArea))) * (1 + (1 / (1 + gridArea / 20)));
        
        const decrement = 1.0;
        const effectiveCurrent = faultCurrent * Math.sqrt(decrement);
        
        const groundPotentialRise = gridResistance * effectiveCurrent;
        
        const ks = 1 / (2 * Math.PI) * (1 / Math.sqrt(gridArea) + 1 / (Math.sqrt(gridArea) + 0.5));
        const meshVoltage = groundPotentialRise * ks * 0.7;
        
        const ki = 0.656 + 0.172 * Math.log10(gridArea);
        const stepVoltage = groundPotentialRise * ki * 0.3;
        
        const Cs = 1 - 0.09 * (1 - soilResistivity / 400);
        const permissibleTouch = (1000 + 1.5 * Cs * soilResistivity) * (0.116 / Math.sqrt(faultTime));
        const permissibleStep = (1000 + 6 * Cs * soilResistivity) * (0.116 / Math.sqrt(faultTime));
        
        const touchSafe = meshVoltage < permissibleTouch;
        const stepSafe = stepVoltage < permissibleStep;
        const overallSafe = touchSafe && stepSafe;
        
        const conductorLength = 2 * Math.sqrt(gridArea) * 8;
        const conductorSize = (faultCurrent * Math.sqrt(faultTime / 197)) / 1.414;
        const recommendedSize = Math.ceil(conductorSize);

        return {
            designStandard: 'IEEE 80-2013',
            soilResistivity: soilResistivity + ' Ω·m',
            gridArea: gridArea + ' m²',
            faultCurrent: faultCurrent + ' kA',
            faultDuration: faultTime + ' s',
            gridResistance: gridResistance.toFixed(3) + ' Ω',
            groundPotentialRise: groundPotentialRise.toFixed(2) + ' V',
            meshVoltage: meshVoltage.toFixed(2) + ' V (Touch)',
            stepVoltage: stepVoltage.toFixed(2) + ' V',
            permissibleTouch: permissibleTouch.toFixed(2) + ' V',
            permissibleStep: permissibleStep.toFixed(2) + ' V',
            touchSafetyStatus: touchSafe ? 'Safe' : 'Unsafe - Reduce mesh spacing',
            stepSafetyStatus: stepSafe ? 'Safe' : 'Unsafe - Add surface layer',
            overallStatus: overallSafe ? 'PASS' : 'FAIL',
            conductorLength: conductorLength.toFixed(0) + ' m',
            minimumConductorSize: recommendedSize + ' mm²',
            recommendation: overallSafe ? 'Grid design adequate' : 'Increase grid density or add surface material',
            logic: [
                `Grid Resistance (Sverak): <code class="formula">R = (ρ / 4√A) × [1 + 1/(1 + A/20)]</code>`,
                `R = (${soilResistivity} / ${(4 * Math.sqrt(gridArea)).toFixed(1)}) = ${gridResistance.toFixed(3)} Ω`,
                `GPR: <code class="formula">GPR = R × I_f = ${gridResistance.toFixed(3)} × ${faultCurrent} = ${groundPotentialRise.toFixed(2)} V</code>`,
                `Mesh Voltage: ${meshVoltage.toFixed(2)} V < ${permissibleTouch.toFixed(2)} V (${touchSafe ? 'PASS' : 'FAIL'})`,
                `Step Voltage: ${stepVoltage.toFixed(2)} V < ${permissibleStep.toFixed(2)} V (${stepSafe ? 'PASS' : 'FAIL'})`,
                `Permissible limits per IEEE 80 Eq 32/33 (${bodyWeight}kg person, ${faultTime}s fault)`,
                `Conductor: ${recommendedSize} mm² minimum (based on thermal capacity)`
            ]
        };
    },

    // Arc Flash Analysis (Simplified IEEE 1584-2018)
    arcFlashAnalysis: (voltage, faultCurrent, gap, distance, time) => {
        // Enclosed box configuration (most common for switchgear)
        // Incident Energy E = 4.184 * Cf * En * t / 0.2 * (610/D)^x
        // Simplified factors for medium voltage
        const cf = voltage > 1 ? 1.0 : 1.5; // Correction factor
        // Simplified IEEE 1584-2018 Formula
        const incidentEnergy = (1.031 * faultCurrent * time * Math.pow(gap, 0.5)) / Math.pow(distance, 2);
        const boundary = Math.sqrt((1.031 * faultCurrent * time * Math.pow(gap, 0.5)) / 1.2);

        let ppeCategory = 0;
        if (incidentEnergy <= 1.2) ppeCategory = 1;
        else if (incidentEnergy <= 8) ppeCategory = 2;
        else if (incidentEnergy <= 25) ppeCategory = 3;
        else if (incidentEnergy <= 40) ppeCategory = 4;
        else ppeCategory = 'Dangerous (>40 cal/cm²)';

        return {
            incidentEnergy: incidentEnergy.toFixed(2) + ' cal/cm²',
            arcFlashBoundary: (boundary / 1000).toFixed(2) + ' m',
            ppeCategory: ppeCategory,
            workingDistance: distance + ' mm',
            recommendation: incidentEnergy > 40 ? 'Remote operation required' : 'Follow NFPA 70E PPE requirements',
            logic: [
                `Base Formula (IEEE 1584): <code class="formula">E = 1.031 * Ibf * t * G^0.5 / D^2</code>`,
                `Fault Current (Ibf): ${faultCurrent} kA`,
                `Clearing Time (t): ${time} s`,
                `Distance Factor (D): ${distance} mm`,
                `Boundary Calculation: <code class="formula">Boundary = sqrt(E_const / 1.2)</code>`
            ]
        };
    },

    // Load Flow Analysis (Simplified 1-Bus Model)
    loadFlowAnalysis: (busVoltage, lineImpedance, loadP, loadQ) => {
        // voltageDrop = (P*R + Q*X) / V
        const voltageDrop = (loadP * lineImpedance.r + loadQ * lineImpedance.x) / busVoltage;
        const finalVoltage = busVoltage - voltageDrop;
        const current = Math.sqrt(loadP * loadP + loadQ * loadQ) / finalVoltage;
        const pLoss = current * current * lineImpedance.r;
        const efficiency = (loadP / (loadP + pLoss)) * 100;

        return {
            busVoltage: finalVoltage.toFixed(2) + ' V',
            voltageDrop: voltageDrop.toFixed(2) + ' V',
            lineCurrent: current.toFixed(2) + ' A',
            powerLoss: pLoss.toFixed(2) + ' W',
            efficiency: efficiency.toFixed(2) + ' %',
            logic: [
                `Voltage Drop: <code class="formula">ΔV = (P*R + Q*X) / V_nom</code>`,
                `Line Current: <code class="formula">I = S / V_bus</code>`,
                `Power Loss: <code class="formula">P_loss = I^2 * R</code>`,
                `Efficiency: <code class="formula">η = P_load / (P_load + P_loss)</code>`
            ]
        };
    },

    // Battery Sizing for Mission Critical Systems (IEEE 485)
    batterySizing: (loadAmps, durationHours, designMargin = 1.1, tempCorrection = 1.11, agingFactor = 1.25) => {
        const dischargeFactor = 0.8;
        const calculatedAh = (loadAmps * durationHours * designMargin * tempCorrection * agingFactor) / dischargeFactor;
        const standardBlocks = [50, 75, 100, 120, 150, 180, 200, 250, 300, 400, 500];
        const selectedBlock = standardBlocks.find(b => b >= calculatedAh) || standardBlocks[standardBlocks.length - 1];

        return {
            requiredCapacity: calculatedAh.toFixed(2) + ' Ah',
            recommendedBlock: selectedBlock + ' Ah',
            safetyFactorsUsed: `Margin: ${designMargin}, Temp: ${tempCorrection}, Aging: ${agingFactor}`,
            logic: [
                `Sizing Formula: <code class="formula">Ah = (L * t * M * T * A) / Df</code>`,
                `Design Margin (M): ${designMargin}`,
                `Temperature Factor (T): ${tempCorrection}`,
                `Aging Factor (A): ${agingFactor}`
            ]
        };
    },

    // Protective Device Coordination
    protectiveCoordination: (faultCurrent, pickupCurrent, timeDial, curveType = 'extremelyInverse') => {
        const curves = {
            standardInverse: { k: 0.14, alpha: 0.02 },
            veryInverse: { k: 13.5, alpha: 1.0 },
            extremelyInverse: { k: 80.0, alpha: 2.0 },
            longTimeInverse: { k: 120.0, alpha: 1.0 }
        };

        const curve = curves[curveType] || curves.standardInverse;
        const currentRatio = faultCurrent / pickupCurrent;

        if (currentRatio <= 1) return { error: 'Fault current below pickup' };

        const operatingTime = timeDial * (curve.k / (Math.pow(currentRatio, curve.alpha) - 1));

        return {
            operatingTime: operatingTime.toFixed(3) + ' s',
            curveUsed: curveType,
            pickupSetting: pickupCurrent + ' A',
            logic: [
                `Inverse Curve Formula: <code class="formula">t = TMS * [k / ((I/Is)^α - 1)]</code>`,
                `Curve Constant (k): ${curve.k}`,
                `Exponent (α): ${curve.alpha}`,
                `Current Ratio (I/Is): ${currentRatio.toFixed(2)}`
            ]
        };
    }
};


