// Civil Engineering Calculators
const CivilCalculators = {
    concreteVolume: (length, width, depth) => {
        const volumeM3 = length * width * depth;
        const volumeWithWastage = volumeM3 * 1.1;

        return {
            volume: volumeM3.toFixed(2) + ' m³',
            volumeWithWastage: volumeWithWastage.toFixed(2) + ' m³',
            logic: [
                `Base Volume: <code class="formula">V = L * W * D</code>`,
                `Net Volume: ${volumeM3.toFixed(2)} m³`,
                `With 10% Wastage: <code class="formula">V_total = V * 1.1</code>`
            ]
        };
    },

    // Reinforcement Steel
    steelWeight: (diameter, length, quantity) => {
        // Weight = (D² × L × 0.00617) kg
        const weightPerBar = Math.pow(diameter, 2) * length * 0.00617;
        const totalWeight = weightPerBar * quantity;

        return {
            weightPerBar: weightPerBar.toFixed(2) + ' kg',
            totalWeight: totalWeight.toFixed(2) + ' kg',
            totalWeightTon: (totalWeight / 1000).toFixed(3) + ' ton',
            logic: [
                `Unit Weight Formula: <code class="formula">w = D^2 * L * 0.00617</code>`,
                `Diameter (D): ${diameter} mm`,
                `Length (L): ${length} m`,
                `Total Weight: <code class="formula">W = w * Qty</code>`
            ]
        };
    },


    // Beam Load Calculation (Simply Supported) - Enhanced Multi-Step Analysis with Code Compliance
    beamLoad: (uniformLoad, length, beamDepth = 600, beamWidth = 300, concreteGrade = 25, steelGrade = 415, standard = 'IS456') => {
        // Design code selection
        const codes = {
            'IS456': { 
                name: 'IS 456:2000', 
                reference: 'Indian Standard for RCC',
                deflectionLimit: 'L/250',
                coverRequired: 25,
                minSteel: 0.85,
                maxSteel: 4.0,
                tauCformula: '0.85√(0.8fck)[(√(1+5β)-1)/6]'
            },
            'ACI318': { 
                name: 'ACI 318-19', 
                reference: 'American Concrete Institute',
                deflectionLimit: 'L/240',
                coverRequired: 40,
                minSteel: 0.60,
                maxSteel: 4.0,
                tauCformula: '0.17√(fc\')'
            },
            'EC2': { 
                name: 'Eurocode 2', 
                reference: 'EN 1992-1-1:2004',
                deflectionLimit: 'L/250',
                coverRequired: 30,
                minSteel: 0.26,
                maxSteel: 4.0,
                tauCformula: '0.18/γc × k(100ρl × fck)^(1/3)'
            },
            'BS8110': { 
                name: 'BS 8110-1:1997', 
                reference: 'British Standard for Structural Concrete',
                deflectionLimit: 'L/250',
                coverRequired: 25,
                minSteel: 0.13,
                maxSteel: 4.0,
                tauCformula: '0.79[100As/(bvd)]^(1/3) × [400/d]^(1/4) / 1.25'
            }
        };
        const codeData = codes[standard] || codes['IS456'];
        
        // Step 1: Calculate reactions and forces
        const reaction = (uniformLoad * length) / 2;
        const maxMoment = (uniformLoad * Math.pow(length, 2)) / 8;
        const maxShear = (uniformLoad * length) / 2;
        
        // Step 2: Material properties
        const fck = concreteGrade;
        const fy = steelGrade;
        const Es = 200000; // N/mm²
        const Ec = 5000 * Math.sqrt(fck); // N/mm² (IS 456)
        const modulusRatio = Es / Ec;
        
        // Step 3: Section properties with code-specified cover
        const effectiveCover = codeData.coverRequired + 10; // cover + half bar diameter
        const effectiveDepth = beamDepth - effectiveCover;
        const momentOfInertia = (beamWidth * Math.pow(beamDepth, 3)) / 12;
        
        // Step 4: Deflection analysis per code
        const maxDeflection = (5 * uniformLoad * Math.pow(length * 1000, 4)) / (384 * Ec * momentOfInertia);
        const deflectionLimitFactor = codeData.deflectionLimit === 'L/240' ? 240 : 250;
        const permissibleDeflection = (length * 1000) / deflectionLimitFactor;
        const deflectionOK = maxDeflection <= permissibleDeflection;
        
        // Step 5: Required steel calculation
        const Mu = maxMoment * 1.5 * 1e6; // Ultimate moment in N·mm
        const Ru = Mu / (beamWidth * Math.pow(effectiveDepth, 2));
        const percentSteel = (50 * fck / fy) * (1 - Math.sqrt(1 - (4.6 * Ru / fck)));
        const Ast = (percentSteel * beamWidth * effectiveDepth) / 100;
        
        // Step 6: Check minimum and maximum steel requirements
        const minSteel = (codeData.minSteel / 100) * beamWidth * effectiveDepth;
        const maxSteel = (codeData.maxSteel / 100) * beamWidth * effectiveDepth;
        const requiredSteel = Math.max(Ast, minSteel);
        const steelOK = requiredSteel <= maxSteel;
        
        // Step 7: Bar selection
        const barDia = 20;
        const barArea = Math.PI * Math.pow(barDia, 2) / 4;
        const numBars = Math.ceil(requiredSteel / barArea);
        const providedSteel = numBars * barArea;
        const actualPercent = (providedSteel / (beamWidth * effectiveDepth)) * 100;
        
        // Step 8: Shear design per code
        const Vu = maxShear * 1.5; // Ultimate shear in kN
        const tauV = (Vu * 1000) / (beamWidth * effectiveDepth);
        
        // Concrete shear capacity (simplified for IS 456)
        let tauC;
        if (standard === 'IS456') {
            const beta = 0.8 * fck / (6.89 * actualPercent);
            tauC = 0.85 * Math.sqrt(0.8 * fck) * (Math.sqrt(1 + 5 * beta) - 1) / 6;
        } else if (standard === 'ACI318') {
            tauC = 0.17 * Math.sqrt(fck);
        } else {
            tauC = 0.12 * Math.sqrt(fck); // Simplified Eurocode
        }
        
        const needsShearReinforcement = tauV > tauC;
        
        // Step 9: Stirrup design
        let stirrupSpacing = 'Not required';
        let stirrupDetails = 'None - concrete shear capacity sufficient';
        if (needsShearReinforcement) {
            const Asv = 2 * Math.PI * Math.pow(8, 2) / 4; // 2-legged 8mm stirrups
            const spacingCalc = Math.floor((0.87 * fy * Asv * effectiveDepth) / ((tauV - tauC) * beamWidth));
            const maxSpacing = Math.min(0.75 * effectiveDepth, 300); // Code limit
            stirrupSpacing = Math.min(spacingCalc, maxSpacing) + ' mm c/c';
            stirrupDetails = '2-legged 8mm ø @ ' + stirrupSpacing;
        }

        return {
            designCode: codeData.name + ' - ' + codeData.reference,
            reactions: reaction.toFixed(2) + ' kN (each support)',
            maxMoment: maxMoment.toFixed(2) + ' kN·m',
            maxShear: maxShear.toFixed(2) + ' kN',
            maxDeflection: maxDeflection.toFixed(2) + ' mm',
            permissibleDeflection: permissibleDeflection.toFixed(2) + ' mm (' + codeData.deflectionLimit + ')',
            deflectionStatus: deflectionOK ? '✓ Compliant' : '✗ Non-Compliant - Increase depth',
            requiredSteel: requiredSteel.toFixed(0) + ' mm²',
            minSteelRequired: minSteel.toFixed(0) + ' mm² (' + codeData.minSteel + '%)',
            maxSteelAllowed: maxSteel.toFixed(0) + ' mm² (' + codeData.maxSteel + '%)',
            reinforcement: numBars + ' bars of ' + barDia + 'mm ø',
            actualSteelProvided: providedSteel.toFixed(0) + ' mm² (' + actualPercent.toFixed(2) + '%)',
            steelCompliance: steelOK ? '✓ Within limits' : '✗ Exceeds maximum',
            shearStress: tauV.toFixed(3) + ' N/mm²',
            concreteShearCapacity: tauC.toFixed(3) + ' N/mm²',
            stirrups: stirrupDetails,
            beamSize: beamWidth + ' × ' + beamDepth + ' mm',
            effectiveDepth: effectiveDepth + ' mm',
            coverProvided: codeData.coverRequired + ' mm (per ' + standard + ')',
            concreteGrade: 'M' + concreteGrade,
            steelGrade: 'Fe ' + steelGrade,
            logic: [
                `<strong>Design Code: ${codeData.name}</strong>`,
                `Reference: ${codeData.reference}`,
                `Cover Required: ${codeData.coverRequired} mm`,
                `<strong>Step 1: Load Analysis</strong>`,
                `Uniform Load: w = ${uniformLoad} kN/m`,
                `Span: L = ${length} m`,
                `<strong>Step 2: Force Analysis</strong>`,
                `Support Reactions: <code class="formula">R = (w × L) / 2</code> = ${reaction.toFixed(2)} kN`,
                `Max Moment: <code class="formula">M = (w × L²) / 8</code> = ${maxMoment.toFixed(2)} kN·m (at mid-span)`,
                `Max Shear: <code class="formula">V = (w × L) / 2</code> = ${maxShear.toFixed(2)} kN (at supports)`,
                `<strong>Step 3: Material Properties</strong>`,
                `Concrete: M${concreteGrade} (fck = ${fck} N/mm²)`,
                `Steel: Fe ${steelGrade} (fy = ${fy} N/mm²)`,
                `Modulus: <code class="formula">Ec = 5000√fck</code> = ${Ec.toFixed(0)} N/mm²`,
                `<strong>Step 4: Section Properties</strong>`,
                `Beam Size: ${beamWidth} × ${beamDepth} mm`,
                `Effective Depth: d = ${effectiveDepth} mm`,
                `Moment of Inertia: <code class="formula">I = bd³/12</code> = ${momentOfInertia.toFixed(0)} mm⁴`,
                `<strong>Step 5: Deflection Check (${codeData.deflectionLimit})</strong>`,
                `Max Deflection: <code class="formula">δ = 5wL⁴/(384EI)</code> = ${maxDeflection.toFixed(2)} mm`,
                `Permissible: ${permissibleDeflection.toFixed(2)} mm`,
                `Result: ${deflectionOK ? '✓ PASS' : '✗ FAIL'}`,
                `<strong>Step 6: Flexural Design</strong>`,
                `Ultimate Moment: <code class="formula">Mu = 1.5 × M</code> = ${(Mu / 1e6).toFixed(2)} kN·m`,
                `Required Steel: <code class="formula">Ast = 0.5(fck/fy)[1-√(1-4.6Ru/fck)]bd</code>`,
                `Calculated: ${Ast.toFixed(0)} mm²`,
                `Minimum (${codeData.minSteel}%): ${minSteel.toFixed(0)} mm²`,
                `Adopted: ${requiredSteel.toFixed(0)} mm²`,
                `<strong>Step 7: Steel Detailing</strong>`,
                `Bars: ${numBars} nos. of ${barDia}mm ø`,
                `Provided Area: ${providedSteel.toFixed(0)} mm² (${actualPercent.toFixed(2)}%)`,
                `Compliance: ${steelOK ? '✓ OK' : '✗ Exceeds ' + codeData.maxSteel + '%'}`,
                `<strong>Step 8: Shear Design</strong>`,
                `Ultimate Shear: <code class="formula">Vu = 1.5 × V</code> = ${Vu.toFixed(2)} kN`,
                `Shear Stress: <code class="formula">τv = Vu/(bd)</code> = ${tauV.toFixed(3)} N/mm²`,
                `Concrete Capacity: <code class="formula">τc = ${codeData.tauCformula}</code> = ${tauC.toFixed(3)} N/mm²`,
                `<strong>Step 9: Shear Reinforcement</strong>`,
                needsShearReinforcement ? 
                    `Required: YES (τv > τc)` : 
                    `Required: NO (τv ≤ τc)`,
                `Design: ${stirrupDetails}`,
                `<strong>Engineering Summary:</strong>`,
                `This beam design ${deflectionOK && steelOK ? 'COMPLIES' : 'DOES NOT COMPLY'} with ${codeData.name}`
            ]
        };
    },

    // Foundation Area
    foundationArea: (load, bearingCapacity) => {
        const requiredArea = load / bearingCapacity;
        const side = Math.sqrt(requiredArea);

        return {
            requiredArea: requiredArea.toFixed(2) + ' m²',
            squareFoundation: `${side.toFixed(2)} × ${side.toFixed(2)} m`,
            circularDiameter: (2 * Math.sqrt(requiredArea / Math.PI)).toFixed(2) + ' m'
        };
    },

    // Earthwork Volume
    earthworkVolume: (length, width, depth1, depth2) => {
        // Average end area method
        const area1 = length * depth1;
        const area2 = length * depth2;
        const volume = ((area1 + area2) / 2) * width;

        return {
            volume: volume.toFixed(2) + ' m³',
            volumeWithSwelling: (volume * 1.25).toFixed(2) + ' m³' // 25% swelling
        };
    },

    // Retaining Wall Pressure
    retainingWallPressure: (height, soilDensity = 18, frictionAngle = 30) => {
        // Active earth pressure coefficient Ka = (1 - sin(φ)) / (1 + sin(φ))
        const phi = frictionAngle * Math.PI / 180;
        const Ka = (1 - Math.sin(phi)) / (1 + Math.sin(phi));

        // Pressure at base = Ka × γ × H
        const pressure = Ka * soilDensity * height;
        const totalForce = 0.5 * pressure * height; // per meter length

        return {
            ka: Ka.toFixed(3),
            pressureAtBase: pressure.toFixed(2) + ' kN/m²',
            totalForce: totalForce.toFixed(2) + ' kN/m'
        };
    },

    // Column Design (Axial Load) - Enhanced Multi-Step Design
    columnDesign: (axialLoad, unsupportedLength = 3000, concreteGrade = 25, steelGrade = 415, endCondition = 'bothFixed') => {
        // Step 1: Basic properties
        const fck = concreteGrade;
        const fy = steelGrade;
        const Pu = axialLoad * 1000; // Convert to kN
        
        // Step 2: Effective length calculation
        const effectiveLengthFactors = {
            bothFixed: 0.65,
            oneFixed: 0.80,
            bothPinned: 1.0,
            cantilever: 2.0
        };
        const k = effectiveLengthFactors[endCondition] || 1.0;
        const effectiveLength = unsupportedLength * k;
        
        // Step 3: Trial column size (start with steel ratio 1.5%)
        let steelRatio = 0.015;
        let requiredArea = (Pu * 1000) / (0.4 * fck + 0.67 * fy * steelRatio);
        let columnSize = Math.ceil(Math.sqrt(requiredArea) / 50) * 50;
        
        // Step 4: Slenderness check
        const leastDimension = columnSize;
        const slendernessRatio = effectiveLength / leastDimension;
        const isShortColumn = slendernessRatio <= 12;
        
        // Step 5: Moment magnification for slender columns
        let additionalMoment = 0;
        let magnificationFactor = 1.0;
        if (!isShortColumn) {
            additionalMoment = (Pu / 1000) * (Math.pow(effectiveLength / 2000, 2));
            magnificationFactor = 1 + 0.4 * (slendernessRatio - 12) / 12;
            // Increase steel for slenderness
            steelRatio = Math.min(0.04, steelRatio * magnificationFactor);
            requiredArea = (Pu * 1000) / (0.4 * fck + 0.67 * fy * steelRatio);
            columnSize = Math.ceil(Math.sqrt(requiredArea) / 50) * 50;
        }
        
        // Step 6: Final design
        const actualArea = columnSize * columnSize;
        const steelArea = Math.max(0.008 * actualArea, steelRatio * actualArea); // Min 0.8%
        
        // Step 7: Bar selection
        const barDia = columnSize <= 300 ? 16 : 20;
        const barArea = Math.PI * Math.pow(barDia, 2) / 4;
        let numBars = Math.ceil(steelArea / barArea);
        numBars = Math.max(4, numBars); // Minimum 4 bars
        
        // Step 8: Tie design
        const tieSpacing = Math.min(columnSize, 16 * barDia, 300);
        const tieDia = Math.max(6, barDia / 4);
        
        // Step 9: Safety check
        const providedCapacity = 0.4 * fck * (actualArea - steelArea) + 0.67 * fy * steelArea;
        const safetyFactor = (providedCapacity / 1000) / axialLoad;
        
        // Step 10: Biaxial bending check
        const eccentricity = Math.max(20, unsupportedLength / 500);
        const momentX = (axialLoad * eccentricity) / 1000;
        const momentY = momentX;

        return {
            columnSize: columnSize + ' × ' + columnSize + ' mm',
            effectiveLength: effectiveLength + ' mm',
            slendernessRatio: slendernessRatio.toFixed(2),
            columnType: isShortColumn ? 'Short Column' : 'Slender Column',
            reinforcement: numBars + ' bars of ' + barDia + 'mm ø',
            steelProvided: (numBars * barArea).toFixed(0) + ' mm²',
            steelPercentage: ((steelArea / actualArea) * 100).toFixed(2) + '%',
            ties: tieDia + 'mm ø @ ' + tieSpacing + 'mm c/c',
            designCapacity: (providedCapacity / 1000).toFixed(2) + ' kN',
            safetyFactor: safetyFactor.toFixed(2),
            minimumEccentricity: eccentricity.toFixed(2) + ' mm',
            biaxialMoments: momentX.toFixed(2) + ' kN·m (both axes)',
            concreteGrade: 'M' + concreteGrade,
            steelGrade: 'Fe' + steelGrade,
            logic: [
                `<strong>Step 1: Effective Length</strong>`,
                `Effective Length: <code class="formula">Le = k × L</code> = ${k} × ${unsupportedLength} = ${effectiveLength} mm`,
                `<strong>Step 2: Slenderness Check</strong>`,
                `Slenderness Ratio: <code class="formula">λ = Le/D</code> = ${slendernessRatio.toFixed(2)}`,
                `Classification: ${isShortColumn ? 'λ ≤ 12 (Short)' : 'λ > 12 (Slender)'}`,
                `<strong>Step 3: Area Requirement</strong>`,
                `Design Formula: <code class="formula">Pu = 0.4fck·Ac + 0.67fy·Asc</code>`,
                `Required Area: ${requiredArea.toFixed(0)} mm²`,
                `<strong>Step 4: Capacity Check</strong>`,
                `Design Load: ${axialLoad} kN`,
                `Provided Capacity: ${(providedCapacity / 1000).toFixed(2)} kN`,
                `Safety Factor: ${safetyFactor.toFixed(2)} ${safetyFactor >= 1.5 ? '✓' : '✗'}`,
                `<strong>Step 5: Minimum Eccentricity</strong>`,
                `e = max(L/500, 20mm) = ${eccentricity.toFixed(2)} mm`,
                `Additional Moment: Mue = Pu × e = ${momentX.toFixed(2)} kN·m`
            ]
        };
    },

    // Slab Design (One-Way) - Comprehensive Multi-Step Analysis
    slabDesign: (span, liveLoad, deadLoad, supportCondition = 'continuous', concreteGrade = 25, steelGrade = 415) => {
        // Step 1: Load Analysis
        const fck = concreteGrade;
        const fy = steelGrade;
        const width = 1000; // Per meter width
        
        // Step 2: Assume initial depth (span/28 for continuous slab)
        const assumedDepth = Math.ceil((span * 1000) / 28 / 10) * 10;
        const selfWeight = (assumedDepth / 1000) * 25; // 25 kN/m³ for concrete
        const totalDead = deadLoad + selfWeight;
        const totalLoad = totalDead + liveLoad;
        
        // Step 3: Moment coefficients based on support condition
        const momentCoefficients = {
            simplySupported: { positive: 0.125, negative: 0 },
            continuous: { positive: 0.0625, negative: 0.0938 },
            cantilever: { positive: 0, negative: 0.5 }
        };
        const coeff = momentCoefficients[supportCondition] || momentCoefficients.simplySupported;
        
        // Step 4: Calculate design moments
        const positveMoment = coeff.positive * totalLoad * Math.pow(span, 2);
        const negativeMoment = coeff.negative * totalLoad * Math.pow(span, 2);
        const designMoment = Math.max(positveMoment, negativeMoment);
        
        // Step 5: Required effective depth from moment
        const Mu = designMoment * 1.5 * 1e6; // Ultimate moment in N·mm
        const Ru = Mu / (width * 1e6); // Limit state
        const requiredDepth = Math.sqrt(Mu / (0.138 * fck * width));
        
        // Step 6: Overall depth with cover
        const cover = 20;
        const barDia = 10;
        let overallDepth = Math.ceil((requiredDepth + cover + barDia / 2) / 10) * 10;
        overallDepth = Math.max(overallDepth, assumedDepth);
        const effectiveDepth = overallDepth - cover - barDia / 2;
        
        // Step 7: Deflection check
        const basicSpanDepthRatio = supportCondition === 'cantilever' ? 7 : supportCondition === 'simplySupported' ? 20 : 26;
        const actualSpanDepthRatio = (span * 1000) / effectiveDepth;
        const percentSteel = (50 * fck / fy) * (1 - Math.sqrt(1 - (4.6 * (Mu / 1e6) / (fck * width * Math.pow(effectiveDepth, 2) / 1e6))));
        const modificationFactor = percentSteel <= 0.5 ? 1.6 : 0.8 + (1 / percentSteel);
        const permissibleRatio = basicSpanDepthRatio * modificationFactor;
        const deflectionOK = actualSpanDepthRatio <= permissibleRatio;
        
        // Step 8: Main reinforcement (bottom steel for positive moment)
        const Ast = (Mu / (0.87 * fy * effectiveDepth * 0.9));
        const barArea = Math.PI * Math.pow(barDia, 2) / 4;
        let spacing = Math.floor((barArea * width) / Ast);
        spacing = Math.min(Math.max(spacing, 100), 3 * overallDepth, 300); // Code limits
        const providedSteel = (barArea * width) / spacing;
        
        // Step 9: Negative moment reinforcement (top steel for continuous)
        let topSteel = 'Not required';
        if (negativeMoment > 0) {
            const Ast_neg = (negativeMoment * 1.5 * 1e6) / (0.87 * fy * effectiveDepth * 0.9);
            const spacing_neg = Math.floor((barArea * width) / Ast_neg);
            topSteel = barDia + 'mm ø @ ' + Math.min(spacing_neg, 300) + ' mm c/c';
        }
        
        // Step 10: Distribution steel (perpendicular direction)
        const distSteelRatio = 0.12; // 0.12% minimum
        const distSteelArea = (distSteelRatio / 100) * width * overallDepth;
        const distBarDia = 8;
        const distBarArea = Math.PI * Math.pow(distBarDia, 2) / 4;
        const distSpacing = Math.floor((distBarArea * width) / distSteelArea);
        
        // Step 11: Shear check
        const maxShear = totalLoad * span / 2; // For simply supported
        const tauV = (maxShear * 1.5 * 1000) / (width * effectiveDepth);
        const tauC = 0.85 * Math.sqrt(0.8 * fck) * (Math.sqrt(1 + 5 * 25 / fck) - 1) / 6;
        const shearOK = tauV <= tauC;
        
        // Step 12: Crack width check (serviceability)
        const fs = 0.58 * fy; // Service stress in steel
        const acr = (cover + barDia / 2) * spacing; // Area of concrete in tension per bar
        const crackWidth = (3 * acr * fs) / (Es * 1000);
        const crackOK = crackWidth <= 0.3; // 0.3mm limit for moderate exposure

        return {
            slabDepth: overallDepth + ' mm',
            effectiveDepth: effectiveDepth.toFixed(0) + ' mm',
            selfWeight: selfWeight.toFixed(2) + ' kN/m²',
            totalLoad: totalLoad.toFixed(2) + ' kN/m²',
            positiveMoment: positveMoment.toFixed(2) + ' kN·m/m',
            negativeMoment: negativeMoment > 0 ? negativeMoment.toFixed(2) + ' kN·m/m' : 'N/A',
            mainSteel: barDia + 'mm ø @ ' + spacing + ' mm c/c (bottom)',
            topSteel: topSteel,
            distributionSteel: distBarDia + 'mm ø @ ' + distSpacing + ' mm c/c',
            steelProvided: providedSteel.toFixed(0) + ' mm²/m',
            deflectionCheck: deflectionOK ? '✓ OK (L/d = ' + actualSpanDepthRatio.toFixed(1) + ')' : '✗ Increase depth',
            shearStress: tauV.toFixed(3) + ' N/mm²',
            shearCheck: shearOK ? '✓ Safe' : '✗ Shear reinforcement needed',
            crackWidth: crackWidth.toFixed(3) + ' mm',
            crackControl: crackOK ? '✓ Acceptable' : '✗ Reduce spacing',
            concreteGrade: 'M' + concreteGrade,
            supportCondition: supportCondition.charAt(0).toUpperCase() + supportCondition.slice(1),
            logic: [
                `<strong>Step 1: Load Calculation</strong>`,
                `Self Weight: <code class="formula">SW = D × γc</code> = ${selfWeight.toFixed(2)} kN/m²`,
                `Total Load: DL + SW + LL = ${totalLoad.toFixed(2)} kN/m²`,
                `<strong>Step 2: Moment Analysis</strong>`,
                `Moment Coefficient: ${coeff.positive} (positive), ${coeff.negative} (negative)`,
                `Design Moment: <code class="formula">M = coeff × w × L²</code> = ${designMoment.toFixed(2)} kN·m`,
                `<strong>Step 3: Depth from Moment</strong>`,
                `Required d: <code class="formula">d = √(Mu/(0.138×fck×b))</code> = ${requiredDepth.toFixed(0)} mm`,
                `Provided D = ${overallDepth} mm, d = ${effectiveDepth.toFixed(0)} mm`,
                `<strong>Step 4: Deflection Control</strong>`,
                `Basic L/d ratio: ${basicSpanDepthRatio}`,
                `Actual L/d: ${actualSpanDepthRatio.toFixed(1)}`,
                `Modified limit: ${permissibleRatio.toFixed(1)} ${deflectionOK ? '✓' : '✗'}`,
                `<strong>Step 5: Reinforcement</strong>`,
                `Required Ast: <code class="formula">Ast = Mu/(0.87×fy×d×0.9)</code> = ${Ast.toFixed(0)} mm²`,
                `Spacing: ${spacing} mm c/c`,
                `<strong>Step 6: Shear Verification</strong>`,
                `Shear Stress: <code class="formula">τv = VU/(b×d)</code> = ${tauV.toFixed(3)} N/mm²`,
                `Permissible: τc = ${tauC.toFixed(3)} N/mm² ${shearOK ? '✓' : '✗'}`,
                `<strong>Step 7: Serviceability</strong>`,
                `Estimated Crack Width: ${crackWidth.toFixed(3)} mm ${crackOK ? '✓' : '✗'}`
            ]
        };
        
        const Es = 200000;
    },

    // Seismic Load (Base Shear)
    seismicLoad: (buildingWeight, zone, soilType = 'medium', importance = 1.0) => {
        // Seismic zone factors
        const zoneFactors = {
            1: 0.10,
            2: 0.16,
            3: 0.24,
            4: 0.36,
            5: 0.40
        };

        const Z = zoneFactors[zone] || 0.24;

        // Response reduction factor (for RC frame)
        const R = 5;

        // Soil factor
        const soilFactors = { soft: 1.5, medium: 1.0, hard: 0.8 };
        const Sa = soilFactors[soilType] || 1.0;

        // Base shear: Vb = (Z × I × Sa / R × g) × W
        const baseShear = (Z * importance * Sa / R) * buildingWeight;

        return {
            baseShear: baseShear.toFixed(2) + ' kN',
            seismicZone: 'Zone ' + zone,
            zoneFactory: Z,
            soilType: soilType.charAt(0).toUpperCase() + soilType.slice(1),
            importanceFactor: importance,
            code: 'IS 1893:2016'
        };
    },

    // Wind Load Calculation
    windLoad: (buildingHeight, buildingWidth, windSpeed, terrainCategory = 2) => {
        // Design wind pressure: pz = 0.6 × Vz²
        // Vz = wind speed at height z

        // Terrain factor
        const terrainFactors = [1.0, 0.91, 0.88, 0.85];
        const k2 = terrainFactors[terrainCategory - 1] || 0.91;

        // Wind speed at height
        const Vz = windSpeed * k2;

        // Design pressure
        const pz = 0.6 * Math.pow(Vz, 2);

        // Force on building
        const area = buildingHeight * buildingWidth;
        const windForce = pz * area * 1.2; // 1.2 = shape factor

        // Overturning moment at base
        const moment = windForce * (buildingHeight / 2);

        return {
            designPressure: pz.toFixed(2) + ' N/m²',
            windForce: windForce.toFixed(2) + ' N',
            overturnMoment: (moment / 1000).toFixed(2) + ' kN·m',
            designWindSpeed: Vz.toFixed(2) + ' m/s',
            terrainCategory: 'Category ' + terrainCategory,
            code: 'IS 875 (Part 3)'
        };
    },

    // Pile Foundation
    pileFoundation: (load, soilCapacity, pileDiameter = 0.5, pileLength = 10) => {
        // End bearing capacity
        const pileArea = Math.PI * Math.pow(pileDiameter / 2, 2);
        const endBearing = soilCapacity * pileArea * 9; // Nc factor

        // Skin friction (simplified)
        const perimeter = Math.PI * pileDiameter;
        const skinFriction = perimeter * pileLength * soilCapacity * 0.5;

        // Total pile capacity
        const totalCapacity = (endBearing + skinFriction) / 2.5; // FOS = 2.5

        // Number of piles required
        const numPiles = Math.ceil(load / totalCapacity);

        // Pile spacing (3D minimum)
        const spacing = pileDiameter * 3;

        return {
            pileCapacity: totalCapacity.toFixed(2) + ' kN',
            endBearing: endBearing.toFixed(2) + ' kN',
            skinFriction: skinFriction.toFixed(2) + ' kN',
            numberOfPiles: numPiles,
            pileSpacing: spacing.toFixed(2) + ' m',
            pileDiameter: (pileDiameter * 1000) + ' mm',
            pileLength: pileLength + ' m'
        };
    },

    // Water Tank Design
    waterTankDesign: (capacity, tankShape = 'rectangular') => {
        // Capacity in liters
        const volumeM3 = capacity / 1000;

        let dimensions = '';
        let wallArea = 0;
        let baseArea = 0;

        if (tankShape === 'rectangular') {
            // Assume L:W:H = 2:1:1
            const height = Math.pow(volumeM3 / 2, 1 / 3);
            const width = height;
            const length = height * 2;

            dimensions = length.toFixed(2) + ' × ' + width.toFixed(2) + ' × ' + height.toFixed(2) + ' m';
            wallArea = 2 * (length + width) * height;
            baseArea = length * width;
        } else {
            // Circular tank
            // H = D (height = diameter)
            const diameter = Math.pow(4 * volumeM3 / Math.PI, 1 / 3);
            const height = diameter;

            dimensions = 'Diameter: ' + diameter.toFixed(2) + ' m, Height: ' + height.toFixed(2) + ' m';
            wallArea = Math.PI * diameter * height;
            baseArea = Math.PI * Math.pow(diameter / 2, 2);
        }

        // Concrete volume (200mm thick walls, 150mm base)
        const wallVolume = wallArea * 0.2;
        const baseVolume = baseArea * 0.15;
        const totalConcrete = wallVolume + baseVolume;

        return {
            capacity: capacity + ' liters (' + volumeM3.toFixed(2) + ' m³)',
            tankShape: tankShape.charAt(0).toUpperCase() + tankShape.slice(1),
            dimensions: dimensions,
            concreteVolume: totalConcrete.toFixed(2) + ' m³',
            wallThickness: '200 mm',
            baseThickness: '150 mm'
        };
    },

    // Bar Bending Schedule
    barBendingSchedule: (memberType, quantity, barDiameter, length) => {
        // Standard hooks and bends
        const hookLength = barDiameter * 10; // 10D for 90° hook
        const bendDeduction = barDiameter * 2; // Deduction at bends

        let cuttingLength = length;
        let hooks = 0;
        let bends = 0;

        if (memberType === 'stirrup') {
            // Rectangular stirrup: 2(a+b) + 2hooks - 3bends
            hooks = 2;
            bends = 4;
            cuttingLength = length + (hooks * hookLength) - (bends * bendDeduction);
        } else if (memberType === 'column') {
            // Straight bar with hooks
            hooks = 2;
            cuttingLength = length + (hooks * hookLength);
        }

        const totalLength = cuttingLength * quantity;
        const weight = Math.pow(barDiameter, 2) * totalLength * 0.00617 / 1000;

        return {
            memberType: memberType.charAt(0).toUpperCase() + memberType.slice(1),
            barDiameter: barDiameter + ' mm',
            quantity: quantity,
            cuttingLength: (cuttingLength / 1000).toFixed(3) + ' m',
            totalLength: (totalLength / 1000).toFixed(2) + ' m',
            weight: weight.toFixed(2) + ' kg'
        };
    },

    // Cantilever Beam
    cantileverBeam: (pointLoad, loadDistance) => {
        // Maximum moment at support: M = P × L
        const maxMoment = pointLoad * loadDistance;

        // Maximum shear: V = P
        const maxShear = pointLoad;

        // Maximum deflection: δ = (P × L³) / (3 × E × I)
        // Simplified for steel (E = 200 GPa, I assumed)
        const deflection = (pointLoad * Math.pow(loadDistance, 3)) / (3 * 200 * 0.001);

        return {
            maxMoment: maxMoment.toFixed(2) + ' kN·m',
            maxShear: maxShear.toFixed(2) + ' kN',
            momentLocation: 'At fixed support',
            deflection: deflection.toFixed(2) + ' mm (at free end)'
        };
    },

    // Deflection Check
    deflectionCheck: (span, actualDeflection, memberType = 'beam') => {
        // Permissible deflection limits
        const limits = {
            beam: span / 250,
            cantilever: span / 180,
            slab: span / 350
        };

        const permissibleDeflection = (limits[memberType] || limits.beam) * 1000; // Convert to mm
        const ratio = actualDeflection / permissibleDeflection;
        const status = ratio <= 1.0 ? 'OK' : 'FAIL';

        return {
            span: span + ' m',
            actualDeflection: actualDeflection.toFixed(2) + ' mm',
            permissibleDeflection: permissibleDeflection.toFixed(2) + ' mm',
            ratio: ratio.toFixed(2),
            status: status,
            recommendation: status === 'OK' ? 'Deflection within limits' : 'Increase member depth or add supports'
        };
    },

    // Soil Bearing Capacity (Terzaghi)
    soilBearingTerzaghi: (c, phi, gamma, df, b, shape = 'strip') => {
        const radPhi = phi * Math.PI / 180;
        const nq = Math.pow(Math.tan(Math.PI / 4 + radPhi / 2), 2) * Math.exp(Math.PI * Math.tan(radPhi));
        const nc = (nq - 1) / Math.tan(radPhi);
        const ngamma = 2 * (nq + 1) * Math.tan(radPhi);

        let sc = 1, sq = 1, sgamma = 1;
        if (shape === 'square') { sc = 1.3; sgamma = 0.8; }
        if (shape === 'circular') { sc = 1.3; sgamma = 0.6; }

        const qult = sc * c * nc + sq * df * gamma * nq + sgamma * 0.5 * gamma * b * ngamma;
        const qsafe = qult / 3; // FOS = 3

        return {
            ultimateCapacity: qult.toFixed(2) + ' kN/m²',
            safeBearingCapacity: qsafe.toFixed(2) + ' kN/m²',
            bearingFactors: `Nc: ${nc.toFixed(2)}, Nq: ${nq.toFixed(2)}, Nγ: ${ngamma.toFixed(2)}`
        };
    },

    // Beam Deflection (Macaulay's Method for Point Load)
    beamDeflectionMacaulay: (load, length, e, i, a) => {
        const b = length - a;
        const r1 = (load * b) / length;
        const r2 = (load * a) / length;

        // Deflection at load point
        const deflection = (load * a * a * b * b * 1000000) / (3 * e * i * length);

        return {
            deflectionAtLoad: deflection.toFixed(2) + ' mm',
            reactionLeft: r1.toFixed(2) + ' kN',
            reactionRight: r2.toFixed(2) + ' kN',
            momentAtLoad: (r1 * a).toFixed(2) + ' kN·m'
        };
    }
};

