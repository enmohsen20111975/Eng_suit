# EngiSuite - Quick Reference Card

## 🎯 50 CALCULATORS AT YOUR FINGERTIPS

---

## ⚡ ELECTRICAL (20)

### Power & Distribution
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Load Calculation | Current sizing | Power, Voltage, PF |
| Cable Sizing | Cable selection | Current, Length, Method |
| Transformer Sizing | Transformer selection | Load, Voltage |
| Generator Sizing | DG set selection | Running, Starting Load |
| Voltage Drop | Compliance check | Current, Length, Size |

### Protection & Safety
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Short Circuit | Fault analysis | Voltage, kVA, Impedance |
| Busbar Sizing | Busbar selection | Current, Material |
| Motor Starting | Voltage dip | Motor kW, Method |
| Switchgear | Breaker selection | Current, Fault Level |
| Grounding Grid | Safety design | Soil, Fault Current |

### Specialized
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| UPS Sizing | Battery backup | Load, Runtime |
| Solar PV | Solar system | Daily Load, Sun Hours |
| Lighting Design | Fixture count | Area, Lux Level |
| Harmonic Analysis | THD check | Fundamental, Harmonics |
| Emergency Lighting | Life safety | Area, Exit Distance |
| Fire Alarm Cable | Loop design | Length, Devices |
| Cable Tray | Tray selection | Cables, Diameter |
| Earthing Conductor | Earth wire | Fault Current, Time |
| Diversity Factor | Demand calc | Multiple Loads |
| Power Factor | Capacitor bank | Power, Current PF, Target |

---

## ⚙️ MECHANICAL (15)

### HVAC Design
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| HVAC Load | Cooling/heating load | Area, Height, Occupants |
| Chiller Selection | Chiller sizing | Cooling Load, Type |
| Cooling Tower | CT sizing | Heat Rejection, Wet Bulb |
| AHU Selection | AHU sizing | Airflow, Temperatures |
| Boiler Sizing | Boiler selection | Heating Load, Fuel |

### Fluid Systems
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Pump Sizing | Pump selection | Flow Rate, Head |
| Pipe Sizing | Pipe diameter | Flow Rate, Velocity |
| Duct Sizing | Duct size | Airflow, Velocity |
| Fan Selection | Fan sizing | Airflow, Static Pressure |
| Compressor Sizing | Air compressor | CFM, Pressures |

### Thermal & Controls
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Heat Transfer | Heat loss/gain | Area, ΔT, U-Value |
| Refrigeration | Cold room | Volume, Temperatures |
| Psychrometric | Air properties | Dry Bulb, RH |
| Steam System | Steam design | Steam Load, Pressure |
| BMS Point Count | BMS sizing | Floors, Equipment |

---

## 🏗️ CIVIL (15)

### Quantity Estimation
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Concrete Volume | Concrete quantity | Length, Width, Depth |
| Steel Weight | Rebar weight | Diameter, Length, Qty |
| Earthwork Volume | Cut/fill volume | Dimensions, Depths |
| Bar Bending Schedule | Cutting length | Member, Dia, Length |

### Structural Analysis
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Beam Load | Beam analysis | Load, Span |
| Column Design | Column sizing | Axial Load, Grade |
| Slab Design | Slab thickness | Span, Loads |
| Cantilever Beam | Cantilever analysis | Load, Distance |
| Deflection Check | Deflection limits | Span, Deflection |

### Foundation Design
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Foundation Area | Footing size | Load, Bearing Capacity |
| Pile Foundation | Pile design | Load, Soil Capacity |
| Retaining Wall | Earth pressure | Height, Soil Properties |

### Load Analysis
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Seismic Load | Earthquake design | Weight, Zone |
| Wind Load | Wind pressure | Height, Wind Speed |

### Water Structures
| Calculator | Use Case | Key Inputs |
|------------|----------|------------|
| Water Tank Design | Tank sizing | Capacity, Shape |

---

## 🔢 QUICK FORMULAS

### Electrical
```
Current (3-phase) = Power / (√3 × Voltage × PF)
Cable Size = Current / Current Capacity
Voltage Drop % = (Vd / V) × 100
Power Factor = kW / kVA
Short Circuit = (kVA × 1000) / (√3 × V × Z%)
```

### Mechanical
```
Cooling Tons = BTU / 12000
Pump Power = (Q × H × ρ × g) / (3600 × η)
Pipe Area = Flow / Velocity
Fan Power = (Q × P) / (3600 × η)
Heat Transfer = U × A × ΔT
```

### Civil
```
Steel Weight = D² × L × 0.00617 kg
Moment (Simple) = (w × L²) / 8
Base Shear = (Z × I × Sa / R) × W
Ka = (1 - sin φ) / (1 + sin φ)
Pile Capacity = End Bearing + Skin Friction
```

---

## 📋 STANDARD VALUES

### Electrical
- **Voltage:** 230V (1-ph), 400V (3-ph), 11kV, 33kV
- **Power Factor:** 0.8-0.9 (typical)
- **Cable Derating:** 0.8-1.0
- **Voltage Drop:** Max 5% power, 3% lighting

### Mechanical
- **Air Velocity:** 10-15 m/s (ducts)
- **Water Velocity:** 1-3 m/s (pipes)
- **Pump Efficiency:** 70-85%
- **Fan Efficiency:** 65-75%
- **Chiller COP:** 3.5-6.0

### Civil
- **Concrete Grade:** M20, M25, M30
- **Steel Grade:** Fe415, Fe500
- **Soil Density:** 18-20 kN/m³
- **Safety Factor:** 1.5-2.5

---

## 🎨 USER INTERFACE TIPS

### Navigation
1. **Home** → Shows all modules
2. **Module Click** → Shows calculators
3. **Calculator Click** → Shows form
4. **Breadcrumb** → Quick navigation back

### Features
- **🌙 Dark Mode** - Toggle top-right
- **🌍 Language** - Select language/country
- **🤖 AI Help** - Ask Gemini AI (needs API key)
- **💾 Auto-Save** - Settings saved automatically

### Keyboard Shortcuts
- **Tab** - Move between fields
- **Enter** - Submit form
- **Ctrl+F5** - Hard refresh
- **F12** - Open developer tools

---

## ⚠️ COMMON MISTAKES

### Electrical
- ❌ Forgetting voltage level (230V vs 400V)
- ❌ Not applying derating factors
- ❌ Mixing 1-phase and 3-phase formulas
- ✅ Always check voltage drop compliance

### Mechanical
- ❌ Wrong units (CFM vs m³/h)
- ❌ Forgetting altitude correction
- ❌ Not including safety factors
- ✅ Verify efficiency assumptions

### Civil
- ❌ Missing live load + dead load
- ❌ Wrong concrete grade selection
- ❌ Forgetting wastage factor
- ✅ Always apply proper safety factors

---

## 📱 MOBILE TIPS

### Best Practices
- Rotate to landscape for better view
- Use zoom for small text
- Forms auto-adapt to screen size
- Results scroll independently

### Offline Use
- ✅ All calculators work offline
- ❌ AI assistant needs internet
- ✅ Settings saved locally
- ✅ Previous results cached

---

## 🔧 TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Calculator not working | Check all required fields filled |
| Wrong results | Verify input units match |
| Page not loading | Clear cache (Ctrl+F5) |
| AI not responding | Check API key entered |
| Dark mode stuck | Clear localStorage |

---

## 📊 ENGINEERING STANDARDS

### Compliance
- **IEC 60364** - Electrical installations
- **IEEE 519** - Harmonic limits
- **NFPA 101** - Life safety
- **IS 1893** - Seismic design
- **IS 875** - Wind/dead loads
- **ASHRAE** - HVAC standards

### Safety Factors
- **Electrical:** 1.25x (NEC), 1.5x breaking capacity
- **Mechanical:** 1.15-1.2x motor sizing
- **Civil:** 1.5-2.5x foundation, 3.0x seismic

---

## 💡 PRO TIPS

### Electrical Engineers
1. Always size cables for future expansion (+20%)
2. Check short circuit at multiple points
3. Use diversity factor for large buildings
4. Consider harmonics for IT loads
5. Document voltage drop calculations

### Mechanical Engineers
1. Add 10-15% to HVAC loads for safety
2. Select pumps at 80-85% BEP
3. Check system effects for fans
4. Use psychrometric for humidity control
5. Size BMS for 20% future growth

### Civil Engineers
1. Apply load combinations correctly
2. Check both strength and serviceability
3. Verify deflection limits
4. Use appropriate soil parameters
5. Consider construction tolerances

---

## 📞 SUPPORT

### Built-in Help
- Hover over fields for tooltips
- Click "?" icons for explanations
- Use AI assistant for guidance

### Documentation
- `REQUIREMENTS.md` - Full specifications
- `DEPLOYMENT_GUIDE.md` - Setup instructions
- `MAJOR_UPDATE.md` - Feature list

---

## 🎯 EFFICIENCY TIPS

### Speed Up Workflow
1. Bookmark frequently used calculators
2. Use browser autofill for common values
3. Keep standards document handy
4. Save results as PDF (Ctrl+P)
5. Use multiple browser tabs for comparison

### Accuracy
1. Double-check input units
2. Verify results against rules of thumb
3. Cross-check with manual calculations
4. Review standards compliance
5. Document assumptions

---

**Quick Reference v2.0**
**50 Calculators | 3 Disciplines | Production Ready**
**Your Complete Engineering Calculation Suite** 🚀
