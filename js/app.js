// Notification System
const Notifications = {
    show: function(message, type = 'info', duration = 5000) {
        const container = document.getElementById('notification-container') || this.createContainer();
        
        const notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="font-size: 24px;">${icons[type] || icons.info}</div>
                <div style="flex: 1;">${message}</div>
                <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 20px; cursor: pointer; opacity: 0.7;">&times;</button>
            </div>
        `;
        
        container.appendChild(notification);
        
        // Auto-remove after duration
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    },
    
    createContainer: function() {
        const container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 400px;
        `;
        document.body.appendChild(container);
        
        // Add notification styles
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    padding: 16px 20px;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1);
                    backdrop-filter: blur(10px);
                    color: white;
                    font-weight: 500;
                    animation: slideIn 0.3s ease-out;
                    min-width: 300px;
                }
                .notification-success {
                    background: linear-gradient(135deg, rgba(16, 185, 129, 0.95), rgba(5, 150, 105, 0.95));
                    border-left: 4px solid #10b981;
                }
                .notification-error {
                    background: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(220, 38, 38, 0.95));
                    border-left: 4px solid #ef4444;
                }
                .notification-warning {
                    background: linear-gradient(135deg, rgba(245, 158, 11, 0.95), rgba(217, 119, 6, 0.95));
                    border-left: 4px solid #f59e0b;
                }
                .notification-info {
                    background: linear-gradient(135deg, rgba(59, 130, 246, 0.95), rgba(37, 99, 235, 0.95));
                    border-left: 4px solid #3b82f6;
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        return container;
    },
    
    success: function(message, duration) {
        this.show(message, 'success', duration);
    },
    
    error: function(message, duration) {
        this.show(message, 'error', duration);
    },
    
    warning: function(message, duration) {
        this.show(message, 'warning', duration);
    },
    
    info: function(message, duration) {
        this.show(message, 'info', duration);
    }
};

// Main Application
const App = {
    modules: {
        electrical: {
            name: 'Electrical Engineering',
            icon: '⚡',
            description: 'Load estimation, cable sizing, and transformer analysis',
            calculators: {
                'Load Calculation': { key: 'loadCalculation', level: 'beginner', desc: 'Calculate current and power requirements for electrical loads' },
                'Cable Sizing': { key: 'cableSizing', level: 'beginner', desc: 'Determine appropriate cable size based on current and voltage drop' },
                'Voltage Drop': { key: 'voltageDrop', level: 'beginner', desc: 'Calculate voltage drop across cable runs' },
                'Transformer Sizing': { key: 'transformerSizing', level: 'beginner', desc: 'Select transformer capacity with growth factor' },
                'Lighting Design': { key: 'lightingDesign', level: 'medium', desc: 'Design lighting layout using lumen method' },
                'UPS Sizing': { key: 'upsSizing', level: 'medium', desc: 'Calculate UPS and battery requirements for backup power' },
                'Generator Sizing': { key: 'generatorSizing', level: 'medium', desc: 'Size generator for running and starting loads' },
                'Solar PV System': { key: 'solarPVSystem', level: 'medium', desc: 'Design solar photovoltaic system components' },
                'Power Factor Correction': { key: 'powerFactorCorrection', level: 'medium', desc: 'Calculate capacitor bank size for power factor improvement' },
                'Earthing Conductor': { key: 'earthingConductor', level: 'medium', desc: 'Size earthing conductor based on fault current' },
                'Cable Tray': { key: 'cableTray', level: 'medium', desc: 'Determine cable tray size and support spacing' },
                'Emergency Lighting': { key: 'emergencyLighting', level: 'medium', desc: 'Design emergency and exit lighting systems' },
                'Fire Alarm Cable': { key: 'fireAlarmCable', level: 'medium', desc: 'Size fire alarm loop cables with voltage drop consideration' },
                'Switchgear Selection': { key: 'switchgearSelection', level: 'advanced', desc: 'Select switchgear based on rated current and fault level' },
                'Short Circuit Analysis': { key: 'shortCircuit', level: 'advanced', desc: 'Calculate fault currents and breaking capacity requirements' },
                'Busbar Sizing': { key: 'busbarSizing', level: 'advanced', desc: 'Design busbar dimensions based on current density' },
                'Motor Starting': { key: 'motorStarting', level: 'advanced', desc: 'Analyze motor starting current and voltage dip' },
                'Harmonic Analysis': { key: 'harmonicAnalysis', level: 'advanced', desc: 'Calculate total harmonic distortion and filter requirements' },
                'Diversity Factor': { key: 'diversityFactor', level: 'advanced', desc: 'Calculate maximum demand with diversity factors' },
                'Grounding Grid': { key: 'groundingGrid', level: 'advanced', desc: 'Design substation grounding grid with touch/step voltage analysis' }
            }
        },
        mechanical: {
            name: 'Mechanical Engineering',
            icon: '⚙️',
            description: 'HVAC load estimation, pump sizing, and fluid dynamics',
            calculators: {
                'Pipe Sizing': { key: 'pipeSizing', level: 'beginner', desc: 'Calculate pipe diameter based on flow rate and velocity' },
                'Duct Sizing': { key: 'ductSizing', level: 'beginner', desc: 'Determine duct dimensions for air flow requirements' },
                'Fan Selection': { key: 'fanSelection', level: 'beginner', desc: 'Select fan power based on airflow and pressure' },
                'Pump Sizing': { key: 'pumpSizing', level: 'medium', desc: 'Calculate pump head and power for fluid systems' },
                'Heat Transfer': { key: 'heatTransfer', level: 'medium', desc: 'Calculate heat transfer through walls and surfaces' },
                'Boiler Sizing': { key: 'boilerSizing', level: 'medium', desc: 'Size boiler capacity for heating loads' },
                'Compressor Sizing': { key: 'compressorSizing', level: 'medium', desc: 'Calculate compressor power for pneumatic systems' },
                'BMS Point Count': { key: 'bmsPointCount', level: 'medium', desc: 'Estimate building management system I/O points' },
                'HVAC Load Calculation': { key: 'hvacLoad', level: 'advanced', desc: 'Comprehensive heating and cooling load calculation' },
                'Chiller Selection': { key: 'chillerSelection', level: 'advanced', desc: 'Select chiller type and capacity with efficiency analysis' },
                'Cooling Tower': { key: 'coolingTowerSizing', level: 'advanced', desc: 'Size cooling tower for heat rejection' },
                'AHU Selection': { key: 'ahuSelection', level: 'advanced', desc: 'Design air handling unit with mixed air calculation' },
                'Refrigeration System': { key: 'refrigerationSystem', level: 'advanced', desc: 'Design refrigeration cycle with COP calculation' },
                'Psychrometric': { key: 'psychrometric', level: 'advanced', desc: 'Calculate air properties and psychrometric processes' },
                'Steam System': { key: 'steamSystem', level: 'advanced', desc: 'Design steam distribution system with condensate return' }
            }
        },
        civil: {
            name: 'Civil Engineering',
            icon: '🏗️',
            description: 'Structural beam design, foundation checks, and reinforcement',
            calculators: {
                'Concrete Volume': { key: 'concreteVolume', level: 'beginner', desc: 'Calculate concrete quantity with wastage' },
                'Steel Weight': { key: 'steelWeight', level: 'beginner', desc: 'Calculate reinforcement steel weight' },
                'Foundation Area': { key: 'foundationArea', level: 'beginner', desc: 'Determine foundation area from bearing capacity' },
                'Earthwork Volume': { key: 'earthworkVolume', level: 'beginner', desc: 'Calculate excavation volume with swelling factor' },
                'Bar Bending Schedule': { key: 'barBendingSchedule', level: 'medium', desc: 'Generate bar cutting and bending schedule' },
                'Cantilever Beam': { key: 'cantileverBeam', level: 'medium', desc: 'Analyze cantilever beam forces and deflection' },
                'Deflection Check': { key: 'deflectionCheck', level: 'medium', desc: 'Verify beam deflection against code limits' },
                'Retaining Wall': { key: 'retainingWallPressure', level: 'medium', desc: 'Calculate lateral earth pressure on retaining walls' },
                'Water Tank Design': { key: 'waterTankDesign', level: 'medium', desc: 'Design water tank walls and base slab' },
                'Beam Load': { key: 'beamLoad', level: 'advanced', desc: 'Comprehensive beam design with reinforcement and deflection' },
                'Column Design': { key: 'columnDesign', level: 'advanced', desc: 'Design RCC column with slenderness and biaxial bending' },
                'Slab Design': { key: 'slabDesign', level: 'advanced', desc: 'Complete one-way slab design with serviceability checks' },
                'Pile Foundation': { key: 'pileFoundation', level: 'advanced', desc: 'Design pile foundation with capacity and settlement' },
                'Seismic Load': { key: 'seismicLoad', level: 'advanced', desc: 'Calculate seismic base shear per IS 1893' },
                'Wind Load': { key: 'windLoad', level: 'advanced', desc: 'Calculate wind pressure and forces on structures' }
            }
        },
        infrastructure: {
            name: 'Infrastructure Engineering',
            icon: '🌉',
            description: 'Drainage, road design, and utility networks',
            calculators: {
                'Traffic Signal Timing': { key: 'trafficSignal', level: 'beginner', desc: 'Calculate traffic signal cycle and green times' },
                'Storm Water Drainage': { key: 'stormDrainage', level: 'medium', desc: 'Size drainage pipes using rational method' },
                'Water Supply Network': { key: 'waterSupply', level: 'medium', desc: 'Design water distribution network with pressure analysis' },
                'Culvert Design': { key: 'culvertDesign', level: 'medium', desc: 'Hydraulic design of culverts and cross drains' },
                'Sewer System Design': { key: 'sewerDesign', level: 'advanced', desc: 'Design sanitary sewer network with Manning equation' },
                'Road Geometric Design': { key: 'roadCurve', level: 'advanced', desc: 'Design horizontal and vertical road alignments' },
                'Pavement Design': { key: 'pavementDesign', level: 'advanced', desc: 'Design flexible and rigid pavement layers' },
                'Bridge Load Capacity': { key: 'bridgeLoad', level: 'advanced', desc: 'Analyze bridge loading and capacity per IRC codes' }
            }
        },
        it: {
            name: 'IT Infrastructure',
            icon: '💻',
            description: 'Data center power, fiber optic links, network bandwidth',
            calculators: {
                'Network Bandwidth': { key: 'networkBandwidth', level: 'beginner', desc: 'Calculate network bandwidth requirements' },
                'Server Room Sizing': { key: 'serverRoomSize', level: 'beginner', desc: 'Determine server room space requirements' },
                'Network Switch Ports': { key: 'networkSwitch', level: 'beginner', desc: 'Calculate required network switch ports' },
                'Cable Management': { key: 'cableManagement', level: 'medium', desc: 'Plan structured cabling pathways and labeling' },
                'Cooling CFM': { key: 'coolingCFM', level: 'medium', desc: 'Calculate cooling airflow for equipment heat load' },
                'Data Center Power': { key: 'dataCenterPower', level: 'advanced', desc: 'Calculate data center power and PUE' },
                'UPS Redundancy': { key: 'upsRedundancy', level: 'advanced', desc: 'Design UPS redundancy configurations (N+1, 2N)' },
                'Fiber Optic Link Budget': { key: 'fiberOptic', level: 'advanced', desc: 'Calculate fiber optic link loss and budget' }
            }
        },
        crossDiscipline: {
            name: 'Cross-Discipline',
            icon: '🔗',
            description: 'Lifecycle analysis, carbon calculation, economic evaluation',
            calculators: {
                'Rainwater Harvesting': { key: 'rainwaterHarvesting', level: 'beginner', desc: 'Calculate rainwater collection capacity' },
                'Carbon Footprint': { key: 'carbonFootprint', level: 'medium', desc: 'Estimate building carbon emissions' },
                'Fire Sprinkler System': { key: 'fireSprinkler', level: 'medium', desc: 'Design fire sprinkler coverage and flow' },
                'Acoustic Design': { key: 'acousticDesign', level: 'medium', desc: 'Calculate room acoustics and sound insulation' },
                'Solar Gain Analysis': { key: 'solarGain', level: 'medium', desc: 'Analyze solar heat gain through glazing' },
                'Green Roof Design': { key: 'greenRoof', level: 'medium', desc: 'Design vegetated roof system layers' },
                'Life Cycle Cost': { key: 'lifeCycleCost', level: 'advanced', desc: 'Analyze lifecycle costs with NPV and ROI' },
                'LEED Points': { key: 'leedPoints', level: 'advanced', desc: 'Calculate LEED certification credits' }
            }
        },
        tools: {
            name: 'Tools',
            icon: '🛠️',
            description: 'Unit conversion and other engineering utilities',
            calculators: {
                'Length Conversion': { key: 'lengthConversion', level: 'beginner', desc: 'Convert between length units (mm, m, ft, in)' },
                'Area Conversion': { key: 'areaConversion', level: 'beginner', desc: 'Convert between area units' },
                'Volume Conversion': { key: 'volumeConversion', level: 'beginner', desc: 'Convert between volume units' },
                'Pressure Conversion': { key: 'pressureConversion', level: 'beginner', desc: 'Convert between pressure units' },
                'Temperature Conversion': { key: 'temperatureConversion', level: 'beginner', desc: 'Convert between °C, °F, K' },
                'Power Conversion': { key: 'powerConversion', level: 'beginner', desc: 'Convert between power units (W, kW, HP)' },
                'Material Properties': { key: 'materialProperties', level: 'medium', desc: 'Reference material properties database' },
                'Standard References': { key: 'standardReferences', level: 'medium', desc: 'Engineering codes and standards reference' }
            }
        },
        reports: {
            name: 'Reports',
            icon: '📋',
            description: 'Generate, view, and export calculation reports',
            calculators: {
                'Generate PDF Report': 'comingSoon',
                'Export to Excel': 'comingSoon'
            }
        },
        boq: {
            name: 'Bill of Quantities',
            icon: '📄',
            description: 'Manage and export the Bill of Quantities',
            calculators: {
                'Material Takeoff': { key: 'materialTakeoff', level: 'beginner', desc: 'Estimate material quantities from drawings' },
                'Currency Converter': { key: 'currencyConverter', level: 'beginner', desc: 'Convert between project currencies' },
                'Material Cost': { key: 'materialCost', level: 'medium', desc: 'Calculate material costs with market rates' },
                'Labor Cost': { key: 'laborCost', level: 'medium', desc: 'Estimate labor costs by trade and hours' },
                'Equipment Cost': { key: 'equipmentCost', level: 'medium', desc: 'Calculate equipment rental and operating costs' },
                'Rate Analysis': { key: 'rateAnalysis', level: 'advanced', desc: 'Detailed rate analysis for BOQ items' },
                'Project Summary': { key: 'projectSummary', level: 'advanced', desc: 'Generate comprehensive project cost summary' },
                'Payment Schedule': { key: 'paymentSchedule', level: 'advanced', desc: 'Create milestone-based payment schedule' }
            }
        }
    },

    init: () => {
        // Initialize modules
        Theme.init();
        Language.init();
        ReportSystem.init();

        // Register routes
        Router.register('dashboard', App.renderDashboard);
        Router.register('electrical', App.renderModule);
        Router.register('mechanical', App.renderModule);
        Router.register('civil', App.renderModule);
        Router.register('infrastructure', App.renderModule);
        Router.register('it', App.renderModule);
        Router.register('crossDiscipline', App.renderModule);
        Router.register('calculator', App.renderCalculator);

        // Console Controls
        const backBtn = document.getElementById('back-to-dashboard');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                document.getElementById('console-view').classList.add('hidden');
                document.getElementById('dashboard-view').classList.remove('hidden');
                Router.navigate('dashboard');
            });
        }

        const searchInput = document.getElementById('calc-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => App.filterSidebar(e.target.value));
        }

        // Initial Sidebar Population
        App.populateSidebar();

        // Load dashboard
        Router.navigate('dashboard');

        // Initialize country selector
        const countrySelector = document.getElementById('country-selector');
        if (countrySelector) {
            const savedCountry = Storage.get('country', 'international');
            countrySelector.value = savedCountry;
            countrySelector.addEventListener('change', (e) => {
                Storage.set('country', e.target.value);
            });
        }
    },

    populateSidebar: (categoryFilter = null) => {
        const sidebarNav = document.getElementById('sidebar-nav');
        if (!sidebarNav) return;

        const levelIcons = {
            beginner: '🟢',
            medium: '🟡',
            advanced: '🔴'
        };

        const levelLabels = {
            beginner: 'Beginner',
            medium: 'Medium',
            advanced: 'Advanced'
        };

        let html = '';
        Object.entries(App.modules).forEach(([modKey, module]) => {
            // Skip if category filter is set and doesn't match
            if (categoryFilter && modKey !== categoryFilter) return;
            
            // Group calculators by difficulty level
            const byLevel = { beginner: [], medium: [], advanced: [] };
            Object.entries(module.calculators).forEach(([calcName, calcData]) => {
                if (typeof calcData === 'object' && calcData.key) {
                    byLevel[calcData.level].push({ name: calcName, data: calcData });
                }
            });

            html += `<div class="sidebar-category"><h4>${module.icon} ${module.name}</h4>`;
            
            // Display by difficulty level
            ['beginner', 'medium', 'advanced'].forEach(level => {
                if (byLevel[level].length > 0) {
                    html += `<div class="difficulty-group"><span class="difficulty-label">${levelIcons[level]} ${levelLabels[level]}</span>`;
                    byLevel[level].forEach(calc => {
                        html += `
                            <div class="sidebar-item" 
                                onclick="Router.navigate('calculator', '${modKey}', '${calc.data.key}', '${calc.name}')" 
                                data-name="${calc.name.toLowerCase()}" 
                                data-module="${modKey}"
                                data-level="${level}"
                                title="${calc.data.desc}">
                                <span>${calc.name}</span>
                                <span class="level-badge ${level}">${levelIcons[level]}</span>
                            </div>
                        `;
                    });
                    html += `</div>`;
                }
            });
            
            html += `</div>`;
        });
        sidebarNav.innerHTML = html;
    },

    filterSidebar: (query) => {
        const items = document.querySelectorAll('.sidebar-item');
        const categories = document.querySelectorAll('.sidebar-category');
        const q = query.toLowerCase();
        
        items.forEach(item => {
            const name = item.getAttribute('data-name');
            item.style.display = name.includes(q) ? 'flex' : 'none';
        });
        
        // Hide categories that have no visible items
        categories.forEach(category => {
            const visibleItems = category.querySelectorAll('.sidebar-item[style*="flex"]').length;
            category.style.display = visibleItems > 0 ? 'block' : 'none';
        });
    },

    showDashboard: () => {
        document.getElementById('console-view').classList.add('hidden');
        document.getElementById('dashboard-view').classList.remove('hidden');
        Router.navigate('dashboard');
    },

    renderDashboard: () => {
        const content = document.getElementById('app-content');
        let html = '<div class="dashboard-header"><h1>EngiSuite Professional</h1><p>Select a module or start a workflow</p></div>';

        // Add Workflow Section
        html += `
            <div class="workflows-section" style="margin-bottom: 3rem;">
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #3b82f6; display: flex; align-items: center; gap: 10px;">
                    🔄 <span>Integrated Workflows</span>
                    <span style="background: linear-gradient(135deg, #f59e0b, #ef4444); padding: 4px 12px; border-radius: 12px; font-size: 0.7rem; color: white; font-weight: 700;">NEW</span>
                </h2>
                <p style="color: #9ca3af; margin-bottom: 1.5rem;">Multi-stage engineering workflows that chain calculations together</p>
                <div class="workflows-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
                    ${Object.entries(WorkflowEngine.workflows).map(([key, workflow]) => `
                        <div class="workflow-card card glass" data-workflow-id="${key}" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; padding: 1.5rem; border: 2px solid transparent;">
                            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 1rem;">
                                <div style="font-size: 3rem;">${workflow.icon}</div>
                                <div>
                                    <h3 style="font-size: 1.2rem; color: #f8fafc; margin-bottom: 0.3rem;">${workflow.name}</h3>
                                    <span style="background: rgba(59, 130, 246, 0.2); padding: 4px 10px; border-radius: 8px; font-size: 0.75rem; color: #60a5fa; text-transform: uppercase; font-weight: 600;">${workflow.discipline}</span>
                                </div>
                            </div>
                            <p style="color: #9ca3af; margin-bottom: 1rem; line-height: 1.5;">${workflow.description}</p>
                            <div style="display: flex; align-items: center; justify-content: space-between;">
                                <span style="color: #64748b; font-size: 0.9rem;">
                                    <strong>${workflow.stages.length}</strong> Stages
                                </span>
                                <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); padding: 8px 20px; border-radius: 8px; color: white; font-weight: 600; font-size: 0.9rem;">
                                    Start →
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        html += '<h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #3b82f6;">📊 Engineering Modules</h2>';
        html += '<div class="modules-grid">';

        Object.entries(App.modules).forEach(([key, module]) => {
            const calcCount = Object.keys(module.calculators).length;
            const comingSoonCount = Object.values(module.calculators).filter(v => v === 'comingSoon').length;
            const activeCount = calcCount - comingSoonCount;

            html += `
                <div class="module-card" onclick="App.openModuleConsole('${key}')">
                    <div class="module-header">
                        <div class="module-icon-large">${module.icon}</div>
                        <div class="module-info">
                            <h3>${module.name}</h3>
                            <p class="module-desc">${module.description}</p>
                        </div>
                    </div>
                    <div class="module-stats">
                        <span class="badge">${activeCount} Active</span>
                        ${comingSoonCount > 0 ? '<span class="badge badge-secondary">' + comingSoonCount + ' Coming Soon</span>' : ''}
                    </div>
                </div>
            `;
        });

        html += '</div>';
        content.innerHTML = html;
        
        // Update breadcrumb
        const breadcrumbExtra = document.getElementById('breadcrumb-extra');
        if (breadcrumbExtra) {
            breadcrumbExtra.innerHTML = '';
        }
        
        // Show dashboard view, hide console
        document.getElementById('dashboard-view').classList.remove('hidden');
        document.getElementById('console-view').classList.add('hidden');
        
        // Bind workflow card click events
        document.querySelectorAll('.workflow-card[data-workflow-id]').forEach(card => {
            card.addEventListener('click', function() {
                const workflowId = this.getAttribute('data-workflow-id');
                WorkflowEngine.startWorkflow(workflowId);
            });
        });
    },
    
    openModuleConsole: (moduleKey) => {
        // Hide dashboard, show console
        document.getElementById('dashboard-view').classList.add('hidden');
        document.getElementById('console-view').classList.remove('hidden');
        
        // Update breadcrumb
        const module = App.modules[moduleKey];
        const breadcrumbExtra = document.getElementById('breadcrumb-extra');
        if (breadcrumbExtra && module) {
            breadcrumbExtra.innerHTML = `
                <span style="color: #4b5563;">›</span>
                <span style="color: #f8fafc; font-weight: 600;">${module.icon} ${module.name}</span>
            `;
        }
        
        // Populate sidebar with only this module's calculators
        App.populateSidebar(moduleKey);
        
        // Show welcome message in workspace with BACK BUTTON
        const moduleData = App.modules[moduleKey];
        const workspaceContent = document.getElementById('workspace-content');
        workspaceContent.innerHTML = `
            <div class="calculator-container">
                <div style="margin-bottom: 20px;">
                    <button onclick="App.showDashboard()" style="padding: 10px 20px; background: #3b82f6; border: none; border-radius: 6px; color: white; cursor: pointer; font-size: 14px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px;">
                        <span style="font-size: 18px;">←</span> Back to Dashboard
                    </button>
                </div>
                <div class="workspace-header">
                    <div class="module-icon-large">${moduleData.icon}</div>
                    <div>
                        <h2>${moduleData.name}</h2>
                        <p class="text-muted">${moduleData.description}</p>
                    </div>
                </div>
                <div class="card glass mt-4 text-center" style="padding: 3rem;">
                    <h3>Select a calculator from the sidebar</h3>
                    <p class="text-muted">Choose any calculator to begin your engineering calculations</p>
                </div>
                <div id="region-info" class="card glass mt-4" style="padding: 1.5rem; background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));">
                    <!-- Regional info will be populated here -->
                </div>
            </div>
        `;
        
        // Populate regional info
        if (typeof RegionalSettings !== 'undefined') {
            const regionInfo = document.getElementById('region-info');
            if (regionInfo) {
                const region = RegionalSettings.get();
                regionInfo.innerHTML = `
                    <h4 style="margin-bottom: 1rem; color: #3b82f6;">🌍 Regional Settings: ${RegionalSettings.getRegionName()}</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <div>
                            <strong>⚡ Electrical</strong>
                            <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #9ca3af;">
                                Standard: ${region.electrical.defaultStandard}<br>
                                Voltage: ${region.electrical.voltages.commercial.phase}V / ${region.electrical.voltages.commercial.line}V<br>
                                Frequency: ${region.electrical.frequency} Hz
                            </p>
                        </div>
                        <div>
                            <strong>🏗️ Structural</strong>
                            <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #9ca3af;">
                                Code: ${region.structural.defaultStandard}<br>
                                Steel: ${region.structural.steelGrade}<br>
                                Seismic: ${region.structural.seismicZone}
                            </p>
                        </div>
                        <div>
                            <strong>⚙️ Mechanical</strong>
                            <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #9ca3af;">
                                Standard: ${region.mechanical.defaultStandard}<br>
                                Pressure: ${region.mechanical.pressureUnit}<br>
                                Temp: °${region.mechanical.temperatureUnit}
                            </p>
                        </div>
                        <div>
                            <strong>💰 Pricing</strong>
                            <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem; color: #9ca3af;">
                                Currency: ${region.units.currency}<br>
                                Concrete: ${region.materials.concrete.price} ${region.materials.concrete.unit}<br>
                                Steel: ${region.materials.steel.price} ${region.materials.steel.unit}
                            </p>
                        </div>
                    </div>
                `;
            }
        }
        
        // Clear search
        const searchInput = document.getElementById('calc-search');
        if (searchInput) searchInput.value = '';
    },

    renderModule: (moduleKey) => {
        const module = App.modules[moduleKey];
        if (!module) return;

        const content = document.getElementById('app-content');
        let html = `
            <div class="module-page-header">
                <div class="module-icon-large">${module.icon}</div>
                <div>
                    <h2>${module.name}</h2>
                    <p class="text-muted">${module.description}</p>
                </div>
            </div>
        `;

        if (Object.keys(module.calculators).length > 0) {
            html += '<div class="calculators-list">';
            Object.entries(module.calculators).forEach(([name, calcKey]) => {
                const isComingSoon = calcKey === 'comingSoon';
                html += `
                    <div class="calculator-item ${isComingSoon ? 'coming-soon' : ''}" 
                         ${!isComingSoon ? 'onclick="Router.navigate(\'calculator\', \'' + moduleKey + '\', \'' + calcKey + '\', \'' + name + '\')"' : ''}>
                        <div class="calculator-info">
                            <h3>${name}</h3>
                            ${isComingSoon ? '<span class="badge badge-secondary">Coming Soon</span>' : '<span class="badge badge-success">Active</span>'}
                        </div>
                        ${!isComingSoon ? '<div class="calculator-arrow">→</div>' : ''}
                    </div>
                `;
            });
            html += '</div>';
        } else {
            html += '<div class="card text-center"><h3>Coming Soon!</h3><p>This module is under development.</p></div>';
        }

        content.innerHTML = html;
    },

    renderCalculator: (moduleKey, calcKey, calcName) => {
        const dashboardContent = document.getElementById('app-content');
        const workspaceContent = document.getElementById('workspace-content');

        // Use workspace if in console mode, otherwise dashboard
        const content = Router.currentRoute === 'dashboard' ? dashboardContent : workspaceContent;

        if (calcKey === 'comingSoon') {
            content.innerHTML = `
                <div class="calculator-container">
                    <div class="coming-soon-box">
                        <div class="coming-soon-icon">🚧</div>
                        <h2>${calcName}</h2>
                        <p class="text-muted">This calculator is currently under development.</p>
                        <button class="btn btn-primary" onclick="Router.navigate('dashboard')">Back to Dashboard</button>
                    </div>
                </div>
            `;
            return;
        }

        content.innerHTML = `
            <div class="calculator-container">
                <div class="workspace-header">
                    <h2>${calcName}</h2>
                    <p class="text-muted">${App.modules[moduleKey].name} Module</p>
                </div>
                <div id="calculator-form" class="card glass mt-4">
                    ${App.getCalculatorForm(moduleKey, calcKey)}
                </div>
                <div id="calculator-results" class="hidden"></div>
            </div>
        `;

        // Update active sidebar item
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
            if (item.textContent.trim() === calcName) item.classList.add('active');
        });

        // Attach form handler
        const form = document.getElementById('calc-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                App.handleCalculation(moduleKey, calcKey);
            });
            
            // Auto-populate regional defaults
            if (typeof RegionalSettings !== 'undefined') {
                const voltageInputs = form.querySelectorAll('input[name="voltage"], input[name="voltageSystem"]');
                voltageInputs.forEach(input => {
                    if (!input.value || input.value === '400') {
                        const voltage = RegionalSettings.getVoltage('commercial');
                        input.value = voltage.line;
                        input.placeholder = `Default: ${voltage.line}V (${RegionalSettings.getRegionName()})`;
                    }
                });
                
                // Auto-select regional standard
                const standardSelect = form.querySelector('select[name="standard"]');
                if (standardSelect && moduleKey === 'electrical') {
                    const regionalStd = RegionalSettings.getStandard('electrical');
                    if (standardSelect.querySelector(`option[value="${regionalStd}"]`)) {
                        standardSelect.value = regionalStd;
                    }
                }
            }
        }
    },

    getCalculatorForm: (moduleKey, calcKey) => {
        const forms = {
            electrical: {
                loadCalculation: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Power (kW)</label>
                            <input type="number" name="power" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="400" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Power Factor</label>
                            <input type="number" name="powerFactor" class="input" step="0.01" min="0" max="1" value="0.85" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Type</label>
                            <select name="systemType" class="select-input input">
                                <option value="3phase">3-Phase</option>
                                <option value="1phase">1-Phase</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                cableSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">⚙️ Design Standard</label>
                            <select name="standard" class="select-input input">
                                <option value="IEC">IEC 60364 (International)</option>
                                <option value="NEC">NEC 2023 (USA)</option>
                                <option value="BS7671">BS 7671 (UK)</option>
                                <option value="AS3000">AS/NZS 3000 (Australia/NZ)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Load Current (A)</label>
                            <input type="number" name="current" class="input" required step="0.1" placeholder="Actual load current" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Cable Length (m)</label>
                            <input type="number" name="length" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Voltage (V)</label>
                            <input type="number" name="voltageSystem" class="input" required value="400" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Circuit Type</label>
                            <select name="circuitType" class="select-input input">
                                <option value="power">Power Circuit (5% max drop)</option>
                                <option value="lighting">Lighting Circuit (3% max drop)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Installation Method</label>
                            <select name="installMethod" class="select-input input">
                                <option value="conduit">In Conduit/Trunking</option>
                                <option value="cableTray">On Cable Tray</option>
                                <option value="directBuried">Direct Buried</option>
                                <option value="openAir">Open Air/Clipped</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate & Verify</button>
                    </form>
                `,
                transformerSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Total Load (kVA)</label>
                            <input type="number" name="totalLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Growth Factor</label>
                            <input type="number" name="growthFactor" class="input" value="1.25" step="0.01" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                powerFactorCorrection: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Active Power (kW)</label>
                            <input type="number" name="activePower" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Current Power Factor</label>
                            <input type="number" name="currentPF" class="input" required step="0.01" min="0" max="1" value="0.7" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Target Power Factor</label>
                            <input type="number" name="targetPF" class="input" required step="0.01" min="0" max="1" value="0.95" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                generatorSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Running Load (kVA)</label>
                            <input type="number" name="runningLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Starting Load (kVA)</label>
                            <input type="number" name="startingLoad" class="input" required step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                shortCircuit: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">System Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="400" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Transformer kVA</label>
                            <input type="number" name="transformerKVA" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Impedance (%)</label>
                            <input type="number" name="impedance" class="input" required value="5" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                lightingDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Room Length (m)</label>
                            <input type="number" name="roomLength" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Room Width (m)</label>
                            <input type="number" name="roomWidth" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Room Height (m)</label>
                            <input type="number" name="roomHeight" class="input" required value="3" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Target Lux</label>
                            <input type="number" name="targetLux" class="input" required value="300" step="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lighting Type</label>
                            <select name="lightingType" class="select-input input">
                                <option value="led">LED</option>
                                <option value="fluorescent">Fluorescent</option>
                                <option value="halogen">Halogen</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                upsSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Total Load (kW)</label>
                            <input type="number" name="totalLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Runtime Required (hours)</label>
                            <input type="number" name="runtime" class="input" required value="1" step="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Battery Voltage (V)</label>
                            <input type="number" name="batteryVoltage" class="input" required value="48" step="12" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Efficiency</label>
                            <input type="number" name="efficiency" class="input" required value="0.9" min="0" max="1" step="0.01" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                solarPVSystem: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Daily Energy Load (kWh)</label>
                            <input type="number" name="dailyLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Peak Sun Hours</label>
                            <input type="number" name="sunHours" class="input" required value="5" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Voltage (V)</label>
                            <input type="number" name="systemVoltage" class="input" required value="48" step="12" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Efficiency</label>
                            <input type="number" name="efficiency" class="input" required value="0.8" min="0" max="1" step="0.01" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                earthingConductor: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Fault Current (A)</label>
                            <input type="number" name="faultCurrent" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Fault Clearing Time (seconds)</label>
                            <input type="number" name="faultTime" class="input" required value="1" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                busbarSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Current (A)</label>
                            <input type="number" name="current" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Busbars Per Phase</label>
                            <input type="number" name="busbarsPerPhase" class="input" required value="1" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Material</label>
                            <select name="material" class="select-input input">
                                <option value="copper">Copper</option>
                                <option value="aluminum">Aluminum</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                motorStarting: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Motor Power (kW)</label>
                            <input type="number" name="motorKW" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="400" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Starting Method</label>
                            <select name="startMethod" class="select-input input">
                                <option value="dol">Direct On Line (DOL)</option>
                                <option value="starDelta">Star-Delta</option>
                                <option value="softStarter">Soft Starter</option>
                                <option value="vfd">VFD</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                harmonicAnalysis: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Fundamental Current (A)</label>
                            <input type="number" name="fundamental" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">3rd Harmonic (A)</label>
                            <input type="number" name="h3" class="input" required value="0" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">5th Harmonic (A)</label>
                            <input type="number" name="h5" class="input" required value="0" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">7th Harmonic (A)</label>
                            <input type="number" name="h7" class="input" required value="0" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">9th Harmonic (A)</label>
                            <input type="number" name="h9" class="input" required value="0" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                emergencyLighting: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Area (m²)</label>
                            <input type="number" name="area" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Exit Distance (m)</label>
                            <input type="number" name="exitDistance" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ceiling Height (m)</label>
                            <input type="number" name="ceilingHeight" class="input" required value="3" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                fireAlarmCable: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Loop Length (m)</label>
                            <input type="number" name="loopLength" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Devices</label>
                            <input type="number" name="numDevices" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="24" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                cableTray: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Cables</label>
                            <input type="number" name="numCables" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Cable Diameter (mm)</label>
                            <input type="number" name="cableDiameter" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Cable Type</label>
                            <select name="cableType" class="select-input input">
                                <option value="power">Power</option>
                                <option value="control">Control</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                switchgearSelection: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Rated Current (A)</label>
                            <input type="number" name="ratedCurrent" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Fault Level (kA)</label>
                            <input type="number" name="faultLevel" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="400" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                voltageDrop: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Current (A)</label>
                            <input type="number" name="current" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Cable Length (m)</label>
                            <input type="number" name="length" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Cable Size (mm²)</label>
                            <input type="number" name="cableSize" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Voltage (V)</label>
                            <input type="number" name="voltage" class="input" required value="400" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Material</label>
                            <select name="material" class="select-input input">
                                <option value="copper">Copper</option>
                                <option value="aluminum">Aluminum</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                diversityFactor: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Enter loads separated by commas (kW)</label>
                            <input type="text" name="loads" class="input" required placeholder="10,20,15,30,25" />
                            <small>Example: 10,20,15,30,25</small>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                groundingGrid: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Soil Resistivity (Ω·m)</label>
                            <input type="number" name="soilResistivity" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Fault Current (A)</label>
                            <input type="number" name="faultCurrent" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Grid Area (m²)</label>
                            <input type="number" name="gridArea" class="input" required step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            mechanical: {
                hvacLoad: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Area (m²)</label>
                            <input type="number" name="area" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ceiling Height (m)</label>
                            <input type="number" name="height" class="input" required value="3" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Occupants</label>
                            <input type="number" name="occupants" class="input" required value="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Climate</label>
                            <select name="climate" class="select-input input">
                                <option value="hot">Hot</option>
                                <option value="moderate" selected>Moderate</option>
                                <option value="cold">Cold</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                pumpSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Flow Rate (m³/h)</label>
                            <input type="number" name="flowRate" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Head (m)</label>
                            <input type="number" name="head" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Efficiency (%)</label>
                            <input type="number" name="efficiency" class="input" value="70" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                pipeSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Flow Rate (m³/h)</label>
                            <input type="number" name="flowRate" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Velocity (m/s)</label>
                            <input type="number" name="velocity" class="input" value="2" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                ductSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Airflow (m³/h)</label>
                            <input type="number" name="airflow" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Velocity (m/s)</label>
                            <input type="number" name="velocity" class="input" value="10" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                heatTransfer: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Area (m²)</label>
                            <input type="number" name="area" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Temperature Difference (°C)</label>
                            <input type="number" name="deltaT" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">U-Value (W/m²·K)</label>
                            <input type="number" name="uValue" class="input" value="1.5" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                chillerSelection: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Cooling Load (kW)</label>
                            <input type="number" name="coolingLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Inlet Temp (°C)</label>
                            <input type="number" name="inletTemp" class="input" value="12" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Outlet Temp (°C)</label>
                            <input type="number" name="outletTemp" class="input" value="7" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Chiller Type</label>
                            <select name="chillerType" class="select-input input">
                                <option value="waterCooled">Water Cooled</option>
                                <option value="airCooled">Air Cooled</option>
                                <option value="absorption">Absorption</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                coolingTowerSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Heat Rejection (kW)</label>
                            <input type="number" name="heatRejection" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Wet Bulb Temp (°C)</label>
                            <input type="number" name="wetBulb" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Approach (°C)</label>
                            <input type="number" name="approach" class="input" value="5" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Range (°C)</label>
                            <input type="number" name="range" class="input" value="5" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                ahuSelection: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Airflow (m³/h)</label>
                            <input type="number" name="airflow" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Supply Temp (°C)</label>
                            <input type="number" name="supplyTemp" class="input" required value="14" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Return Temp (°C)</label>
                            <input type="number" name="returnTemp" class="input" required value="24" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Outside Temp (°C)</label>
                            <input type="number" name="outsideTemp" class="input" value="35" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Outside Air Ratio</label>
                            <input type="number" name="outsideAirRatio" class="input" value="0.2" min="0" max="1" step="0.05" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                boilerSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Heating Load (kW)</label>
                            <input type="number" name="heatingLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Efficiency (%)</label>
                            <input type="number" name="efficiency" class="input" value="85" min="0" max="100" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Fuel Type</label>
                            <select name="fuelType" class="select-input input">
                                <option value="gas">Natural Gas</option>
                                <option value="diesel">Diesel</option>
                                <option value="lpg">LPG</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                refrigerationSystem: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Refrigerated Volume (m³)</label>
                            <input type="number" name="refrigeratedVolume" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Inside Temp (°C)</label>
                            <input type="number" name="tempInside" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Outside Temp (°C)</label>
                            <input type="number" name="tempOutside" class="input" required value="30" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Insulation Type</label>
                            <select name="insulationType" class="select-input input">
                                <option value="polyurethane">Polyurethane</option>
                                <option value="polystyrene">Polystyrene</option>
                                <option value="mineral">Mineral Wool</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                psychrometric: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Dry Bulb Temperature (°C)</label>
                            <input type="number" name="dryBulb" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Relative Humidity (%)</label>
                            <input type="number" name="relativeHumidity" class="input" required min="0" max="100" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                fanSelection: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Airflow (m³/h)</label>
                            <input type="number" name="airflow" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Static Pressure (Pa)</label>
                            <input type="number" name="staticPressure" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Altitude (m)</label>
                            <input type="number" name="altitude" class="input" value="0" step="100" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                compressorSizing: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Required Flow (CFM)</label>
                            <input type="number" name="requiredCFM" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Inlet Pressure (bar)</label>
                            <input type="number" name="inletPressure" class="input" value="0" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Discharge Pressure (bar)</label>
                            <input type="number" name="dischargePressure" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Compressor Type</label>
                            <select name="compressorType" class="select-input input">
                                <option value="screw">Screw</option>
                                <option value="centrifugal">Centrifugal</option>
                                <option value="reciprocating">Reciprocating</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                steamSystem: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Steam Load (kg/h)</label>
                            <input type="number" name="steamLoad" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pressure (bar)</label>
                            <input type="number" name="pressure" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Condensate Return (%)</label>
                            <input type="number" name="condensateReturn" class="input" value="80" min="0" max="100" step="5" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                bmsPointCount: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Floors</label>
                            <input type="number" name="floors" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of AHUs</label>
                            <input type="number" name="ahuCount" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Chillers</label>
                            <input type="number" name="chillerCount" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Boilers</label>
                            <input type="number" name="boilerCount" class="input" value="0" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            civil: {
                concreteVolume: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Length (m)</label>
                            <input type="number" name="length" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Width (m)</label>
                            <input type="number" name="width" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Depth (m)</label>
                            <input type="number" name="depth" class="input" required step="0.01" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                steelWeight: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Bar Diameter (mm)</label>
                            <input type="number" name="diameter" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Length per Bar (m)</label>
                            <input type="number" name="length" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" name="quantity" class="input" required step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                beamLoad: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Uniform Load (kN/m)</label>
                            <input type="number" name="uniformLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Beam Length (m)</label>
                            <input type="number" name="length" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Beam Depth (mm)</label>
                            <input type="number" name="beamDepth" class="input" value="600" step="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Beam Width (mm)</label>
                            <input type="number" name="beamWidth" class="input" value="300" step="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Concrete Grade (M-)</label>
                            <input type="number" name="concreteGrade" class="input" value="25" step="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Steel Grade (Fe-)</label>
                            <input type="number" name="steelGrade" class="input" value="415" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                foundationArea: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Load (kN)</label>
                            <input type="number" name="load" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bearing Capacity (kN/m²)</label>
                            <input type="number" name="bearingCapacity" class="input" required step="1" value="200" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                earthworkVolume: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Length (m)</label>
                            <input type="number" name="length" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Width (m)</label>
                            <input type="number" name="width" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Depth 1 (m)</label>
                            <input type="number" name="depth1" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Depth 2 (m)</label>
                            <input type="number" name="depth2" class="input" required step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                retainingWallPressure: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Wall Height (m)</label>
                            <input type="number" name="height" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Soil Density (kN/m³)</label>
                            <input type="number" name="soilDensity" class="input" value="18" step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Friction Angle (degrees)</label>
                            <input type="number" name="frictionAngle" class="input" value="30" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                columnDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Axial Load (kN)</label>
                            <input type="number" name="axialLoad" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Unsupported Length (mm)</label>
                            <input type="number" name="unsupportedLength" class="input" value="3000" step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Concrete Grade (M-)</label>
                            <input type="number" name="concreteGrade" class="input" value="25" step="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Steel Grade (Fe-)</label>
                            <input type="number" name="steelGrade" class="input" value="415" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">End Condition</label>
                            <select name="endCondition" class="select-input input">
                                <option value="bothFixed">Both Ends Fixed</option>
                                <option value="oneFixed">One End Fixed</option>
                                <option value="bothPinned">Both Ends Pinned</option>
                                <option value="cantilever">Cantilever</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                slabDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Span (m)</label>
                            <input type="number" name="span" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Live Load (kN/m²)</label>
                            <input type="number" name="liveLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Dead Load (excl. self-weight) (kN/m²)</label>
                            <input type="number" name="deadLoad" class="input" required step="0.1" value="1.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Support Condition</label>
                            <select name="supportCondition" class="select-input input">
                                <option value="continuous">Continuous</option>
                                <option value="simplySupported">Simply Supported</option>
                                <option value="cantilever">Cantilever</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Concrete Grade (M-)</label>
                            <input type="number" name="concreteGrade" class="input" value="25" step="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Steel Grade (Fe-)</label>
                            <input type="number" name="steelGrade" class="input" value="415" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                seismicLoad: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Building Weight (kN)</label>
                            <input type="number" name="buildingWeight" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Seismic Zone (1-5)</label>
                            <input type="number" name="zone" class="input" required min="1" max="5" step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Soil Type</label>
                            <select name="soilType" class="select-input input">
                                <option value="soft">Soft</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Importance Factor</label>
                            <input type="number" name="importance" class="input" value="1.0" min="1" max="1.5" step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                windLoad: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Building Height (m)</label>
                            <input type="number" name="buildingHeight" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Building Width (m)</label>
                            <input type="number" name="buildingWidth" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Wind Speed (m/s)</label>
                            <input type="number" name="windSpeed" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Terrain Category (1-4)</label>
                            <input type="number" name="terrainCategory" class="input" value="2" min="1" max="4" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                pileFoundation: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Load (kN)</label>
                            <input type="number" name="load" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Soil Capacity (kN/m²)</label>
                            <input type="number" name="soilCapacity" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pile Diameter (m)</label>
                            <input type="number" name="pileDiameter" class="input" value="0.5" step="0.05" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pile Length (m)</label>
                            <input type="number" name="pileLength" class="input" value="10" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                waterTankDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Capacity (liters)</label>
                            <input type="number" name="capacity" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tank Shape</label>
                            <select name="tankShape" class="select-input input">
                                <option value="rectangular">Rectangular</option>
                                <option value="circular">Circular</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                barBendingSchedule: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Member Type</label>
                            <select name="memberType" class="select-input input">
                                <option value="stirrup">Stirrup</option>
                                <option value="column">Column Bar</option>
                                <option value="beam">Beam Bar</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" name="quantity" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bar Diameter (mm)</label>
                            <input type="number" name="barDiameter" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Length (mm)</label>
                            <input type="number" name="length" class="input" required step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                cantileverBeam: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Point Load (kN)</label>
                            <input type="number" name="pointLoad" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Load Distance from Support (m)</label>
                            <input type="number" name="loadDistance" class="input" required step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                deflectionCheck: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Span (m)</label>
                            <input type="number" name="span" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Actual Deflection (mm)</label>
                            <input type="number" name="actualDeflection" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Member Type</label>
                            <select name="memberType" class="select-input input">
                                <option value="beam">Beam</option>
                                <option value="cantilever">Cantilever</option>
                                <option value="slab">Slab</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            infrastructure: {
                stormDrainage: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Catchment Area (hectares)</label>
                            <input type="number" name="area" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Runoff Coefficient</label>
                            <input type="number" name="runoffCoeff" class="input" required step="0.01" value="0.5" min="0.1" max="0.95" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Rainfall Intensity (mm/hr)</label>
                            <input type="number" name="intensity" class="input" required step="1" value="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pipe Length (m)</label>
                            <input type="number" name="length" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Slope (%)</label>
                            <input type="number" name="slope" class="input" required step="0.1" value="0.5" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                roadCurve: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Design Speed (km/h)</label>
                            <input type="number" name="speed" class="input" required step="5" value="60" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Curve Radius (m)</label>
                            <input type="number" name="radius" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Superelevation (%)</label>
                            <input type="number" name="superelevation" class="input" required step="0.1" value="6.0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Deflection Angle (degrees)</label>
                            <input type="number" name="deflection" class="input" required step="1" value="30" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                waterSupply: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Population</label>
                            <input type="number" name="population" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Per Capita Demand (L/day)</label>
                            <input type="number" name="demand" class="input" required step="10" value="150" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Peak Factor</label>
                            <input type="number" name="peakFactor" class="input" required step="0.1" value="2.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pipe Length (m)</label>
                            <input type="number" name="length" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Head Loss (m)</label>
                            <input type="number" name="headLoss" class="input" required step="1" value="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                sewerDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Population Served</label>
                            <input type="number" name="population" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Sewage Per Capita (L/day)</label>
                            <input type="number" name="sewageRate" class="input" required step="10" value="120" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Peak Factor</label>
                            <input type="number" name="peakFactor" class="input" required step="0.1" value="3.0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Pipe Slope (%)</label>
                            <input type="number" name="slope" class="input" required step="0.1" value="0.5" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                pavementDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">18-kip ESAL (x 10^6)</label>
                            <input type="number" name="esal" class="input" required step="0.1" value="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Reliability (%)</label>
                            <input type="number" name="reliability" class="input" required step="5" value="95" min="85" max="99.9" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Soil Resilient Modulus (MPa)</label>
                            <input type="number" name="soilModulus" class="input" required step="5" value="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Drainage Coefficient</label>
                            <input type="number" name="drainage" class="input" required step="0.05" value="1.0" min="0.5" max="1.2" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                trafficSignal: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Total Lost Time (sec)</label>
                            <input type="number" name="lostTime" class="input" required step="1" value="12" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">North-South Flow (veh/hr)</label>
                            <input type="number" name="flowNS" class="input" required step="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">North-South Saturation Flow (veh/hr)</label>
                            <input type="number" name="satFlowNS" class="input" required step="100" value="1800" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">East-West Flow (veh/hr)</label>
                            <input type="number" name="flowEW" class="input" required step="50" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">East-West Saturation Flow (veh/hr)</label>
                            <input type="number" name="satFlowEW" class="input" required step="100" value="1800" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                culvertDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Catchment Area (hectares)</label>
                            <input type="number" name="area" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Runoff Coefficient</label>
                            <input type="number" name="runoffCoeff" class="input" required step="0.01" value="0.6" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Rainfall Intensity (mm/hr)</label>
                            <input type="number" name="intensity" class="input" required step="10" value="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Culvert Length (m)</label>
                            <input type="number" name="length" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Slope (%)</label>
                            <input type="number" name="slope" class="input" required step="0.1" value="1.0" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                bridgeLoad: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Bridge Span (m)</label>
                            <input type="number" name="span" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bridge Width (m)</label>
                            <input type="number" name="width" class="input" required step="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Dead Load (kN/m²)</label>
                            <input type="number" name="deadLoad" class="input" required step="0.5" value="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Live Load (kN/m²)</label>
                            <input type="number" name="liveLoad" class="input" required step="0.5" value="5" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            it: {
                dataCenterPower: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Racks</label>
                            <input type="number" name="racks" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Power Per Rack (kW)</label>
                            <input type="number" name="powerPerRack" class="input" required step="0.5" value="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">PUE (Power Usage Effectiveness)</label>
                            <input type="number" name="pue" class="input" required step="0.1" value="1.6" min="1.1" max="3.0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Redundancy</label>
                            <select name="redundancy" class="select-input input">
                                <option value="N">N (No Redundancy)</option>
                                <option value="N+1" selected>N+1 (Single Redundancy)</option>
                                <option value="2N">2N (Full Redundancy)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                upsRedundancy: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Critical Load (kW)</label>
                            <input type="number" name="load" class="input" required step="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Configuration</label>
                            <select name="config" class="select-input input">
                                <option value="N">N (No Redundancy)</option>
                                <option value="N+1" selected>N+1 (Single Redundancy)</option>
                                <option value="2N">2N (Full Redundancy)</option>
                                <option value="2N+1">2N+1 (Ultimate Redundancy)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">UPS Efficiency (%)</label>
                            <input type="number" name="efficiency" class="input" required step="1" value="95" min="85" max="98" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Battery Runtime (minutes)</label>
                            <input type="number" name="runtime" class="input" required step="5" value="15" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                networkBandwidth: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Users</label>
                            <input type="number" name="users" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Bandwidth Per User (Mbps)</label>
                            <input type="number" name="bandwidthPerUser" class="input" required step="0.5" value="2" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Peak Factor</label>
                            <input type="number" name="peakFactor" class="input" required step="0.1" value="0.4" min="0.2" max="1.0" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                fiberOptic: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Fiber Type</label>
                            <select name="fiberType" class="select-input input">
                                <option value="SMF" selected>Single Mode (SMF)</option>
                                <option value="MMF">Multi Mode (MMF)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Distance (km)</label>
                            <input type="number" name="distance" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Connectors</label>
                            <input type="number" name="connectors" class="input" required step="1" value="2" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Splices</label>
                            <input type="number" name="splices" class="input" required step="1" value="0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Transmitter Power (dBm)</label>
                            <input type="number" name="txPower" class="input" required step="0.1" value="-3" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Receiver Sensitivity (dBm)</label>
                            <input type="number" name="rxSensitivity" class="input" required step="0.1" value="-25" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                coolingCFM: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Heat Load (kW)</label>
                            <input type="number" name="heatLoad" class="input" required step="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Supply Air Temperature (°F)</label>
                            <input type="number" name="supplyTemp" class="input" required step="1" value="55" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Return Air Temperature (°F)</label>
                            <input type="number" name="returnTemp" class="input" required step="1" value="80" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                serverRoomSize: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Racks</label>
                            <input type="number" name="racks" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Rack Height (U)</label>
                            <input type="number" name="rackHeight" class="input" required step="2" value="42" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Layout Type</label>
                            <select name="layout" class="select-input input">
                                <option value="hotAisle" selected>Hot Aisle / Cold Aisle</option>
                                <option value="perimeter">Perimeter Cooling</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                cableManagement: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Cable Type</label>
                            <select name="cableType" class="select-input input">
                                <option value="Cat5e">Cat5e</option>
                                <option value="Cat6" selected>Cat6</option>
                                <option value="Cat6a">Cat6a</option>
                                <option value="Fiber">Fiber</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Cables</label>
                            <input type="number" name="cables" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tray Width (mm)</label>
                            <input type="number" name="trayWidth" class="input" required step="50" value="300" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tray Height (mm)</label>
                            <input type="number" name="trayHeight" class="input" required step="10" value="50" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                networkSwitch: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Number of Devices</label>
                            <input type="number" name="devices" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Growth Factor (%)</label>
                            <input type="number" name="growth" class="input" required step="5" value="20" min="0" max="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Oversubscription Ratio</label>
                            <select name="oversubscription" class="select-input input">
                                <option value="1:1">1:1 (No Oversubscription)</option>
                                <option value="3:1" selected>3:1 (Standard)</option>
                                <option value="20:1">20:1 (High Density)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">PoE Required?</label>
                            <select name="poe" class="select-input input">
                                <option value="no" selected>No</option>
                                <option value="yes">Yes</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            crossDiscipline: {
                carbonFootprint: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Electricity (kWh/year)</label>
                            <input type="number" name="electricity" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Natural Gas (m³/year)</label>
                            <input type="number" name="gas" class="input" required step="10" value="0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Diesel (liters/year)</label>
                            <input type="number" name="diesel" class="input" required step="10" value="0" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Water (m³/year)</label>
                            <input type="number" name="water" class="input" required step="10" value="0" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                leedPoints: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Energy Performance Points (0-30)</label>
                            <input type="number" name="energy" class="input" required step="1" min="0" max="30" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Water Efficiency Points (0-15)</label>
                            <input type="number" name="water" class="input" required step="1" min="0" max="15" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Materials Points (0-15)</label>
                            <input type="number" name="materials" class="input" required step="1" min="0" max="15" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Indoor Quality Points (0-20)</label>
                            <input type="number" name="indoor" class="input" required step="1" min="0" max="20" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Site Points (0-10)</label>
                            <input type="number" name="site" class="input" required step="1" min="0" max="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                fireSprinkler: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Hazard Classification</label>
                            <select name="hazard" class="select-input input">
                                <option value="light" selected>Light Hazard</option>
                                <option value="ordinary">Ordinary Hazard</option>
                                <option value="extra">Extra Hazard</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Protected Area (m²)</label>
                            <input type="number" name="area" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Floors</label>
                            <input type="number" name="floors" class="input" required step="1" value="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                acousticDesign: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Room Volume (m³)</label>
                            <input type="number" name="volume" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Target RT60 (seconds)</label>
                            <input type="number" name="targetRT" class="input" required step="0.1" value="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Room Type</label>
                            <select name="roomType" class="select-input input">
                                <option value="office" selected>Office</option>
                                <option value="classroom">Classroom</option>
                                <option value="auditorium">Auditorium</option>
                                <option value="studio">Recording Studio</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                lifeCycleCost: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Initial Cost ($)</label>
                            <input type="number" name="initial" class="input" required step="1000" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Annual Operating Cost ($/year)</label>
                            <input type="number" name="annual" class="input" required step="100" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Analysis Period (years)</label>
                            <input type="number" name="years" class="input" required step="1" value="20" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Discount Rate (%)</label>
                            <input type="number" name="discount" class="input" required step="0.1" value="5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Salvage Value ($)</label>
                            <input type="number" name="salvage" class="input" required step="100" value="0" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                rainwaterHarvesting: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Catchment Area (m²)</label>
                            <input type="number" name="area" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Annual Rainfall (mm)</label>
                            <input type="number" name="rainfall" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Runoff Coefficient</label>
                            <input type="number" name="runoff" class="input" required step="0.01" value="0.85" min="0.5" max="0.95" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Daily Demand (L/day)</label>
                            <input type="number" name="demand" class="input" required step="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                solarGain: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Window Area (m²)</label>
                            <input type="number" name="area" class="input" required step="0.5" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Solar Radiation (W/m²)</label>
                            <input type="number" name="radiation" class="input" required step="10" value="800" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Glazing Type</label>
                            <select name="glazing" class="select-input input">
                                <option value="clear">Clear Glass (SHGC 0.86)</option>
                                <option value="tinted" selected>Tinted (SHGC 0.55)</option>
                                <option value="lowe">Low-E (SHGC 0.40)</option>
                                <option value="reflective">Reflective (SHGC 0.25)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Orientation</label>
                            <select name="orientation" class="select-input input">
                                <option value="north">North</option>
                                <option value="south" selected>South</option>
                                <option value="east">East</option>
                                <option value="west">West</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                greenRoof: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Roof Area (m²)</label>
                            <input type="number" name="area" class="input" required step="10" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">System Type</label>
                            <select name="system" class="select-input input">
                                <option value="extensive" selected>Extensive (150 kg/m²)</option>
                                <option value="intensive">Intensive (350 kg/m²)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Annual Rainfall (mm)</label>
                            <input type="number" name="rainfall" class="input" required step="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `
            },
            tools: {
                lengthConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="mm">Millimeters (mm)</option>
                                <option value="cm">Centimeters (cm)</option>
                                <option value="m" selected>Meters (m)</option>
                                <option value="km">Kilometers (km)</option>
                                <option value="inch">Inches (in)</option>
                                <option value="foot">Feet (ft)</option>
                                <option value="yard">Yards (yd)</option>
                                <option value="mile">Miles (mi)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="mm">Millimeters (mm)</option>
                                <option value="cm">Centimeters (cm)</option>
                                <option value="m">Meters (m)</option>
                                <option value="km">Kilometers (km)</option>
                                <option value="inch">Inches (in)</option>
                                <option value="foot" selected>Feet (ft)</option>
                                <option value="yard">Yards (yd)</option>
                                <option value="mile">Miles (mi)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                areaConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="sqmm">mm²</option>
                                <option value="sqcm">cm²</option>
                                <option value="sqm" selected>m²</option>
                                <option value="sqkm">km²</option>
                                <option value="sqinch">sq inch</option>
                                <option value="sqfoot">sq foot</option>
                                <option value="sqyard">sq yard</option>
                                <option value="acre">Acre</option>
                                <option value="hectare">Hectare</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="sqmm">mm²</option>
                                <option value="sqcm">cm²</option>
                                <option value="sqm">m²</option>
                                <option value="sqkm">km²</option>
                                <option value="sqinch">sq inch</option>
                                <option value="sqfoot" selected>sq foot</option>
                                <option value="sqyard">sq yard</option>
                                <option value="acre">Acre</option>
                                <option value="hectare">Hectare</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                volumeConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="ml">Milliliters (ml)</option>
                                <option value="liter" selected>Liters (L)</option>
                                <option value="cum">Cubic meters (m³)</option>
                                <option value="cuft">Cubic feet (ft³)</option>
                                <option value="gallon">Gallons (gal)</option>
                                <option value="barrel">Barrels (bbl)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="ml">Milliliters (ml)</option>
                                <option value="liter">Liters (L)</option>
                                <option value="cum" selected>Cubic meters (m³)</option>
                                <option value="cuft">Cubic feet (ft³)</option>
                                <option value="gallon">Gallons (gal)</option>
                                <option value="barrel">Barrels (bbl)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                pressureConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="pa">Pascal (Pa)</option>
                                <option value="kpa" selected>Kilopascal (kPa)</option>
                                <option value="mpa">Megapascal (MPa)</option>
                                <option value="bar">Bar</option>
                                <option value="psi">PSI</option>
                                <option value="atm">Atmosphere (atm)</option>
                                <option value="mmhg">mmHg</option>
                                <option value="kgfcm2">kgf/cm²</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="pa">Pascal (Pa)</option>
                                <option value="kpa">Kilopascal (kPa)</option>
                                <option value="mpa">Megapascal (MPa)</option>
                                <option value="bar" selected>Bar</option>
                                <option value="psi">PSI</option>
                                <option value="atm">Atmosphere (atm)</option>
                                <option value="mmhg">mmHg</option>
                                <option value="kgfcm2">kgf/cm²</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                temperatureConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="celsius" selected>Celsius (°C)</option>
                                <option value="fahrenheit">Fahrenheit (°F)</option>
                                <option value="kelvin">Kelvin (K)</option>
                                <option value="rankine">Rankine (°R)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="celsius">Celsius (°C)</option>
                                <option value="fahrenheit" selected>Fahrenheit (°F)</option>
                                <option value="kelvin">Kelvin (K)</option>
                                <option value="rankine">Rankine (°R)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                powerConversion: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Value</label>
                            <input type="number" name="value" class="input" required step="any" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Unit</label>
                            <select name="fromUnit" class="select-input input">
                                <option value="w">Watts (W)</option>
                                <option value="kw" selected>Kilowatts (kW)</option>
                                <option value="mw">Megawatts (MW)</option>
                                <option value="hp">Horsepower (HP)</option>
                                <option value="btu">BTU/hr</option>
                                <option value="ton">Tons (refrigeration)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Unit</label>
                            <select name="toUnit" class="select-input input">
                                <option value="w">Watts (W)</option>
                                <option value="kw">Kilowatts (kW)</option>
                                <option value="mw">Megawatts (MW)</option>
                                <option value="hp" selected>Horsepower (HP)</option>
                                <option value="btu">BTU/hr</option>
                                <option value="ton">Tons (refrigeration)</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `,
                materialProperties: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Material Type</label>
                            <select name="materialType" class="select-input input">
                                <option value="concrete" selected>Concrete</option>
                                <option value="steel">Steel</option>
                                <option value="aluminum">Aluminum</option>
                                <option value="copper">Copper</option>
                                <option value="timber">Timber</option>
                                <option value="glass">Glass</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Get Properties</button>
                    </form>
                `,
                standardReferences: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Reference Category</label>
                            <select name="category" class="select-input input">
                                <option value="cableSizes" selected>Cable Sizes (IEC)</option>
                                <option value="pipeSizes">Pipe Sizes (ISO)</option>
                                <option value="transformerSizes">Transformer Ratings</option>
                                <option value="motorSizes">Motor Powers</option>
                                <option value="rebarSizes">Rebar Diameters</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Show Standards</button>
                    </form>
                `
            },
            boq: {
                materialTakeoff: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Item Type</label>
                            <select name="itemType" class="select-input input">
                                <option value="concrete" selected>Concrete</option>
                                <option value="brick">Brickwork</option>
                                <option value="steel">Steel</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Length (m)</label>
                            <input type="number" name="length" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Width (m)</label>
                            <input type="number" name="width" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Height/Depth (m)</label>
                            <input type="number" name="height" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Wastage (%)</label>
                            <input type="number" name="wastage" class="input" value="10" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                laborCost: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Item Type</label>
                            <select name="itemType" class="select-input input">
                                <option value="concrete" selected>Concrete</option>
                                <option value="brick">Brickwork</option>
                                <option value="steel">Steel Fixing</option>
                                <option value="painting">Painting</option>
                                <option value="plumbing">Plumbing</option>
                                <option value="electrical">Electrical</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" name="quantity" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Labor Rate (per day)</label>
                            <input type="number" name="laborRate" class="input" value="500" step="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                materialCost: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Material Name</label>
                            <input type="text" name="material" class="input" required placeholder="e.g., Cement" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" name="quantity" class="input" required step="0.1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Unit Rate</label>
                            <input type="number" name="unitRate" class="input" required step="0.01" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                equipmentCost: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Equipment Type</label>
                            <input type="text" name="equipmentType" class="input" required placeholder="e.g., Excavator" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Days</label>
                            <input type="number" name="days" class="input" required step="1" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Daily Rate</label>
                            <input type="number" name="dailyRate" class="input" required step="10" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                projectSummary: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Material Cost</label>
                            <input type="number" name="materialCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Labor Cost</label>
                            <input type="number" name="laborCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Equipment Cost</label>
                            <input type="number" name="equipmentCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Project Area (m²)</label>
                            <input type="number" name="area" class="input" required step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Calculate</button>
                    </form>
                `,
                paymentSchedule: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Total Project Cost</label>
                            <input type="number" name="totalCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Number of Milestones</label>
                            <input type="number" name="milestones" class="input" required min="2" value="5" step="1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Generate Schedule</button>
                    </form>
                `,
                rateAnalysis: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Item Description</label>
                            <input type="text" name="itemDescription" class="input" required placeholder="e.g., RCC Column" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Material Cost</label>
                            <input type="number" name="materialCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Labor Cost</label>
                            <input type="number" name="laborCost" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Equipment Cost</label>
                            <input type="number" name="equipmentCost" class="input" value="0" step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantity</label>
                            <input type="number" name="quantity" class="input" required step="0.1" />
                        </div>
                        <button type="submit" class="btn btn-primary">Analyze</button>
                    </form>
                `,
                currencyConverter: `
                    <form id="calc-form">
                        <div class="form-group">
                            <label class="form-label">Amount</label>
                            <input type="number" name="amount" class="input" required step="0.01" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">From Currency</label>
                            <input type="text" name="fromCurrency" class="input" required placeholder="e.g., USD" maxlength="3" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">To Currency</label>
                            <input type="text" name="toCurrency" class="input" required placeholder="e.g., EUR" maxlength="3" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Exchange Rate</label>
                            <input type="number" name="exchangeRate" class="input" required step="0.0001" placeholder="1 FROM = ? TO" />
                        </div>
                        <button type="submit" class="btn btn-primary">Convert</button>
                    </form>
                `
            }
        };

        return forms[moduleKey]?.[calcKey] || '<p>Calculator form not available</p>';
    },

    handleCalculation: (moduleKey, calcKey) => {
        const form = document.getElementById('calc-form');
        const formData = new FormData(form);
        const params = {};

        for (let [key, value] of formData.entries()) {
            // Special handling for comma-separated loads
            if (key === 'loads' && value.includes(',')) {
                params[key] = value.split(',').map(function (v) { return parseFloat(v.trim()); });
            } else {
                params[key] = isNaN(value) ? value : parseFloat(value);
            }
        }

        let result;
        let calcName = '';

        if (moduleKey === 'electrical') {
            // Special case for diversityFactor which takes an array
            if (calcKey === 'diversityFactor') {
                result = ElectricalCalculators[calcKey](params.loads);
            } else {
                result = ElectricalCalculators[calcKey](...Object.values(params));
            }
        } else if (moduleKey === 'mechanical') {
            result = MechanicalCalculators[calcKey](...Object.values(params));
        } else if (moduleKey === 'civil') {
            result = CivilCalculators[calcKey](...Object.values(params));
        } else if (moduleKey === 'infrastructure') {
            result = InfrastructureCalculators[calcKey](...Object.values(params));
        } else if (moduleKey === 'it') {
            result = ITCalculators[calcKey](...Object.values(params));
        } else if (moduleKey === 'crossDiscipline') {
            result = CrossDisciplineCalculators[calcKey](...Object.values(params));
        } else if (moduleKey === 'tools') {
            result = EngineeringTools[calcKey](...Object.values(params));
        } else if (moduleKey === 'boq') {
            result = BOQSystem[calcKey](...Object.values(params));
        }

        // Find calculator name from modules
        const module = App.modules[moduleKey];
        if (module) {
            Object.entries(module.calculators).forEach(([name, data]) => {
                if (typeof data === 'object' && data.key === calcKey) {
                    calcName = name;
                }
            });
        }

        // Add to report session
        if (result && calcName) {
            ReportSystem.addCalculation(moduleKey, calcKey, calcName, params, result);
        }

        App.displayResults(result);
    },

    displayResults: (result) => {
        const resultsHeader = document.getElementById('calculator-results');
        resultsHeader.classList.remove('hidden');

        let html = `
            <div class="results-card card glass mt-4">
                <div class="results-header">
                    <h3>Calculation Results</h3>
                    <button class="btn btn-sm btn-secondary" onclick="window.print()">Print Results</button>
                </div>
                <div class="results-grid">
        `;

        Object.entries(result).forEach(([label, value]) => {
            if (label !== 'logic') {
                const formattedLabel = label.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                html += `
                    <div class="result-item">
                        <span class="result-label">${formattedLabel}</span>
                        <span class="result-value">${value}</span>
                    </div>
                `;
            }
        });

        html += `</div>`;

        // Detailed Calculation Logic
        if (result.logic && Array.isArray(result.logic)) {
            html += `
                <div class="calculation-details mt-4">
                    <h4>📐 Calculation Logic & Formulas</h4>
                    <div class="logic-steps">
                        ${result.logic.map(step => `<div class="logic-step">${step}</div>`).join('')}
                    </div>
                </div>
            `;
        }

        html += `</div>`;
        resultsHeader.innerHTML = html;
        resultsHeader.scrollIntoView({ behavior: 'smooth' });
    },

    exportToPDF: () => {
        alert('PDF export feature coming soon! For now, you can print this page (Ctrl+P) and save as PDF.');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
