// Bill of Quantities (BOQ) Management System
const BOQSystem = {
    // Material Quantity Takeoff
    materialTakeoff: function(itemType, length, width, height, wastage) {
        var volume = length * width * height;
        var wastagePercent = wastage || 10;
        var totalVolume = volume * (1 + wastagePercent / 100);
        
        var quantities = {};
        
        if (itemType === 'concrete') {
            // Concrete M25
            quantities = {
                concrete: totalVolume.toFixed(3) + ' m³',
                cement: (totalVolume * 380).toFixed(0) + ' kg',
                sand: (totalVolume * 0.45).toFixed(3) + ' m³',
                aggregate: (totalVolume * 0.9).toFixed(3) + ' m³',
                water: (totalVolume * 190).toFixed(0) + ' liters',
                wastage: wastagePercent + '%'
            };
        } else if (itemType === 'brick') {
            var area = length * width;
            var bricksPerSqm = 55; // For 230mm wall
            quantities = {
                area: area.toFixed(2) + ' m²',
                bricks: Math.ceil(area * bricksPerSqm * (1 + wastagePercent / 100)),
                mortar: (area * 0.03).toFixed(3) + ' m³',
                cement: (area * 0.03 * 300).toFixed(0) + ' kg',
                sand: (area * 0.03).toFixed(3) + ' m³',
                wastage: wastagePercent + '%'
            };
        } else if (itemType === 'steel') {
            var steelWeight = volume * 7850; // kg
            quantities = {
                volume: volume.toFixed(3) + ' m³',
                weight: (steelWeight * (1 + wastagePercent / 100)).toFixed(2) + ' kg',
                weightTon: ((steelWeight * (1 + wastagePercent / 100)) / 1000).toFixed(3) + ' ton',
                wastage: wastagePercent + '%'
            };
        }
        
        return quantities;
    },
    
    // Labor Cost Estimation
    laborCost: function(itemType, quantity, laborRate) {
        var rate = laborRate || 500; // Default rate per unit
        var laborHours = 0;
        var totalCost = 0;
        
        var productivity = {
            concrete: 8, // m³ per day per worker
            brick: 500, // bricks per day
            steel: 100, // kg per day
            painting: 150, // m² per day
            plumbing: 10, // points per day
            electrical: 15 // points per day
        };
        
        var prod = productivity[itemType] || 10;
        laborHours = (quantity / prod) * 8;
        totalCost = laborHours * (rate / 8);
        
        return {
            itemType: itemType.charAt(0).toUpperCase() + itemType.slice(1),
            quantity: quantity,
            productivity: prod + ' ' + itemType + '/day',
            laborHours: laborHours.toFixed(2) + ' hours',
            numberOfWorkers: Math.ceil(laborHours / 8),
            totalCost: totalCost.toFixed(2) + ' currency units',
            ratePerHour: rate / 8
        };
    },
    
    // Material Cost Calculator
    materialCost: function(material, quantity, unitRate) {
        var rate = unitRate;
        var totalCost = quantity * rate;
        
        // Add overheads
        var overhead = totalCost * 0.15; // 15% overhead
        var profit = totalCost * 0.10; // 10% profit
        var tax = (totalCost + overhead + profit) * 0.18; // 18% tax
        
        var grandTotal = totalCost + overhead + profit + tax;
        
        return {
            material: material,
            quantity: quantity,
            unitRate: rate.toFixed(2),
            basicCost: totalCost.toFixed(2),
            overhead: overhead.toFixed(2) + ' (15%)',
            profit: profit.toFixed(2) + ' (10%)',
            tax: tax.toFixed(2) + ' (18%)',
            grandTotal: grandTotal.toFixed(2)
        };
    },
    
    // Equipment Cost Estimation
    equipmentCost: function(equipmentType, days, dailyRate) {
        var baseRate = dailyRate;
        var mobilization = baseRate * 2; // 2 days mobilization
        var operatorCost = days * 300; // Operator cost per day
        var fuelCost = days * 500; // Approximate fuel cost
        
        var totalCost = (days * baseRate) + mobilization + operatorCost + fuelCost;
        
        return {
            equipment: equipmentType,
            days: days,
            dailyRate: baseRate.toFixed(2),
            mobilization: mobilization.toFixed(2),
            operatorCost: operatorCost.toFixed(2),
            fuelCost: fuelCost.toFixed(2),
            totalCost: totalCost.toFixed(2)
        };
    },
    
    // Project Cost Summary
    projectSummary: function(materialCost, laborCost, equipmentCost, area) {
        var directCost = materialCost + laborCost + equipmentCost;
        var indirectCost = directCost * 0.15; // 15% indirect costs
        var contingency = directCost * 0.10; // 10% contingency
        var totalCost = directCost + indirectCost + contingency;
        
        var costPerSqm = totalCost / area;
        
        return {
            materialCost: materialCost.toFixed(2),
            laborCost: laborCost.toFixed(2),
            equipmentCost: equipmentCost.toFixed(2),
            directCost: directCost.toFixed(2),
            indirectCost: indirectCost.toFixed(2) + ' (15%)',
            contingency: contingency.toFixed(2) + ' (10%)',
            totalProjectCost: totalCost.toFixed(2),
            projectArea: area.toFixed(2) + ' m²',
            costPerSqm: costPerSqm.toFixed(2) + ' per m²'
        };
    },
    
    // Payment Schedule Generator
    paymentSchedule: function(totalCost, milestones) {
        var advancePayment = totalCost * 0.10; // 10% advance
        var remainingCost = totalCost - advancePayment;
        var paymentPerMilestone = remainingCost / (milestones - 1);
        
        var schedule = {
            totalProjectCost: totalCost.toFixed(2),
            advancePayment: advancePayment.toFixed(2) + ' (10%)',
            milestones: milestones,
            paymentPerMilestone: paymentPerMilestone.toFixed(2),
            retentionMoney: (totalCost * 0.05).toFixed(2) + ' (5%)',
            finalPayment: (paymentPerMilestone - (totalCost * 0.05)).toFixed(2)
        };
        
        return schedule;
    },
    
    // Rate Analysis
    rateAnalysis: function(itemDescription, materialCost, laborCost, equipmentCost, quantity) {
        var totalCost = materialCost + laborCost + equipmentCost;
        var overheadProfit = totalCost * 0.15; // 15% overhead + profit
        var ratePerUnit = (totalCost + overheadProfit) / quantity;
        
        return {
            item: itemDescription,
            quantity: quantity,
            materialCost: materialCost.toFixed(2),
            laborCost: laborCost.toFixed(2),
            equipmentCost: equipmentCost.toFixed(2),
            totalCost: totalCost.toFixed(2),
            overheadProfit: overheadProfit.toFixed(2) + ' (15%)',
            ratePerUnit: ratePerUnit.toFixed(2),
            totalRate: (ratePerUnit * quantity).toFixed(2)
        };
    },
    
    // Currency Converter
    currencyConverter: function(amount, fromCurrency, toCurrency, exchangeRate) {
        var convertedAmount = amount * exchangeRate;
        
        return {
            originalAmount: amount.toFixed(2) + ' ' + fromCurrency,
            exchangeRate: exchangeRate,
            convertedAmount: convertedAmount.toFixed(2) + ' ' + toCurrency,
            conversion: '1 ' + fromCurrency + ' = ' + exchangeRate + ' ' + toCurrency
        };
    }
};
