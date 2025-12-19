# EngiSuite - Quick Reference Card

## 🚀 Most Searched Calculations (Ready to Use)

---

## ⚡ ELECTRICAL

### 1. Cable Sizing (Code-Compliant)
**When to use**: *"Is this cable safe for my installation?"*

**Inputs**:
- Current (A)
- Length (m)
- Voltage system (230V/400V/415V)
- Standard: IEC / NEC / BS7671 / AS3000
- Circuit type: Power (5%) / Lighting (3%)
- Installation: Conduit / Tray / Buried / Air

**Output**:
```
✓ Cable Size: 16 mm²
✓ Compliance: Compliant with IEC 60364-5-52
✓ Voltage Drop: 2.3% (Max: 3%)
✓ Power Loss: 145 W
```

**Standards**: IEC 60364-5-52, NEC 210.19(A), BS 7671, AS/NZS 3000

---

### 2. Short Circuit Analysis
**When to use**: *"What circuit breaker do I need?"*

**Inputs**:
- Voltage (V)
- Transformer capacity (kVA)
- Impedance (%)
- Standard: IEC

**Output**:
```
✓ Fault Current: 18.5 kA
✓ Device: MCCB
✓ Icn Rating: 25 kA
✓ Let-through energy: 2.5 MJ
```

**Standard**: IEC 60909-0:2016

---

### 3. Voltage Drop Calculator
**When to use**: *"Will voltage drop cause problems?"*

**Inputs**:
- Current (A)
- Length (m)
- Cable size (mm²)
- Voltage (V)
- Material: Copper / Aluminum
- Standard: IEC / NEC / BS7671 / AS3000
- System: 3-phase / 1-phase

**Output**:
```
✓ Voltage Drop: 3.8 V (2.1%)
✓ Max Allowed: 5% per IEC 60364
✓ Compliance: ✓ Compliant
✓ Power Loss: 285 W
```

---

## 🏗️ CIVIL / STRUCTURAL

### 4. Beam Design (RCC)
**When to use**: *"Will this beam break under load?"*

**Inputs**:
- Uniform load (kN/m)
- Span (m)
- Beam depth (mm)
- Beam width (mm)
- Concrete grade (M20, M25, M30...)
- Steel grade (Fe415, Fe500)
- Standard: IS456 / ACI318 / EC2 / BS8110

**Output**:
```
✓ Design Code: IS 456:2000
✓ Max Moment: 112.5 kN·m
✓ Deflection: ✓ Compliant (L/250)
✓ Steel: 4 bars of 20mm ø
✓ Stirrups: 2-legged 8mm @ 150mm c/c
✓ Cover: 25mm (per IS456)
```

**Standards**: IS 456:2000, ACI 318-19, Eurocode 2, BS 8110

---

### 5. Column Design
**When to use**: *"What column size for this load?"*

**Inputs**:
- Axial load (kN)
- Unsupported length (mm)
- Concrete grade
- Steel grade
- End condition

**Output**:
```
✓ Column Size: 300 × 300 mm
✓ Steel: 4 bars of 16mm ø
✓ Capacity: 850 kN
✓ Safety Factor: 1.89 ✓
```

---

### 6. Slab Design
**When to use**: *"How thick should this slab be?"*

**Inputs**:
- Span (m)
- Live load (kN/m²)
- Dead load (kN/m²)
- Support condition
- Concrete grade
- Steel grade

**Output**:
```
✓ Slab Thickness: 150 mm
✓ Main Steel: 10mm @ 150mm c/c
✓ Distribution Steel: 8mm @ 200mm c/c
✓ Deflection: ✓ OK
```

---

## ⚙️ MECHANICAL

### 7. Shaft Design (Torsion + Bending)
**When to use**: *"What diameter shaft do I need?"*

**Inputs**:
- Torque (kN·m)
- Bending moment (kN·m)
- Speed (rpm)
- Material: Mild steel / Carbon steel / Alloy / Stainless
- Standard: ASME / IS2006 / DIN743

**Output**:
```
✓ Standard Diameter: 50 mm
✓ Material: Medium Carbon Steel (C45)
✓ Safety Factor: 1.85 (Required: 1.5) ✓
✓ Critical Speed: 2850 rpm
✓ Operating: 1500 rpm
✓ Resonance: ✓ Safe range
✓ Design Code: ASME B106.1M
```

**Standards**: ASME B106.1M, IS 2006:1962, DIN 743

---

### 8. Pump Sizing
**When to use**: *"What pump power do I need?"*

**Inputs**:
- Flow rate (m³/h)
- Head (m)
- Efficiency (%)

**Output**:
```
✓ Hydraulic Power: 12.5 kW
✓ Shaft Power: 15.6 kW
✓ Motor: 18.7 kW (with 20% margin)
```

---

### 9. Pipe Sizing
**When to use**: *"What pipe diameter for this flow?"*

**Inputs**:
- Flow rate (m³/h)
- Velocity (m/s)

**Output**:
```
✓ Calculated: 68mm
✓ Standard Size: 80mm NB
✓ Actual Velocity: 1.85 m/s
```

---

## 💡 HOW TO USE

### Step 1: Select Calculator
Click category → Select difficulty level → Choose calculator

### Step 2: Fill Inputs
Enter all required values + **Select design standard**

### Step 3: Calculate
Click "Calculate & Verify" or "Calculate"

### Step 4: Review Results
- ✓ Check compliance status
- ✓ Review calculation steps
- ✓ Verify design code reference

### Step 5: Generate Report (Optional)
Click "Generate Report" → Print/Save as PDF

---

## 📊 UNDERSTANDING RESULTS

### Compliance Icons
- ✓ **Green Check** = Compliant with code
- ✗ **Red Cross** = Non-compliant, requires revision
- ⚠ **Warning** = Caution, verify assumptions

### Design Codes Referenced
- **IEC** = International Electrotechnical Commission
- **NEC** = National Electrical Code (USA)
- **IS** = Indian Standard
- **ACI** = American Concrete Institute
- **AISC** = American Institute of Steel Construction
- **ASME** = American Society of Mechanical Engineers
- **BS** = British Standard
- **EC** = Eurocode (European Standard)

### Safety Factors
- **Electrical**: Typically 1.25-1.5
- **Structural**: Typically 1.5-2.0
- **Mechanical**: Typically 1.5-2.5

---

## 🎯 QUICK TIPS

### Electrical
1. Always select correct **installation method** (affects derating)
2. Use **lighting** circuit type for 3% limit
3. Verify **transformer impedance** from nameplate
4. Check **fault current** for breaker selection

### Structural
1. Select appropriate **design code** for your region
2. Verify **concrete grade** availability locally
3. Check **cover** requirements for exposure conditions
4. Always provide **minimum steel** per code

### Mechanical
1. Check **critical speed** vs operating speed
2. Select **material** based on load type (static/dynamic)
3. Verify **bearing selection** for shaft diameter
4. Consider **keyway** reduction in shaft capacity

---

## 📈 REPORT GENERATION

### What's Included
1. **Project Info** - Date, time, session ID
2. **Design Code** - Standard reference
3. **Input Parameters** - All user inputs
4. **Calculation Steps** - Formula transparency
5. **Results** - With compliance status
6. **Recommendations** - Engineering notes

### Export Options
- **HTML** - View in browser
- **PDF** - Print or save via browser print dialog
- **CSV** - (Coming soon) Spreadsheet format

---

## 🔧 MATERIAL DATABASES

### Wire Sizes (IEC/NEC)
Access via: `EngineeringStandards.wireData.IEC`

**Available**: 1.5mm² to 300mm² (IEC), 14 AWG to 500 kcmil (NEC)

### Steel Sections (UB/UC)
Access via: `EngineeringStandards.steelSections.UB`

**Available**: 14 standard sections with Ix, Zx properties

### Concrete Grades
Access via: `EngineeringStandards.materials.concrete`

**Available**: M15 to M50 with fck and modulus values

---

## 📞 SUPPORT

### Common Issues

**Issue**: "Cable size too large"
→ **Solution**: Reduce run length or increase voltage

**Issue**: "Beam deflection failure"
→ **Solution**: Increase depth or reduce span

**Issue**: "Shaft near resonance"
→ **Solution**: Change speed or add damping

**Issue**: "Non-compliant voltage drop"
→ **Solution**: Increase cable size or check circuit type

---

## 🎓 LEARNING MODE

### Beginner 🟢
- Basic calculations
- Simplified inputs
- Clear explanations

### Medium 🟡
- Multi-step calculations
- Code compliance checks
- Professional outputs

### Advanced 🔴
- Complex analysis
- Multiple design codes
- Research-grade accuracy

---

## ⚡ KEYBOARD SHORTCUTS

- `Ctrl + Enter` - Calculate (when in input field)
- `Ctrl + R` - Generate Report
- `Ctrl + P` - Print Report
- `Esc` - Close modals

---

## 🌐 BROWSER COMPATIBILITY

✓ Chrome 90+  
✓ Firefox 88+  
✓ Safari 14+  
✓ Edge 90+  

---

## 📱 MOBILE USE

- Optimized for tablets (10"+ recommended)
- Portrait/landscape support
- Touch-friendly interface
- Field engineering ready

---

*Quick Reference v1.0 | EngiSuite Professional*
