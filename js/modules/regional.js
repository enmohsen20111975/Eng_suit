// Regional Engineering Settings
// This module provides region-specific engineering standards, voltages, and defaults

const RegionalSettings = {
    regions: {
        egypt: {
            code: 'EG',
            name: 'Egypt',
            nameAr: 'مصر',
            language: 'eg',
            
            // Electrical Standards
            electrical: {
                voltages: {
                    residential: { phase: 220, line: 380 },
                    commercial: { phase: 220, line: 380 },
                    industrial: { phase: 220, line: 380 }
                },
                frequency: 50,
                standards: ['ES', 'IEC 60364', 'IEC 60909'],
                defaultStandard: 'IEC',
                cableTypes: 'IEC', // IEC metric sizing
                earthingSystem: 'TN-C-S', // Most common in Egypt
                voltageDropLimits: {
                    lighting: 3,
                    power: 5
                }
            },
            
            // Structural Standards
            structural: {
                standards: ['EBC 2008', 'ECP 201', 'ECP 203', 'ACI 318'],
                defaultStandard: 'ECP',
                concreteGrades: ['C200', 'C250', 'C300', 'C350'], // Egyptian grades
                steelGrade: 'Grade 36/52', // Egyptian reinforcement steel
                seismicZone: 'Zone 3', // Egypt is in seismic zone
                windZone: 'Moderate',
                soilTypes: ['Sandy', 'Clay', 'Rock'] // Nile delta considerations
            },
            
            // Mechanical Standards
            mechanical: {
                standards: ['ES', 'ISO', 'ASME'],
                defaultStandard: 'ISO',
                pipeStandard: 'ISO 4200',
                pressureUnit: 'bar',
                temperatureUnit: 'C'
            },
            
            // Units
            units: {
                length: 'm',
                area: 'm2',
                volume: 'm3',
                pressure: 'bar',
                temperature: 'C',
                currency: 'EGP'
            },
            
            // Common Material Costs (Egyptian Pounds)
            materials: {
                concrete: { unit: 'EGP/m³', price: 1200 },
                steel: { unit: 'EGP/ton', price: 35000 },
                cable: { unit: 'EGP/m', price: 50 },
                pipe: { unit: 'EGP/m', price: 80 }
            }
        },
        
        international: {
            code: 'INT',
            name: 'International',
            nameAr: 'دولي',
            language: 'en',
            
            electrical: {
                voltages: {
                    residential: { phase: 230, line: 400 },
                    commercial: { phase: 230, line: 400 },
                    industrial: { phase: 230, line: 400 }
                },
                frequency: 50,
                standards: ['IEC 60364', 'IEC 60909', 'NEC', 'BS 7671'],
                defaultStandard: 'IEC',
                cableTypes: 'IEC',
                earthingSystem: 'TN-S',
                voltageDropLimits: {
                    lighting: 3,
                    power: 5
                }
            },
            
            structural: {
                standards: ['Eurocode 2', 'ACI 318', 'IS 456'],
                defaultStandard: 'EC2',
                concreteGrades: ['C20', 'C25', 'C30', 'C35', 'C40'],
                steelGrade: 'B500',
                seismicZone: 'Variable',
                windZone: 'Variable'
            },
            
            mechanical: {
                standards: ['ISO', 'ASME', 'DIN'],
                defaultStandard: 'ISO',
                pipeStandard: 'ISO 4200',
                pressureUnit: 'bar',
                temperatureUnit: 'C'
            },
            
            units: {
                length: 'm',
                area: 'm2',
                volume: 'm3',
                pressure: 'bar',
                temperature: 'C',
                currency: 'USD'
            },
            
            materials: {
                concrete: { unit: 'USD/m³', price: 100 },
                steel: { unit: 'USD/ton', price: 800 },
                cable: { unit: 'USD/m', price: 5 },
                pipe: { unit: 'USD/m', price: 8 }
            }
        },
        
        usa: {
            code: 'US',
            name: 'United States',
            nameAr: 'الولايات المتحدة',
            language: 'en',
            
            electrical: {
                voltages: {
                    residential: { phase: 120, line: 208 },
                    commercial: { phase: 120, line: 208 },
                    industrial: { phase: 277, line: 480 }
                },
                frequency: 60,
                standards: ['NEC 2023', 'IEEE', 'UL'],
                defaultStandard: 'NEC',
                cableTypes: 'AWG',
                earthingSystem: 'TN-C',
                voltageDropLimits: {
                    lighting: 3,
                    power: 5
                }
            },
            
            structural: {
                standards: ['ACI 318', 'AISC 360', 'IBC'],
                defaultStandard: 'ACI318',
                concreteGrades: ['2500 psi', '3000 psi', '4000 psi', '5000 psi'],
                steelGrade: 'Grade 60',
                seismicZone: 'Variable',
                windZone: 'Variable'
            },
            
            mechanical: {
                standards: ['ASME', 'ANSI', 'API'],
                defaultStandard: 'ASME',
                pipeStandard: 'ANSI B36.10',
                pressureUnit: 'psi',
                temperatureUnit: 'F'
            },
            
            units: {
                length: 'ft',
                area: 'ft2',
                volume: 'ft3',
                pressure: 'psi',
                temperature: 'F',
                currency: 'USD'
            },
            
            materials: {
                concrete: { unit: 'USD/yd³', price: 150 },
                steel: { unit: 'USD/ton', price: 900 },
                cable: { unit: 'USD/ft', price: 2 },
                pipe: { unit: 'USD/ft', price: 3 }
            }
        }
    },
    
    current: 'international',
    
    init: function() {
        const savedRegion = Storage.get('region', 'international');
        this.set(savedRegion);
        
        const selector = document.getElementById('region-selector');
        if (selector) {
            selector.value = savedRegion;
            selector.addEventListener('change', (e) => this.set(e.target.value));
        }
    },
    
    set: function(regionKey) {
        if (!this.regions[regionKey]) {
            console.warn('Unknown region:', regionKey);
            return;
        }
        
        this.current = regionKey;
        Storage.set('region', regionKey);
        
        // Update language if linked
        const region = this.regions[regionKey];
        if (region.language && Language) {
            Language.set(region.language);
        }
        
        // Dispatch event for other modules
        window.dispatchEvent(new CustomEvent('regionChanged', { 
            detail: { region: regionKey, settings: region } 
        }));
        
        // Show notification
        console.log('🌍 Region changed to:', region.name);
        console.log('📋 Benefits activated:');
        console.log('  ⚡ Voltage defaults:', region.electrical.voltages.commercial.line + 'V');
        console.log('  📏 Standards:', region.electrical.defaultStandard, '/', region.structural.defaultStandard);
        console.log('  💰 Currency:', region.units.currency);
        console.log('  🔧 Units:', region.units.length, '/', region.units.pressure, '/', region.units.temperature);
        
        // Show toast notification if available
        if (typeof this.showToast === 'function') {
            this.showToast(`Region set to ${region.name}`);
        }
    },
    
    showToast: function(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },
    
    get: function() {
        return this.regions[this.current];
    },
    
    getVoltage: function(type = 'residential') {
        const region = this.get();
        return region.electrical.voltages[type] || region.electrical.voltages.residential;
    },
    
    getStandard: function(domain = 'electrical') {
        const region = this.get();
        return region[domain]?.defaultStandard || 'IEC';
    },
    
    getStandards: function(domain = 'electrical') {
        const region = this.get();
        return region[domain]?.standards || [];
    },
    
    getCurrency: function() {
        const region = this.get();
        return region.units.currency;
    },
    
    getMaterialPrice: function(material) {
        const region = this.get();
        return region.materials[material] || null;
    },
    
    // Helper to get localized region name
    getRegionName: function(regionKey = null) {
        const key = regionKey || this.current;
        const region = this.regions[key];
        if (!region) return key;
        
        const lang = Language?.current || 'en';
        return (lang === 'ar' || lang === 'eg') ? region.nameAr : region.name;
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => RegionalSettings.init());
} else {
    RegionalSettings.init();
}
