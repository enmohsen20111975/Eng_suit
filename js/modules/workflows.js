// Engineering Workflows System
// Chains multiple calculations together in professional sequences

const WorkflowEngine = {
    workflows: {
        // 1. Civil "Site Evolution" Workflow
        civilSiteEvolution: {
            id: 'civilSiteEvolution',
            name: 'Site Evolution - Ground to Structure',
            icon: '🏗️',
            discipline: 'civil',
            description: 'Complete workflow from soil analysis to structural design',
            stages: [
                {
                    id: 'stage1',
                    name: 'Geotechnical Analysis',
                    calculator: 'soilBearing',
                    inputs: ['soilType', 'depth', 'waterTable'],
                    outputs: ['bearingCapacity', 'settlementFactor'],
                    nextStage: 'stage2'
                },
                {
                    id: 'stage2',
                    name: 'Foundation Sizing',
                    calculator: 'foundationArea',
                    inputs: ['load', 'bearingCapacity'], // bearingCapacity from stage1
                    outputs: ['foundationArea', 'foundationType'],
                    nextStage: 'stage3'
                },
                {
                    id: 'stage3',
                    name: 'Beam Design',
                    calculator: 'beamLoad',
                    inputs: ['uniformLoad', 'length', 'concreteGrade'],
                    outputs: ['maxMoment', 'requiredSteel', 'deflectionStatus'],
                    nextStage: 'stage4'
                },
                {
                    id: 'stage4',
                    name: 'Column Design',
                    calculator: 'columnDesign',
                    inputs: ['axialLoad', 'unsupportedLength'],
                    outputs: ['columnSize', 'reinforcement'],
                    nextStage: null
                }
            ]
        },

        // 2. Electrical "Industrial Plant" Workflow
        electricalPlant: {
            id: 'electricalPlant',
            name: 'Industrial Plant - Power Path',
            icon: '⚡',
            discipline: 'electrical',
            description: 'From load schedule to cable installation',
            stages: [
                {
                    id: 'stage1',
                    name: 'Load Schedule',
                    calculator: 'loadCalculation',
                    inputs: ['power', 'voltage', 'powerFactor'],
                    outputs: ['current', 'apparentPower'],
                    nextStage: 'stage2'
                },
                {
                    id: 'stage2',
                    name: 'Protection Coordination',
                    calculator: 'shortCircuit',
                    inputs: ['voltage', 'transformerKVA', 'impedance'],
                    outputs: ['faultCurrent', 'deviceType', 'icnRating'],
                    nextStage: 'stage3'
                },
                {
                    id: 'stage3',
                    name: 'Cable Sizing',
                    calculator: 'cableSizing',
                    inputs: ['current', 'length', 'voltageSystem', 'standard'],
                    outputs: ['cableSize', 'voltageDrop', 'compliance'],
                    nextStage: 'stage4'
                },
                {
                    id: 'stage4',
                    name: 'Motor Starting',
                    calculator: 'motorStarting',
                    inputs: ['motorKW', 'voltage', 'startMethod'],
                    outputs: ['startingCurrent', 'voltageDip', 'contactorRating'],
                    nextStage: null
                }
            ]
        },

        // 3. Mechanical "System Integrity" Workflow
        mechanicalSystem: {
            id: 'mechanicalSystem',
            name: 'Mechanical System - Fluid to Equipment',
            icon: '⚙️',
            discipline: 'mechanical',
            description: 'Piping design to equipment selection',
            stages: [
                {
                    id: 'stage1',
                    name: 'Pipe Sizing',
                    calculator: 'pipeSizing',
                    inputs: ['flowRate', 'velocity'],
                    outputs: ['diameter', 'standardSize'],
                    nextStage: 'stage2'
                },
                {
                    id: 'stage2',
                    name: 'Pressure Drop',
                    calculator: 'pressureDrop',
                    inputs: ['flowRate', 'pipeSize', 'length', 'roughness'],
                    outputs: ['pressureLoss', 'headLoss'],
                    nextStage: 'stage3'
                },
                {
                    id: 'stage3',
                    name: 'Pump Selection',
                    calculator: 'pumpSizing',
                    inputs: ['flowRate', 'head', 'efficiency'],
                    outputs: ['hydraulicPower', 'shaftPower', 'motorSize'],
                    nextStage: 'stage4'
                },
                {
                    id: 'stage4',
                    name: 'Shaft Design',
                    calculator: 'shaftDesign',
                    inputs: ['torque', 'bendingMoment', 'speed'],
                    outputs: ['shaftDiameter', 'safetyFactor', 'criticalSpeed'],
                    nextStage: null
                }
            ]
        }
    },

    // Active workflow state
    activeWorkflow: null,
    currentStage: 0,
    workflowData: {},

    // Initialize workflow
    startWorkflow: function(workflowId) {
        const workflow = this.workflows[workflowId];
        if (!workflow) {
            console.error('Workflow not found:', workflowId);
            Notifications.error('Workflow not found: ' + workflowId);
            return;
        }

        this.activeWorkflow = workflow;
        this.currentStage = 0;
        this.workflowData = {
            workflowId: workflowId,
            startTime: new Date().toISOString(),
            stages: []
        };

        console.log('🔄 Workflow started:', workflow.name);
        Notifications.info('🔄 Starting workflow: <strong>' + workflow.name + '</strong>', 3000);
        
        // Switch to console view to show workflow UI
        document.getElementById('dashboard-view').classList.add('hidden');
        document.getElementById('console-view').classList.remove('hidden');
        
        this.renderWorkflowUI();
    },

    // Execute stage and pass data to next
    executeStage: function(stageIndex, inputs) {
        const workflow = this.activeWorkflow;
        const stage = workflow.stages[stageIndex];

        // Store stage results
        this.workflowData.stages[stageIndex] = {
            stageName: stage.name,
            calculator: stage.calculator,
            inputs: inputs,
            outputs: {}, // Will be filled by calculator
            timestamp: new Date().toISOString()
        };

        // Move to next stage
        if (stage.nextStage) {
            this.currentStage = stageIndex + 1;
            this.renderWorkflowUI();
        } else {
            this.completeWorkflow();
        }
    },

    // Complete workflow and generate report
    completeWorkflow: function() {
        this.workflowData.endTime = new Date().toISOString();
        this.workflowData.duration = this.calculateDuration();

        console.log('✅ Workflow completed:', this.activeWorkflow.name);
        Notifications.success('🎉 Workflow completed successfully!<br><small>' + this.activeWorkflow.stages.length + ' stages in ' + this.workflowData.duration + '</small>', 5000);
        this.generateWorkflowReport();
    },

    // Calculate workflow duration
    calculateDuration: function() {
        const start = new Date(this.workflowData.startTime);
        const end = new Date(this.workflowData.endTime);
        const minutes = Math.floor((end - start) / 60000);
        return minutes + ' minutes';
    },

    // Pass output from one stage to next stage input
    linkStageData: function(fromStage, toStage) {
        const fromData = this.workflowData.stages[fromStage];
        const toStageConfig = this.activeWorkflow.stages[toStage];

        const linkedInputs = {};
        
        // Map outputs to inputs
        toStageConfig.inputs.forEach(inputName => {
            if (fromData.outputs[inputName]) {
                linkedInputs[inputName] = fromData.outputs[inputName];
            }
        });

        return linkedInputs;
    },

    // Render workflow UI
    renderWorkflowUI: function() {
        const workflow = this.activeWorkflow;
        const stage = workflow.stages[this.currentStage];

        const workspaceContent = document.getElementById('workspace-content');
        if (!workspaceContent) return;

        // Progress bar
        const progress = ((this.currentStage + 1) / workflow.stages.length) * 100;

        workspaceContent.innerHTML = `
            <div class="workflow-container" style="max-width: 900px; margin: 0 auto;">
                <div class="workflow-header" style="margin-bottom: 2rem;">
                    <h2>${workflow.icon} ${workflow.name}</h2>
                    <p style="color: #9ca3af;">${workflow.description}</p>
                    
                    <div class="workflow-progress" style="margin-top: 1.5rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-weight: 600;">Stage ${this.currentStage + 1} of ${workflow.stages.length}</span>
                            <span style="color: #3b82f6;">${progress.toFixed(0)}% Complete</span>
                        </div>
                        <div style="width: 100%; height: 8px; background: #2a2a2a; border-radius: 4px; overflow: hidden;">
                            <div style="width: ${progress}%; height: 100%; background: linear-gradient(90deg, #3b82f6, #8b5cf6); transition: width 0.3s;"></div>
                        </div>
                    </div>
                </div>

                <div class="workflow-stages" style="display: flex; gap: 1rem; margin-bottom: 2rem; overflow-x: auto;">
                    ${workflow.stages.map((s, i) => `
                        <div class="stage-indicator" style="
                            flex: 1;
                            min-width: 120px;
                            padding: 1rem;
                            background: ${i === this.currentStage ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : i < this.currentStage ? '#1f2937' : '#0f1419'};
                            border-radius: 8px;
                            text-align: center;
                            border: 2px solid ${i === this.currentStage ? '#3b82f6' : 'transparent'};
                        ">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">
                                ${i < this.currentStage ? '✓' : i === this.currentStage ? '▶' : (i + 1)}
                            </div>
                            <div style="font-size: 0.9rem; font-weight: 600;">${s.name}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="current-stage card glass" style="padding: 2rem;">
                    <h3 style="margin-bottom: 1rem;">${stage.name}</h3>
                    <p style="color: #9ca3af; margin-bottom: 1.5rem;">Calculator: ${stage.calculator}</p>
                    
                    <div id="stage-calculator-form">
                        <!-- Calculator form will be injected here -->
                    </div>
                </div>

                <div class="workflow-controls" style="margin-top: 2rem; display: flex; gap: 1rem;">
                    ${this.currentStage > 0 ? 
                        '<button onclick="WorkflowEngine.previousStage()" class="btn" style="background: #4b5563;">← Previous Stage</button>' : 
                        '<button onclick="WorkflowEngine.cancelWorkflow()" class="btn" style="background: #ef4444;">Cancel Workflow</button>'
                    }
                </div>
            </div>
        `;

        // Load calculator for current stage
        this.loadStageCalculator(stage);
    },

    // Load calculator into stage
    loadStageCalculator: function(stage) {
        const formContainer = document.getElementById('stage-calculator-form');
        if (!formContainer || typeof App === 'undefined') return;
        
        // Get module from workflow discipline
        const moduleKey = this.activeWorkflow.discipline;
        const calcKey = stage.calculator;
        
        // Get calculator form HTML
        const formHTML = App.getCalculatorForm(moduleKey, calcKey);
        formContainer.innerHTML = formHTML;
        
        // Get pre-filled data from previous stage
        const prefilledData = this.currentStage > 0 ? 
            this.linkStageData(this.currentStage - 1, this.currentStage) : {};
        
        // Pre-fill form with data from previous stage
        if (Object.keys(prefilledData).length > 0) {
            const form = document.getElementById('calc-form');
            if (form) {
                Object.entries(prefilledData).forEach(([key, value]) => {
                    const input = form.querySelector(`[name="${key}"]`);
                    if (input) {
                        input.value = value;
                        input.style.background = '#dcfce7';
                        input.style.borderColor = '#10b981';
                    }
                });
            }
        }
        
        // Attach form submit handler for workflow
        const form = document.getElementById('calc-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleStageCalculation(moduleKey, calcKey);
            });
        }
    },

    // Handle calculation for current stage
    handleStageCalculation: function(moduleKey, calcKey) {
        try {
            const form = document.getElementById('calc-form');
            const formData = new FormData(form);
            const params = {};
            const emptyFields = [];

            // Validate form inputs with detailed field tracking
            for (let [key, value] of formData.entries()) {
                const input = form.querySelector('[name="' + key + '"]');
                const label = input ? (input.previousElementSibling ? input.previousElementSibling.textContent : key) : key;
                
                if (!value || value.trim() === '') {
                    emptyFields.push(label);
                    // Highlight empty field
                    if (input) {
                        input.style.borderColor = '#ef4444';
                        input.style.background = 'rgba(239, 68, 68, 0.1)';
                    }
                } else {
                    // Reset field styling
                    if (input) {
                        input.style.borderColor = '';
                        input.style.background = '';
                    }
                    params[key] = isNaN(value) ? value : parseFloat(value);
                }
            }

            if (emptyFields.length > 0) {
                const fieldList = emptyFields.map(f => '<strong>' + f + '</strong>').join(', ');
                Notifications.warning('⚠️ Missing Required Fields:<br><small>' + fieldList + '</small>', 7000);
                return;
            }

            let result;
            
            // Execute calculator with proper error handling
            try {
                if (moduleKey === 'electrical') {
                    if (!ElectricalCalculators[calcKey]) {
                        throw new Error('Calculator "' + calcKey + '" not found in Electrical module');
                    }
                    result = ElectricalCalculators[calcKey](...Object.values(params));
                } else if (moduleKey === 'mechanical') {
                    if (!MechanicalCalculators[calcKey]) {
                        throw new Error('Calculator "' + calcKey + '" not found in Mechanical module');
                    }
                    result = MechanicalCalculators[calcKey](...Object.values(params));
                } else if (moduleKey === 'civil') {
                    if (!CivilCalculators[calcKey]) {
                        throw new Error('Calculator "' + calcKey + '" not found in Civil module');
                    }
                    result = CivilCalculators[calcKey](...Object.values(params));
                } else {
                    throw new Error('Module "' + moduleKey + '" not supported in workflows');
                }

                if (!result) {
                    throw new Error('Calculator returned no results. Please check your input values.');
                }

            } catch (calcError) {
                console.error('Calculator execution error:', calcError);
                
                // Parse error to identify problematic field
                let errorMessage = calcError.message;
                let helpText = 'Please check your input values';
                
                // Check for common error patterns
                if (errorMessage.includes('Cannot read properties of undefined')) {
                    // Extract property name from error
                    const match = errorMessage.match(/reading '(\w+)'/);
                    if (match) {
                        const propName = match[1];
                        helpText = 'A required parameter is missing or invalid. Check: <strong>' + propName + '</strong>';
                    } else {
                        helpText = 'One or more parameters are missing or invalid';
                    }
                } else if (errorMessage.includes('undefined is not')) {
                    helpText = 'One of the input fields contains an invalid value';
                } else if (errorMessage.includes('NaN')) {
                    helpText = 'Please enter valid numbers in all numeric fields';
                }
                
                // Show calculator name and stage
                const stageName = this.activeWorkflow.stages[this.currentStage].name;
                Notifications.error(
                    '❌ Error in <strong>' + stageName + '</strong><br>' +
                    '<small>' + helpText + '</small><br>' +
                    '<small style="opacity: 0.7; font-size: 11px;">Technical: ' + errorMessage + '</small>',
                    10000
                );
                return;
            }

            // Store results in workflow data
            const stage = this.activeWorkflow.stages[this.currentStage];
            this.workflowData.stages[this.currentStage] = {
                stageName: stage.name,
                calculator: stage.calculator,
                inputs: params,
                outputs: result,
                timestamp: new Date().toISOString()
            };

            // Display results
            this.displayStageResults(result);
            
            // Add "Next Stage" button
            this.addNextStageButton();
            
            // Show success notification
            Notifications.success('✅ Stage ' + (this.currentStage + 1) + ' completed successfully!', 3000);
            
        } catch (error) {
            console.error('Workflow calculation error:', error);
            Notifications.error('❌ Workflow Error: ' + error.message + '<br><small>Please check your inputs and try again</small>', 7000);
        }
    },

    // Display calculation results
    displayStageResults: function(result) {
        const formContainer = document.getElementById('stage-calculator-form');
        if (!formContainer) return;
        
        let html = '<div class="card glass mt-4" style="padding: 1.5rem; background: rgba(16, 185, 129, 0.1); border: 2px solid #10b981;">';
        html += '<h4 style="color: #10b981; margin-bottom: 1rem;">✅ Stage Results</h4>';
        html += '<div style="display: grid; gap: 0.5rem;">';
        
        Object.entries(result).forEach(([key, value]) => {
            if (key !== 'logic') {
                const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                html += `<div style="display: flex; justify-content: space-between; padding: 0.5rem; background: rgba(255,255,255,0.05); border-radius: 4px;">`;
                html += `<span style="color: #9ca3af;">${label}:</span>`;
                html += `<strong style="color: #10b981;">${value}</strong>`;
                html += `</div>`;
            }
        });
        
        html += '</div></div>';
        formContainer.insertAdjacentHTML('beforeend', html);
    },

    // Add next stage button
    addNextStageButton: function() {
        const workflow = this.activeWorkflow;
        const stage = workflow.stages[this.currentStage];
        
        if (stage.nextStage) {
            const controls = document.querySelector('.workflow-controls');
            if (controls) {
                controls.innerHTML = `
                    <button onclick="WorkflowEngine.previousStage()" class="btn" style="background: #4b5563;">← Previous Stage</button>
                    <button onclick="WorkflowEngine.nextStage()" class="btn btn-primary" style="background: linear-gradient(135deg, #10b981, #059669);">Next Stage →</button>
                `;
            }
        } else {
            // Last stage - show complete button
            const controls = document.querySelector('.workflow-controls');
            if (controls) {
                controls.innerHTML = `
                    <button onclick="WorkflowEngine.previousStage()" class="btn" style="background: #4b5563;">← Previous Stage</button>
                    <button onclick="WorkflowEngine.completeWorkflow()" class="btn" style="background: linear-gradient(135deg, #10b981, #059669); font-weight: 700;">✓ Complete Workflow</button>
                `;
            }
        }
    },

    // Move to next stage
    nextStage: function() {
        if (this.currentStage < this.activeWorkflow.stages.length - 1) {
            this.currentStage++;
            this.renderWorkflowUI();
        }
    },

    previousStage: function() {
        if (this.currentStage > 0) {
            this.currentStage--;
            this.renderWorkflowUI();
        }
    },

    cancelWorkflow: function() {
        if (confirm('Are you sure you want to cancel this workflow? All progress will be lost.')) {
            this.activeWorkflow = null;
            this.currentStage = 0;
            this.workflowData = {};
            if (typeof App !== 'undefined') {
                App.showDashboard();
            }
        }
    },

    // Generate comprehensive workflow report
    generateWorkflowReport: function() {
        const workflow = this.activeWorkflow;
        const workspaceContent = document.getElementById('workspace-content');
        if (!workspaceContent) return;
        
        let html = `
            <div class="workflow-report" style="max-width: 900px; margin: 0 auto;">
                <div class="card glass" style="padding: 2rem; margin-bottom: 2rem; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1)); border: 2px solid #10b981;">
                    <h2 style="color: #10b981; margin-bottom: 1rem;">✅ Workflow Complete!</h2>
                    <h3 style="margin-bottom: 0.5rem;">${workflow.icon} ${workflow.name}</h3>
                    <p style="color: #9ca3af; margin-bottom: 1rem;">${workflow.description}</p>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1.5rem;">
                        <div style="text-align: center;">
                            <div style="font-size: 2rem; color: #10b981;">${workflow.stages.length}</div>
                            <div style="color: #9ca3af; font-size: 0.9rem;">Stages Completed</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 2rem; color: #3b82f6;">${this.workflowData.duration || 'N/A'}</div>
                            <div style="color: #9ca3af; font-size: 0.9rem;">Duration</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 2rem; color: #8b5cf6;">${this.workflowData.stages.length}</div>
                            <div style="color: #9ca3af; font-size: 0.9rem;">Calculations</div>
                        </div>
                    </div>
                </div>
        `;
        
        // Stage summaries
        this.workflowData.stages.forEach((stageData, index) => {
            html += `
                <div class="card glass" style="padding: 1.5rem; margin-bottom: 1.5rem;">
                    <h4 style="color: #3b82f6; margin-bottom: 1rem;">Stage ${index + 1}: ${stageData.stageName}</h4>
                    <p style="color: #9ca3af; font-size: 0.9rem; margin-bottom: 1rem;">Calculator: ${stageData.calculator}</p>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <h5 style="color: #64748b; margin-bottom: 0.5rem; font-size: 0.9rem;">Inputs</h5>
                            <div style="background: rgba(30, 41, 59, 0.5); padding: 1rem; border-radius: 8px;">
                                ${Object.entries(stageData.inputs).map(([key, value]) => `
                                    <div style="margin-bottom: 0.5rem;">
                                        <span style="color: #9ca3af;">${key}:</span>
                                        <strong style="color: #cbd5e1; margin-left: 8px;">${value}</strong>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div>
                            <h5 style="color: #64748b; margin-bottom: 0.5rem; font-size: 0.9rem;">Outputs</h5>
                            <div style="background: rgba(16, 185, 129, 0.1); padding: 1rem; border-radius: 8px; border: 1px solid #10b981;">
                                ${Object.entries(stageData.outputs).filter(([key]) => key !== 'logic').map(([key, value]) => `
                                    <div style="margin-bottom: 0.5rem;">
                                        <span style="color: #9ca3af;">${key}:</span>
                                        <strong style="color: #10b981; margin-left: 8px;">${value}</strong>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `
                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <button onclick="App.showDashboard()" class="btn btn-primary">← Back to Dashboard</button>
                    <button onclick="window.print()" class="btn" style="background: #3b82f6;">🖨️ Print Report</button>
                </div>
            </div>
        `;
        
        workspaceContent.innerHTML = html;
    },

    // Show workflow selection menu
    showWorkflowMenu: function() {
        const content = document.getElementById('app-content');
        
        let html = `
            <div class="dashboard-header">
                <h1>🔄 Engineering Workflows</h1>
                <p>Select a multi-stage workflow to begin integrated calculations</p>
            </div>
            <div class="workflows-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 1.5rem; margin-top: 2rem;">
        `;

        Object.entries(WorkflowEngine.workflows).forEach(([key, workflow]) => {
            html += `
                <div class="workflow-card card glass" data-workflow-id="${key}" style="cursor: pointer; transition: all 0.3s; padding: 2rem; border: 2px solid transparent;">
                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 1.5rem;">
                        <div style="font-size: 3.5rem;">${workflow.icon}</div>
                        <div>
                            <h3 style="font-size: 1.3rem; color: #f8fafc; margin-bottom: 0.5rem;">${workflow.name}</h3>
                            <span style="background: rgba(59, 130, 246, 0.3); padding: 6px 14px; border-radius: 10px; font-size: 0.8rem; color: #60a5fa; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">${workflow.discipline}</span>
                        </div>
                    </div>
                    <p style="color: #9ca3af; margin-bottom: 1.5rem; line-height: 1.6;">${workflow.description}</p>
                    
                    <div style="background: rgba(30, 41, 59, 0.5); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                        <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Workflow Stages:</div>
                        ${workflow.stages.map((stage, i) => `
                            <div style="display: flex; align-items: center; gap: 10px; margin: 8px 0; padding: 8px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                                <div style="width: 28px; height: 28px; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; color: white;">
                                    ${i + 1}
                                </div>
                                <div style="flex: 1; color: #cbd5e1; font-size: 0.95rem; font-weight: 500;">
                                    ${stage.name}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 1.5rem;">
                        <span style="color: #64748b; font-size: 0.95rem;">
                            <strong style="color: #3b82f6; font-size: 1.2rem;">${workflow.stages.length}</strong> Stages
                        </span>
                        <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); padding: 10px 24px; border-radius: 10px; color: white; font-weight: 700; font-size: 0.95rem; display: flex; align-items: center; gap: 8px;">
                            Start Workflow <span style="font-size: 1.2rem;">→</span>
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        content.innerHTML = html;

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
    }
};

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('📋 Workflow Engine initialized');
    });
}
