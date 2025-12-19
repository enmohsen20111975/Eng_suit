// Pipe Schedule Database
// Standard pipe sizes per ASME B36.10M and ASME B36.19M

const PipeSchedules = {
    // Carbon Steel Pipes (ASME B36.10M)
    carbonSteel: {
        schedule40: [
            { nps: 0.5, od: 21.3, wt: 2.77, id: 15.76, area: 195 },
            { nps: 0.75, od: 26.7, wt: 2.87, id: 20.96, area: 345 },
            { nps: 1, od: 33.4, wt: 3.38, id: 26.64, area: 557 },
            { nps: 1.25, od: 42.2, wt: 3.56, id: 35.08, area: 967 },
            { nps: 1.5, od: 48.3, wt: 3.68, id: 40.94, area: 1316 },
            { nps: 2, od: 60.3, wt: 3.91, id: 52.48, area: 2164 },
            { nps: 2.5, od: 73.0, wt: 5.16, id: 62.68, area: 3085 },
            { nps: 3, od: 88.9, wt: 5.49, id: 77.92, area: 4768 },
            { nps: 4, od: 114.3, wt: 6.02, id: 102.26, area: 8213 },
            { nps: 5, od: 141.3, wt: 6.55, id: 128.2, area: 12906 },
            { nps: 6, od: 168.3, wt: 7.11, id: 154.08, area: 18639 },
            { nps: 8, od: 219.1, wt: 8.18, id: 202.74, area: 32276 },
            { nps: 10, od: 273.0, wt: 9.27, id: 254.46, area: 50848 },
            { nps: 12, od: 323.8, wt: 10.31, id: 303.18, area: 72193 }
        ],
        schedule80: [
            { nps: 0.5, od: 21.3, wt: 3.73, id: 13.84, area: 150 },
            { nps: 0.75, od: 26.7, wt: 3.91, id: 18.88, area: 280 },
            { nps: 1, od: 33.4, wt: 4.55, id: 24.3, area: 464 },
            { nps: 1.25, od: 42.2, wt: 4.85, id: 32.5, area: 829 },
            { nps: 1.5, od: 48.3, wt: 5.08, id: 38.14, area: 1143 },
            { nps: 2, od: 60.3, wt: 5.54, id: 49.22, area: 1902 },
            { nps: 2.5, od: 73.0, wt: 7.01, id: 58.98, area: 2732 },
            { nps: 3, od: 88.9, wt: 7.62, id: 73.66, area: 4260 },
            { nps: 4, od: 114.3, wt: 8.56, id: 97.18, area: 7419 },
            { nps: 5, od: 141.3, wt: 9.53, id: 122.24, area: 11734 },
            { nps: 6, od: 168.3, wt: 10.97, id: 146.36, area: 16824 },
            { nps: 8, od: 219.1, wt: 12.7, id: 193.7, area: 29465 },
            { nps: 10, od: 273.0, wt: 15.09, id: 242.82, area: 46329 },
            { nps: 12, od: 323.8, wt: 17.48, id: 288.84, area: 65537 }
        ],
        schedule160: [
            { nps: 0.5, od: 21.3, wt: 4.78, id: 11.74, area: 108 },
            { nps: 0.75, od: 26.7, wt: 5.56, id: 15.58, area: 191 },
            { nps: 1, od: 33.4, wt: 6.35, id: 20.7, area: 336 },
            { nps: 1.25, od: 42.2, wt: 6.35, id: 29.5, area: 683 },
            { nps: 1.5, od: 48.3, wt: 7.14, id: 34.02, area: 909 },
            { nps: 2, od: 60.3, wt: 8.74, id: 42.82, area: 1440 },
            { nps: 2.5, od: 73.0, wt: 11.07, id: 50.86, area: 2032 },
            { nps: 3, od: 88.9, wt: 11.13, id: 66.64, area: 3488 },
            { nps: 4, od: 114.3, wt: 13.49, id: 87.32, area: 5988 },
            { nps: 5, od: 141.3, wt: 15.88, id: 109.54, area: 9425 },
            { nps: 6, od: 168.3, wt: 18.26, id: 131.78, area: 13643 },
            { nps: 8, od: 219.1, wt: 23.01, id: 173.08, area: 23530 },
            { nps: 10, od: 273.0, wt: 28.58, id: 215.84, area: 36590 },
            { nps: 12, od: 323.8, wt: 33.32, id: 257.16, area: 51942 }
        ]
    },

    // Helper function to get pipe data
    getPipe: function(nps, schedule = 'schedule40') {
        const scheduleData = this.carbonSteel[schedule];
        if (!scheduleData) return null;
        
        return scheduleData.find(pipe => pipe.nps === nps);
    },

    // Get all available sizes for a schedule
    getAvailableSizes: function(schedule = 'schedule40') {
        const scheduleData = this.carbonSteel[schedule];
        if (!scheduleData) return [];
        
        return scheduleData.map(p => p.nps);
    },

    // Find suitable pipe size based on flow requirements
    findPipeSize: function(flowRate, velocity = 2.0, schedule = 'schedule40') {
        // flowRate in m³/h, velocity in m/s
        const flowRateM3s = flowRate / 3600;
        const requiredArea = (flowRateM3s / velocity) * 1e6; // mm²

        const scheduleData = this.carbonSteel[schedule];
        if (!scheduleData) return null;

        // Find first pipe with sufficient area
        const selectedPipe = scheduleData.find(pipe => pipe.area >= requiredArea);
        
        if (!selectedPipe) return null;

        // Calculate actual velocity
        const actualVelocity = (flowRateM3s * 1e6) / selectedPipe.area;

        return {
            ...selectedPipe,
            schedule: schedule,
            actualVelocity: actualVelocity.toFixed(2),
            designVelocity: velocity
        };
    },

    // Calculate weight per meter
    getWeightPerMeter: function(nps, schedule = 'schedule40') {
        const pipe = this.getPipe(nps, schedule);
        if (!pipe) return null;

        // Weight = (OD² - ID²) × π/4 × ρ
        // For steel: ρ = 7850 kg/m³
        const od = pipe.od / 1000; // Convert to meters
        const id = pipe.id / 1000;
        const weight = (Math.pow(od, 2) - Math.pow(id, 2)) * Math.PI / 4 * 7850;

        return weight.toFixed(2);
    },

    // Format pipe description
    formatPipeDescription: function(nps, schedule = 'schedule40') {
        const pipe = this.getPipe(nps, schedule);
        if (!pipe) return 'Unknown pipe';

        return `${nps}" NPS, Schedule ${schedule.replace('schedule', '')} (OD: ${pipe.od}mm, WT: ${pipe.wt}mm)`;
    }
};

// Export for use in calculators
window.PipeSchedules = PipeSchedules;
