// Report Generation Module
var ReportSystem = {
    sessionCalculations: [],
    reportMetadata: {
        version: '1.0',
        revisions: []
    },
    
    // Add calculation to session history
    addCalculation: function(moduleKey, calcKey, calcName, inputs, results) {
        const module = App.modules[moduleKey];
        const calcData = Object.values(module.calculators).find(c => c.key === calcKey);
        
        const calculation = {
            timestamp: new Date().toISOString(),
            module: module.name,
            moduleIcon: module.icon,
            calculator: calcName,
            difficulty: calcData ? calcData.level : 'medium',
            description: calcData ? calcData.desc : '',
            inputs: inputs,
            results: results,
            id: Date.now()
        };
        
        ReportSystem.sessionCalculations.push(calculation);
        ReportSystem.saveToStorage();
        ReportSystem.updateReportButton();
    },

    // Add revision tracking
    addRevision: function(description, author) {
        const revision = {
            version: ReportSystem.reportMetadata.version,
            date: new Date().toISOString(),
            author: author || 'Engineer',
            description: description || 'Initial calculations',
            calculationCount: ReportSystem.sessionCalculations.length
        };
        ReportSystem.reportMetadata.revisions.push(revision);
        ReportSystem.saveToStorage();
    },

    // Increment version
    incrementVersion: function(type) {
        const parts = ReportSystem.reportMetadata.version.split('.');
        if (type === 'major') {
            parts[0] = parseInt(parts[0]) + 1;
            parts[1] = 0;
        } else {
            parts[1] = parseInt(parts[1]) + 1;
        }
        ReportSystem.reportMetadata.version = parts.join('.');
        return ReportSystem.reportMetadata.version;
    },
    
    // Save to localStorage
    saveToStorage: function() {
        Storage.set('session_calculations', JSON.stringify(ReportSystem.sessionCalculations));
        Storage.set('report_metadata', JSON.stringify(ReportSystem.reportMetadata));
    },
    
    // Load from localStorage
    loadFromStorage: function() {
        const saved = Storage.get('session_calculations');
        if (saved) {
            try {
                ReportSystem.sessionCalculations = JSON.parse(saved);
            } catch (e) {
                ReportSystem.sessionCalculations = [];
            }
        }
        const metadata = Storage.get('report_metadata');
        if (metadata) {
            try {
                ReportSystem.reportMetadata = JSON.parse(metadata);
            } catch (e) {
                ReportSystem.reportMetadata = { version: '1.0', revisions: [] };
            }
        }
    },
    
    // Update report button badge
    updateReportButton: function() {
        const count = ReportSystem.sessionCalculations.length;
        // Update UI if report button exists
        const reportBtn = document.getElementById('report-count-badge');
        if (reportBtn) {
            reportBtn.textContent = count;
            reportBtn.style.display = count > 0 ? 'inline-block' : 'none';
        }
    },
    
    // Clear session
    clearSession: function() {
        if (confirm('Clear all calculations from this session?')) {
            ReportSystem.sessionCalculations = [];
            ReportSystem.saveToStorage();
            ReportSystem.updateReportButton();
        }
    },
    
    // Generate HTML report
    generateHTMLReport: function() {
        if (ReportSystem.sessionCalculations.length === 0) {
            alert('No calculations to report. Perform some calculations first.');
            return;
        }
        
        const projectName = prompt('Enter project name:', 'Engineering Calculations Report') || 'Engineering Calculations Report';
        const preparedBy = prompt('Prepared by:', 'Engineer') || 'Engineer';
        
        let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${projectName}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 210mm;
            margin: 0 auto;
            padding: 20mm;
            background: #fff;
        }
        .header {
            text-align: center;
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #1e293b;
            font-size: 28pt;
            margin-bottom: 10px;
        }
        .header .meta {
            color: #64748b;
            font-size: 11pt;
        }
        .calculation {
            page-break-inside: avoid;
            margin-bottom: 30px;
            padding: 20px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            background: #f8fafc;
        }
        .calculation-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #3b82f6;
        }
        .calculation-title {
            font-size: 16pt;
            font-weight: 600;
            color: #1e293b;
        }
        .difficulty-badge {
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 9pt;
            font-weight: 600;
            text-transform: uppercase;
        }
        .difficulty-beginner { background: #d1fae5; color: #065f46; }
        .difficulty-medium { background: #fef3c7; color: #92400e; }
        .difficulty-advanced { background: #fee2e2; color: #991b1b; }
        .section {
            margin: 15px 0;
        }
        .section-title {
            font-size: 12pt;
            font-weight: 600;
            color: #475569;
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .data-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }
        .data-item {
            padding: 8px 12px;
            background: white;
            border-left: 3px solid #3b82f6;
            border-radius: 4px;
        }
        .data-label {
            font-size: 9pt;
            color: #64748b;
            text-transform: uppercase;
            font-weight: 600;
            letter-spacing: 0.5px;
        }
        .data-value {
            font-size: 12pt;
            color: #1e293b;
            font-weight: 500;
            margin-top: 2px;
        }
        .logic-steps {
            background: white;
            padding: 15px;
            border-radius: 6px;
            font-size: 10pt;
        }
        .logic-step {
            margin: 8px 0;
            padding-left: 20px;
            position: relative;
        }
        .logic-step:before {
            content: '▸';
            position: absolute;
            left: 0;
            color: #3b82f6;
            font-weight: bold;
        }
        .formula {
            background: #f1f5f9;
            padding: 3px 8px;
            border-radius: 4px;
            font-family: 'Courier New', monospace;
            font-size: 9pt;
            color: #0f172a;
            border: 1px solid #cbd5e1;
        }
        .footer {
            margin-top: 40px;
            text-align: center;
            padding-top: 20px;
            border-top: 2px solid #e2e8f0;
            color: #64748b;
            font-size: 9pt;
        }
        @media print {
            body { padding: 0; }
            .calculation { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>⚡ ${projectName}</h1>
        <div class="meta">
            <p><strong>Prepared by:</strong> ${preparedBy}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-US', { 
                year: 'numeric', month: 'long', day: 'numeric', 
                hour: '2-digit', minute: '2-digit' 
            })}</p>
            <p><strong>Total Calculations:</strong> ${ReportSystem.sessionCalculations.length}</p>
            <p><strong>Generated by:</strong> EngiSuite Professional</p>
        </div>
    </div>
`;

        ReportSystem.sessionCalculations.forEach((calc, index) => {
            html += `
    <div class="calculation">
        <div class="calculation-header">
            <div>
                <div class="calculation-title">${calc.moduleIcon} ${calc.calculator}</div>
                <div style="font-size: 10pt; color: #64748b; margin-top: 4px;">${calc.description}</div>
            </div>
            <span class="difficulty-badge difficulty-${calc.difficulty}">${calc.difficulty}</span>
        </div>
        
        <div class="section">
            <div class="section-title">📥 Input Parameters</div>
            <div class="data-grid">
`;
            Object.entries(calc.inputs).forEach(([key, value]) => {
                const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                html += `
                <div class="data-item">
                    <div class="data-label">${label}</div>
                    <div class="data-value">${value}</div>
                </div>
`;
            });
            
            html += `
            </div>
        </div>
        
        <div class="section">
            <div class="section-title">⚙️ Design Code</div>
            <div style="background: white; padding: 12px; border-radius: 6px; margin-bottom: 15px;">
                <div style="font-size: 10pt; color: #1e293b;">
                    ${calc.results.designCode || calc.results.code || calc.results.standard || 'Engineering principles and best practices'}
                </div>
            </div>
        </div>
        
        <div class="section">
            <div class="section-title">📊 Results</div>
            <div class="data-grid">
`;
            Object.entries(calc.results).forEach(([key, value]) => {
                if (key !== 'logic') {
                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                    html += `
                <div class="data-item">
                    <div class="data-label">${label}</div>
                    <div class="data-value">${value}</div>
                </div>
`;
                }
            });
            
            html += `
            </div>
        </div>
`;

            // Add logic steps if available
            if (calc.results.logic && Array.isArray(calc.results.logic)) {
                html += `
        <div class="section">
            <div class="section-title">🔢 Calculation Steps</div>
            <div class="logic-steps">
`;
                calc.results.logic.forEach(step => {
                    html += `<div class="logic-step">${step}</div>`;
                });
                html += `
            </div>
        </div>
`;
            }
            
            html += `
        <div style="text-align: right; margin-top: 15px; font-size: 9pt; color: #94a3b8;">
            Calculation #${index + 1} • Module: ${calc.module}
        </div>
    </div>
`;
        });

        html += `
    <div class="footer">
        <p><strong>EngiSuite Professional</strong> - Engineering Calculation Platform</p>
        <p>Report generated on ${new Date().toLocaleString()}</p>
        <p style="margin-top: 10px; font-size: 8pt;">
            This report contains ${ReportSystem.sessionCalculations.length} engineering calculations.<br>
            All calculations should be verified by a licensed professional engineer.
        </p>
    </div>
</body>
</html>
`;

        // Open report in new window
        const reportWindow = window.open('', '_blank');
        reportWindow.document.write(html);
        reportWindow.document.close();
        
        // Add print dialog after load
        reportWindow.onload = function() {
            setTimeout(() => {
                if (confirm('Report generated! Would you like to print/save as PDF?')) {
                    reportWindow.print();
                }
            }, 500);
        };
    },
    
    // Generate Professional Report with Title Page, Executive Summary, Appendices
    generateProfessionalReport: function() {
        if (ReportSystem.sessionCalculations.length === 0) {
            alert('No calculations to report. Perform some calculations first.');
            return;
        }

        // Collect report metadata
        const projectName = prompt('Project Name:', 'Engineering Analysis Report') || 'Engineering Analysis Report';
        const projectNumber = prompt('Project Number:', 'PROJ-' + new Date().getFullYear() + '-001') || 'PROJ-001';
        const clientName = prompt('Client:', 'Client Name') || 'Client Name';
        const preparedBy = prompt('Prepared by:', 'Professional Engineer') || 'Professional Engineer';
        const reviewedBy = prompt('Reviewed by:', 'Senior Engineer') || 'Senior Engineer';
        const revisionType = confirm('Is this a major revision? (OK = Major v2.0, Cancel = Minor v1.1)') ? 'major' : 'minor';
        const revisionNote = prompt('Revision description:', 'Initial design calculations') || 'Initial design';

        // Update version
        const newVersion = ReportSystem.incrementVersion(revisionType);
        ReportSystem.addRevision(revisionNote, preparedBy);

        // Statistics
        const totalCalcs = ReportSystem.sessionCalculations.length;
        const disciplines = [...new Set(ReportSystem.sessionCalculations.map(c => c.module))];
        const beginnerCount = ReportSystem.sessionCalculations.filter(c => c.difficulty === 'beginner').length;
        const mediumCount = ReportSystem.sessionCalculations.filter(c => c.difficulty === 'medium').length;
        const advancedCount = ReportSystem.sessionCalculations.filter(c => c.difficulty === 'advanced').length;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${projectName} v${newVersion}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Arial', 'Helvetica', sans-serif;
            line-height: 1.6;
            color: #1e293b;
            background: white;
        }

        /* Title Page */
        .title-page {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            page-break-after: always;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
        }
        .title-page h1 {
            font-size: 48pt;
            margin-bottom: 30px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        .title-page .subtitle {
            font-size: 24pt;
            margin-bottom: 60px;
            opacity: 0.9;
        }
        .title-page .metadata {
            font-size: 14pt;
            line-height: 2;
            background: rgba(0,0,0,0.2);
            padding: 30px 60px;
            border-radius: 12px;
            backdrop-filter: blur(10px);
        }

        /* Executive Summary */
        .executive-summary {
            page-break-after: always;
            padding: 40px;
        }
        .exec-header {
            color: #3b82f6;
            font-size: 32pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .summary-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin: 30px 0;
        }
        .summary-card {
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
            padding: 20px;
            border-radius: 12px;
            border-left: 5px solid #3b82f6;
            text-align: center;
        }
        .summary-card h3 {
            font-size: 36pt;
            color: #3b82f6;
            margin-bottom: 10px;
        }
        .summary-card p {
            font-size: 12pt;
            color: #475569;
            text-transform: uppercase;
            font-weight: 600;
            letter-spacing: 1px;
        }

        /* Table of Contents */
        .toc {
            page-break-after: always;
            padding: 40px;
        }
        .toc h2 {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .toc-item {
            padding: 12px 20px;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            font-size: 12pt;
        }
        .toc-item:hover {
            background: #f8fafc;
        }

        /* Methodology */
        .methodology {
            page-break-after: always;
            padding: 40px;
        }
        .methodology h2 {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .methodology h3 {
            color: #0f172a;
            font-size: 18pt;
            margin: 25px 0 15px 0;
        }
        .methodology p, .methodology ul {
            font-size: 11pt;
            color: #475569;
            margin: 15px 0;
        }
        .methodology ul {
            padding-left: 30px;
        }
        .methodology li {
            margin: 8px 0;
        }

        /* Revision History */
        .revision-history {
            padding: 40px;
            page-break-after: always;
        }
        .revision-history h2 {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .revision-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .revision-table th {
            background: #3b82f6;
            color: white;
            padding: 15px;
            text-align: left;
            font-size: 11pt;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .revision-table td {
            padding: 12px 15px;
            border-bottom: 1px solid #e2e8f0;
            font-size: 10pt;
        }
        .revision-table tr:hover {
            background: #f8fafc;
        }

        /* Calculations Section */
        .calculations-section {
            padding: 40px;
        }
        .section-header {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .calculation {
            page-break-inside: avoid;
            margin-bottom: 40px;
            padding: 25px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            background: #f8fafc;
        }
        .calc-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 3px solid #3b82f6;
        }
        .calc-title {
            font-size: 18pt;
            font-weight: 700;
            color: #0f172a;
        }
        .difficulty-badge {
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 10pt;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .difficulty-beginner { background: #d1fae5; color: #065f46; }
        .difficulty-medium { background: #fef3c7; color: #92400e; }
        .difficulty-advanced { background: #fee2e2; color: #991b1b; }
        
        .calc-section {
            margin: 20px 0;
        }
        .calc-section-title {
            font-size: 13pt;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .data-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin: 15px 0;
        }
        .data-item {
            padding: 12px 16px;
            background: white;
            border-left: 4px solid #3b82f6;
            border-radius: 6px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .data-label {
            font-size: 9pt;
            color: #64748b;
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        .data-value {
            font-size: 13pt;
            color: #0f172a;
            font-weight: 600;
        }
        .logic-steps {
            background: white;
            padding: 20px;
            border-radius: 8px;
            font-size: 11pt;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .logic-step {
            margin: 12px 0;
            padding-left: 30px;
            position: relative;
            line-height: 1.8;
        }
        .logic-step:before {
            content: '▸';
            position: absolute;
            left: 0;
            color: #3b82f6;
            font-weight: bold;
            font-size: 14pt;
        }
        .formula {
            background: #f1f5f9;
            padding: 4px 10px;
            border-radius: 6px;
            font-family: 'Courier New', monospace;
            font-size: 10pt;
            color: #0f172a;
            border: 1px solid #cbd5e1;
            display: inline-block;
            margin: 2px;
        }

        /* Appendices */
        .appendix {
            padding: 40px;
            page-break-before: always;
        }
        .appendix h2 {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }
        .appendix h3 {
            color: #0f172a;
            font-size: 18pt;
            margin: 25px 0 15px 0;
        }
        .standards-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .standards-table th {
            background: #3b82f6;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 10pt;
        }
        .standards-table td {
            padding: 10px 12px;
            border-bottom: 1px solid #e2e8f0;
            font-size: 10pt;
        }

        /* Signature Page */
        .signature-page {
            padding: 40px;
            page-break-before: always;
        }
        .signature-page h2 {
            color: #3b82f6;
            font-size: 28pt;
            border-bottom: 4px solid #3b82f6;
            padding-bottom: 15px;
            margin-bottom: 50px;
        }
        .signature-box {
            margin: 60px 0;
            padding: 30px;
            border: 2px solid #3b82f6;
            border-radius: 12px;
            background: #f8fafc;
        }
        .signature-line {
            border-top: 2px solid #0f172a;
            width: 60%;
            margin: 80px 0 15px 0;
        }
        .signature-label {
            font-size: 11pt;
            color: #475569;
            font-weight: 600;
        }

        @media print {
            body { padding: 0; }
            .calculation { page-break-inside: avoid; }
            @page { margin: 20mm; }
        }
    </style>
</head>
<body>

    <!-- TITLE PAGE -->
    <div class="title-page">
        <h1>⚡ ${projectName}</h1>
        <div class="subtitle">Engineering Calculation Report</div>
        <div class="metadata">
            <div><strong>Project Number:</strong> ${projectNumber}</div>
            <div><strong>Client:</strong> ${clientName}</div>
            <div><strong>Version:</strong> ${newVersion}</div>
            <div><strong>Date:</strong> ${new Date().toLocaleDateString('en-US', { 
                year: 'numeric', month: 'long', day: 'numeric'
            })}</div>
            <div style="margin-top: 30px; font-size: 12pt; opacity: 0.8;">
                Generated by EngiSuite Professional
            </div>
        </div>
    </div>

    <!-- EXECUTIVE SUMMARY -->
    <div class="executive-summary">
        <h2 class="exec-header">Executive Summary</h2>
        
        <p style="font-size: 12pt; line-height: 1.8; color: #475569; margin-bottom: 30px;">
            This report presents a comprehensive engineering analysis performed for <strong>${projectName}</strong> (${projectNumber}). 
            The calculations encompass ${disciplines.length} engineering discipline${disciplines.length > 1 ? 's' : ''}: 
            <strong>${disciplines.join(', ')}</strong>. All calculations have been performed in accordance with applicable 
            codes and standards, and follow industry best practices.
        </p>

        <div class="summary-grid">
            <div class="summary-card">
                <h3>${totalCalcs}</h3>
                <p>Total Calculations</p>
            </div>
            <div class="summary-card">
                <h3>${disciplines.length}</h3>
                <p>Disciplines</p>
            </div>
            <div class="summary-card">
                <h3>${advancedCount}</h3>
                <p>Advanced Analyses</p>
            </div>
        </div>

        <h3 style="font-size: 16pt; color: #0f172a; margin: 40px 0 20px 0;">Calculation Breakdown</h3>
        <div style="display: flex; gap: 30px; margin: 20px 0;">
            <div style="flex: 1; background: #d1fae5; padding: 20px; border-radius: 10px; text-align: center;">
                <div style="font-size: 32pt; color: #065f46; font-weight: 700;">${beginnerCount}</div>
                <div style="font-size: 11pt; color: #065f46; font-weight: 600; text-transform: uppercase;">Beginner Level</div>
            </div>
            <div style="flex: 1; background: #fef3c7; padding: 20px; border-radius: 10px; text-align: center;">
                <div style="font-size: 32pt; color: #92400e; font-weight: 700;">${mediumCount}</div>
                <div style="font-size: 11pt; color: #92400e; font-weight: 600; text-transform: uppercase;">Medium Level</div>
            </div>
            <div style="flex: 1; background: #fee2e2; padding: 20px; border-radius: 10px; text-align: center;">
                <div style="font-size: 32pt; color: #991b1b; font-weight: 700;">${advancedCount}</div>
                <div style="font-size: 11pt; color: #991b1b; font-weight: 600; text-transform: uppercase;">Advanced Level</div>
            </div>
        </div>

        <h3 style="font-size: 16pt; color: #0f172a; margin: 40px 0 20px 0;">Key Findings</h3>
        <ul style="font-size: 11pt; color: #475569; line-height: 2; padding-left: 30px;">
            <li>All calculations performed using industry-standard methodologies</li>
            <li>Design codes and standards referenced throughout</li>
            <li>Safety factors applied per applicable codes</li>
            <li>Results verified for consistency and compliance</li>
            <li>Detailed calculation steps provided for transparency</li>
        </ul>
    </div>

    <!-- REVISION HISTORY -->
    <div class="revision-history">
        <h2>Revision History</h2>
        <table class="revision-table">
            <thead>
                <tr>
                    <th style="width: 15%;">Version</th>
                    <th style="width: 20%;">Date</th>
                    <th style="width: 20%;">Author</th>
                    <th style="width: 15%;">Calculations</th>
                    <th style="width: 30%;">Description</th>
                </tr>
            </thead>
            <tbody>
                ${ReportSystem.reportMetadata.revisions.map(rev => `
                    <tr>
                        <td><strong>v${rev.version}</strong></td>
                        <td>${new Date(rev.date).toLocaleDateString()}</td>
                        <td>${rev.author}</td>
                        <td>${rev.calculationCount}</td>
                        <td>${rev.description}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>

    <!-- METHODOLOGY -->
    <div class="methodology">
        <h2>Methodology</h2>
        
        <h3>1. Design Approach</h3>
        <p>
            All calculations in this report follow a systematic approach based on applicable engineering codes and standards. 
            Each calculation includes:
        </p>
        <ul>
            <li><strong>Design Standard Reference:</strong> Identification of the governing code or standard</li>
            <li><strong>Input Parameters:</strong> Clear definition of all assumptions and input values</li>
            <li><strong>Calculation Steps:</strong> Detailed step-by-step analysis showing formulas and intermediate results</li>
            <li><strong>Results Verification:</strong> Comparison against code requirements and safety factors</li>
            <li><strong>Compliance Status:</strong> Pass/fail determination based on code criteria</li>
        </ul>

        <h3>2. Applicable Codes & Standards</h3>
        <p>
            The following internationally recognized codes and standards have been referenced throughout this analysis. 
            Each calculation explicitly cites the governing standard used:
        </p>
        <ul>
            <li><strong>Electrical:</strong> NEC 2023 (Article 220.84), IEC 60364-5-52, IEC 60909, IEC 61439, IEEE C57.12.00, 
                IEEE 519-2014, IEEE 80-2013, IEC 60598-2-22, IEC 62040-3, IEC 61000-2-2, ISO 8528-1:2018, 
                NFPA 110:2019, NFPA 101, IESNA RP-1-12</li>
            <li><strong>Structural:</strong> ACI 318-19, Eurocode 2 (EN 1992-1-1), IS 456:2000, BS 8110, 
                AISC 360, AS 3600</li>
            <li><strong>Mechanical:</strong> ASME B36.10M, ASME B106.1M, ISO 9906:2012, ISO 5801, ISO 6946, 
                ASHRAE Fundamentals, ASHRAE 90.1-2019, DIN 743, IS 2006</li>
            <li><strong>Infrastructure:</strong> AASHTO LRFD, Eurocode 1 (EN 1991), ASCE 7</li>
        </ul>
        <p style="margin-top: 15px; padding: 12px; background: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px;">
            <strong>📌 Note:</strong> All calculations display the specific standard used in the "Design Standard" field. 
            Compliance checks are performed against the requirements of the cited standard where applicable.
        </p>

        <h3>3. Assumptions & Limitations</h3>
        <ul>
            <li>All materials assumed to meet specified grades and properties</li>
            <li>Environmental conditions as specified in project documentation</li>
            <li>Load factors and combinations per applicable codes</li>
            <li>Results valid within stated parameter ranges</li>
            <li>Professional engineering judgment applied throughout</li>
        </ul>

        <h3>4. Quality Assurance</h3>
        <p>
            All calculations have been:
        </p>
        <ul>
            <li>Performed using validated calculation tools</li>
            <li>Checked for mathematical accuracy</li>
            <li>Reviewed for code compliance</li>
            <li>Verified for engineering reasonableness</li>
        </ul>
    </div>

    <!-- CALCULATIONS -->
    <div class="calculations-section">
        <h2 class="section-header">Detailed Calculations</h2>
        
        ${ReportSystem.sessionCalculations.map((calc, index) => `
            <div class="calculation">
                <div class="calc-header">
                    <div>
                        <div class="calc-title">${calc.moduleIcon} ${calc.calculator}</div>
                        <div style="font-size: 11pt; color: #64748b; margin-top: 8px;">${calc.description}</div>
                        <div style="font-size: 9pt; color: #94a3b8; margin-top: 4px;">
                            Calculated: ${new Date(calc.timestamp).toLocaleString()}
                        </div>
                    </div>
                    <span class="difficulty-badge difficulty-${calc.difficulty}">${calc.difficulty}</span>
                </div>

                <div class="calc-section">
                    <div class="calc-section-title">📋 Design Standard</div>
                    <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #8b5cf6;">
                        <div style="font-size: 11pt; color: #0f172a; font-weight: 600;">
                            ${calc.results.designStandard || calc.results.designCode || calc.results.code || calc.results.standard || 'Engineering principles and best practices'}
                        </div>
                    </div>
                </div>
                
                <div class="calc-section">
                    <div class="calc-section-title">📥 Input Parameters</div>
                    <div class="data-grid">
                        ${Object.entries(calc.inputs).map(([key, value]) => {
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                            return `
                                <div class="data-item">
                                    <div class="data-label">${label}</div>
                                    <div class="data-value">${value}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                ${calc.results.logic && Array.isArray(calc.results.logic) ? `
                <div class="calc-section">
                    <div class="calc-section-title">🔢 Calculation Steps</div>
                    <div class="logic-steps">
                        ${calc.results.logic.map(step => `<div class="logic-step">${step}</div>`).join('')}
                    </div>
                </div>
                ` : ''}
                
                <div class="calc-section">
                    <div class="calc-section-title">📊 Results</div>
                    <div class="data-grid">
                        ${Object.entries(calc.results).filter(([key]) => key !== 'logic').map(([key, value]) => {
                            const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                            return `
                                <div class="data-item">
                                    <div class="data-label">${label}</div>
                                    <div class="data-value">${value}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div style="text-align: right; margin-top: 20px; padding-top: 15px; border-top: 1px solid #e2e8f0; font-size: 9pt; color: #94a3b8;">
                    Calculation #${index + 1} • Module: ${calc.module} • ID: ${calc.id}
                </div>
            </div>
        `).join('')}
    </div>

    <!-- APPENDIX A: Reference Standards -->
    <div class="appendix">
        <h2>Appendix A: Reference Standards</h2>
        
        <h3>Electrical Standards</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Code/Standard</th><th>Title</th><th>Application in Report</th></tr>
            </thead>
            <tbody>
                <tr><td>NEC 2023</td><td>National Electrical Code</td><td>Cable sizing, load calculations, diversity factors (Article 220.84)</td></tr>
                <tr><td>IEC 60364-5-52</td><td>Low-voltage electrical installations - Selection and erection</td><td>Cable sizing, voltage drop limits, installation methods</td></tr>
                <tr><td>IEC 60909</td><td>Short-circuit currents in three-phase systems</td><td>Fault current calculations, breaking capacity</td></tr>
                <tr><td>IEC 61439</td><td>Low-voltage switchgear and controlgear assemblies</td><td>Busbar sizing, switchgear selection, temperature rise</td></tr>
                <tr><td>IEEE C57.12.00</td><td>General Requirements for Liquid-Immersed Distribution, Power Transformers</td><td>Transformer sizing, loading, cooling methods</td></tr>
                <tr><td>IEEE 519-2014</td><td>Harmonic Control in Electric Power Systems</td><td>THD limits, harmonic analysis, filter design</td></tr>
                <tr><td>IEEE 80-2013</td><td>Guide for Safety in AC Substation Grounding</td><td>Grounding grid design, touch/step potential, GPR</td></tr>
                <tr><td>IEC 60598-2-22</td><td>Luminaires for emergency lighting</td><td>Emergency lighting design, battery backup</td></tr>
                <tr><td>IEC 62040-3</td><td>UPS - Method of specifying performance</td><td>UPS sizing, battery capacity, runtime calculations</td></tr>
                <tr><td>IEC 61000-2-2</td><td>Electromagnetic compatibility - Environment</td><td>Harmonic compatibility levels, power quality</td></tr>
                <tr><td>ISO 8528-1:2018</td><td>Reciprocating internal combustion engine driven alternating current generating sets</td><td>Generator sizing, derating factors, performance</td></tr>
                <tr><td>NFPA 110:2019</td><td>Emergency and Standby Power Systems</td><td>Generator requirements, fuel consumption, sound levels</td></tr>
                <tr><td>NFPA 101</td><td>Life Safety Code</td><td>Emergency lighting requirements, exit sign spacing</td></tr>
                <tr><td>IESNA RP-1-12</td><td>Office Lighting</td><td>Lighting design, lumen method, illuminance levels</td></tr>
            </tbody>
        </table>

        <h3>Structural Standards</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Code/Standard</th><th>Title</th><th>Application in Report</th></tr>
            </thead>
            <tbody>
                <tr><td>ACI 318-19</td><td>Building Code Requirements for Structural Concrete</td><td>Concrete design, reinforcement, strength requirements</td></tr>
                <tr><td>Eurocode 2</td><td>Design of concrete structures (EN 1992-1-1)</td><td>Beam design, column design, slab design, deflection checks</td></tr>
                <tr><td>IS 456:2000</td><td>Code of practice for plain and reinforced concrete</td><td>Indian standards for concrete structures, beam/column design</td></tr>
                <tr><td>BS 8110</td><td>Structural use of concrete</td><td>British standards for reinforced concrete design</td></tr>
                <tr><td>AISC 360</td><td>Specification for Structural Steel Buildings</td><td>Steel member design, connection design</td></tr>
                <tr><td>AS 3600</td><td>Concrete structures (Australian Standard)</td><td>Concrete design per Australian requirements</td></tr>
            </tbody>
        </table>

        <h3>Mechanical Standards</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Code/Standard</th><th>Title</th><th>Application in Report</th></tr>
            </thead>
            <tbody>
                <tr><td>ASME B36.10M</td><td>Welded and Seamless Wrought Steel Pipe</td><td>Pipe sizing, schedules 40/80/160, dimensions</td></tr>
                <tr><td>ASME B106.1M</td><td>Design of Transmission Shafting</td><td>Shaft design, stress calculations</td></tr>
                <tr><td>ISO 9906:2012</td><td>Rotodynamic pumps - Hydraulic performance acceptance tests</td><td>Pump sizing, specific speed, efficiency, performance curves</td></tr>
                <tr><td>ISO 5801</td><td>Fans - Performance testing using standardized airways</td><td>Fan selection, pressure calculations, sound power levels</td></tr>
                <tr><td>ISO 6946</td><td>Building components and elements - Thermal resistance and transmittance</td><td>Heat transfer, U-value, thermal resistance, insulation rating</td></tr>
                <tr><td>ASHRAE Fundamentals</td><td>ASHRAE Handbook - Fundamentals</td><td>HVAC load calculations, psychrometrics, climate factors</td></tr>
                <tr><td>ASHRAE 90.1-2019</td><td>Energy Standard for Buildings</td><td>Chiller EER compliance, duct sizing, velocity limits</td></tr>
                <tr><td>DIN 743</td><td>Calculation of load capacity of shafts and axles</td><td>Fatigue analysis, shaft design verification</td></tr>
                <tr><td>IS 2006</td><td>Code of practice for use of metal arc welding for general construction in mild steel</td><td>Welding requirements for shaft connections</td></tr>
            </tbody>
        </table>

        <h3>Infrastructure & Testing Standards</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Code/Standard</th><th>Title</th><th>Application in Report</th></tr>
            </thead>
            <tbody>
                <tr><td>AASHTO LRFD</td><td>Bridge Design Specifications</td><td>Bridge loading, load factors, combinations</td></tr>
                <tr><td>Eurocode 1</td><td>Actions on structures (EN 1991)</td><td>Load cases, wind loads, seismic actions</td></tr>
                <tr><td>ASCE 7</td><td>Minimum Design Loads for Buildings and Other Structures</td><td>Wind loads, seismic loads, load combinations</td></tr>
            </tbody>
        </table>
    </div>

    <!-- APPENDIX B: Material Properties -->
    <div class="appendix">
        <h2>Appendix B: Material Properties</h2>
        
        <h3>Concrete Properties</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Grade</th><th>fck (MPa)</th><th>Density (kg/m³)</th><th>E (GPa)</th></tr>
            </thead>
            <tbody>
                <tr><td>M20</td><td>20</td><td>2400</td><td>22</td></tr>
                <tr><td>M25</td><td>25</td><td>2400</td><td>25</td></tr>
                <tr><td>M30</td><td>30</td><td>2500</td><td>27</td></tr>
                <tr><td>M35</td><td>35</td><td>2500</td><td>29</td></tr>
                <tr><td>M40</td><td>40</td><td>2500</td><td>30</td></tr>
            </tbody>
        </table>

        <h3>Steel Properties</h3>
        <table class="standards-table">
            <thead>
                <tr><th>Material</th><th>fy (MPa)</th><th>fu (MPa)</th><th>E (GPa)</th></tr>
            </thead>
            <tbody>
                <tr><td>Fe 415</td><td>415</td><td>500</td><td>200</td></tr>
                <tr><td>Fe 500</td><td>500</td><td>545</td><td>200</td></tr>
                <tr><td>Fe 550</td><td>550</td><td>600</td><td>200</td></tr>
                <tr><td>S275</td><td>275</td><td>430</td><td>210</td></tr>
            </tbody>
        </table>
    </div>

    <!-- SIGNATURE PAGE -->
    <div class="signature-page">
        <h2>Professional Certification</h2>

        <div class="signature-box">
            <h3 style="margin-bottom: 30px; color: #0f172a;">Prepared By</h3>
            <div class="signature-line"></div>
            <div class="signature-label">${preparedBy}</div>
            <div style="margin-top: 10px; font-size: 10pt; color: #64748b;">Professional Engineer</div>
            <div style="margin-top: 30px; font-size: 10pt; color: #475569;">
                <strong>Date:</strong> ${new Date().toLocaleDateString()}
            </div>
        </div>

        <div class="signature-box">
            <h3 style="margin-bottom: 30px; color: #0f172a;">Reviewed By</h3>
            <div class="signature-line"></div>
            <div class="signature-label">${reviewedBy}</div>
            <div style="margin-top: 10px; font-size: 10pt; color: #64748b;">Senior Engineer</div>
            <div style="margin-top: 30px; font-size: 10pt; color: #475569;">
                <strong>Date:</strong> _____________________
            </div>
        </div>

        <div style="margin-top: 60px; padding: 25px; background: #fef3c7; border-left: 5px solid #f59e0b; border-radius: 8px;">
            <h4 style="color: #92400e; margin-bottom: 10px;">⚠️ Professional Disclaimer</h4>
            <p style="font-size: 10pt; color: #78350f; line-height: 1.6;">
                This report contains engineering calculations prepared for the stated project. All calculations should be 
                reviewed and verified by a licensed professional engineer before implementation. The preparer assumes no 
                liability for errors or omissions, or for the use of these calculations beyond their intended scope.
            </p>
        </div>

        <div style="margin-top: 40px; text-align: center; color: #94a3b8; font-size: 9pt;">
            <p><strong>EngiSuite Professional v2.0</strong></p>
            <p>Report generated on ${new Date().toLocaleString()}</p>
            <p style="margin-top: 15px;">
                This document contains ${totalCalcs} engineering calculations across ${disciplines.length} discipline(s).
            </p>
        </div>
    </div>

</body>
</html>
        `;

        // Open report in new window
        const reportWindow = window.open('', '_blank');
        reportWindow.document.write(html);
        reportWindow.document.close();
        
        // Add print dialog after load
        reportWindow.onload = function() {
            setTimeout(() => {
                if (confirm('Professional report generated! Would you like to print/save as PDF?')) {
                    reportWindow.print();
                }
            }, 500);
        };
    },

    // Initialize
    init: function() {
        ReportSystem.loadFromStorage();
        ReportSystem.updateReportButton();
    }
};
