import { useState, useEffect } from "react";

// ─── TRANSLATIONS ───────────────────────────────────────────────────────────
const T = {
  en: {
    appName: "CEMS — Construction Equipment Management",
    tagline: "Subcontractor Portal",
    dashboard: "Dashboard",
    sites: "My Sites",
    equipment: "Equipment",
    operators: "Operators",
    alerts: "Alerts",
    reports: "Reports",
    imports: "Import / Export",
    odooEval: "Odoo Evaluation",
    totalEquipment: "Total Equipment",
    active: "Active",
    idle: "Idle",
    maintenance: "Under Maintenance",
    stolen: "Theft Alerts",
    siteOverview: "Site Overview",
    equipmentList: "Equipment List",
    lastSeen: "Last Seen",
    operator: "Operator",
    fuelLevel: "Fuel Level",
    status: "Status",
    location: "Location",
    hoursToday: "Hours Today",
    contractor: "Main Contractor",
    project: "Project / NH",
    allSites: "All Sites",
    alerts_title: "Live Alerts",
    alert_theft: "Unauthorized Movement",
    alert_idle: "Idle > 3 Hours",
    alert_fuel: "Low Fuel",
    alert_maint: "Maintenance Due",
    custodyTransfer: "Custody Transfer",
    handover: "Handover",
    importData: "Import Data",
    exportData: "Export Data",
    odooTitle: "Odoo ERP — Fit-Gap Analysis for CEMS",
    odooGood: "Odoo Covers Well",
    odooGap: "Gaps / Custom Needed",
    odooCost: "Cost Estimate",
    switchLang: "हिंदी में देखें",
    greeting: "Good Morning",
    companyName: "Bharat Infrastructure Pvt. Ltd.",
    companyType: "SME Sub-Contractor",
    parentContractors: "Working Under:",
  },
  hi: {
    appName: "CEMS — निर्माण उपकरण प्रबंधन",
    tagline: "उपठेकेदार पोर्टल",
    dashboard: "डैशबोर्ड",
    sites: "मेरी साइटें",
    equipment: "उपकरण",
    operators: "ऑपरेटर",
    alerts: "अलर्ट",
    reports: "रिपोर्ट",
    imports: "आयात / निर्यात",
    odooEval: "ओडू मूल्यांकन",
    totalEquipment: "कुल उपकरण",
    active: "सक्रिय",
    idle: "निष्क्रिय",
    maintenance: "रखरखाव में",
    stolen: "चोरी अलर्ट",
    siteOverview: "साइट अवलोकन",
    equipmentList: "उपकरण सूची",
    lastSeen: "अंतिम बार देखा",
    operator: "ऑपरेटर",
    fuelLevel: "ईंधन स्तर",
    status: "स्थिति",
    location: "स्थान",
    hoursToday: "आज के घंटे",
    contractor: "मुख्य ठेकेदार",
    project: "परियोजना / NH",
    allSites: "सभी साइटें",
    alerts_title: "लाइव अलर्ट",
    alert_theft: "अनधिकृत आवाजाही",
    alert_idle: "3 घंटे से निष्क्रिय",
    alert_fuel: "कम ईंधन",
    alert_maint: "रखरखाव देय",
    custodyTransfer: "संरक्षकता हस्तांतरण",
    handover: "हैंडओवर",
    importData: "डेटा आयात",
    exportData: "डेटा निर्यात",
    odooTitle: "ओडू ईआरपी — CEMS के लिए फिट-गैप विश्लेषण",
    odooGood: "ओडू अच्छी तरह कवर करता है",
    odooGap: "अंतराल / कस्टम जरूरी",
    odooCost: "लागत अनुमान",
    switchLang: "View in English",
    greeting: "सुप्रभात",
    companyName: "भारत इन्फ्रास्ट्रक्चर प्रा. लि.",
    companyType: "एसएमई उप-ठेकेदार",
    parentContractors: "कार्यरत:",
  },
};

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const sites = [
  {
    id: "S001",
    name: "NH-48 Delhi–Gurugram Elevated",
    nameHi: "NH-48 दिल्ली-गुरुग्राम एलिवेटेड",
    location: "Rajokri Flyover, New Delhi",
    locationHi: "राजोकरी फ्लाईओवर, नई दिल्ली",
    contractor: "L&T Construction",
    project: "NH-48 Package 7 | NHAI",
    state: "Delhi / Haryana",
    lat: 28.5562, lng: 77.1000,
    equipment: 14, active: 9, idle: 3, maint: 2,
    progress: 67,
    value: "₹48 Cr",
    startDate: "Mar 2023",
    endDate: "Dec 2025",
    status: "on-track",
    statusHi: "समय पर",
  },
  {
    id: "S002",
    name: "NH-72A Haridwar–Dehradun Bypass",
    nameHi: "NH-72A हरिद्वार-देहरादून बाईपास",
    location: "Doiwala, Dehradun, Uttarakhand",
    locationHi: "दोईवाला, देहरादून, उत्तराखंड",
    contractor: "Adani Road Transport Ltd",
    project: "NH-72A Pkg 3 | NHAI",
    state: "Uttarakhand",
    lat: 30.1290, lng: 78.0322,
    equipment: 11, active: 6, idle: 4, maint: 1,
    progress: 41,
    value: "₹32 Cr",
    startDate: "Sep 2023",
    endDate: "Mar 2026",
    status: "delayed",
    statusHi: "विलंबित",
  },
  {
    id: "S003",
    name: "Delhi–Meerut Expressway Pkg 9",
    nameHi: "दिल्ली-मेरठ एक्सप्रेसवे पैकेज 9",
    location: "Ghaziabad, Uttar Pradesh",
    locationHi: "गाजियाबाद, उत्तर प्रदेश",
    contractor: "HCC Ltd",
    project: "Delhi-Meerut RRTS | NCRTC",
    state: "Uttar Pradesh",
    lat: 28.6692, lng: 77.4538,
    equipment: 9, active: 7, idle: 1, maint: 1,
    progress: 85,
    value: "₹27 Cr",
    startDate: "Jan 2022",
    endDate: "Aug 2025",
    status: "on-track",
    statusHi: "समय पर",
  },
];

const equipment = [
  { id: "E001", type: "Motor Grader", make: "CAT 140M", site: "S001", operator: "Rajesh Kumar", fuel: 72, status: "active", hours: 6.5, gps: "28.5562, 77.1001", lastSeen: "2 min ago", lastSeenHi: "2 मिनट पहले", tag: "GPS" },
  { id: "E002", type: "Vibratory Roller", make: "DYNAPAC CA 250", site: "S001", operator: "Suresh Singh", fuel: 48, status: "active", hours: 5.0, gps: "28.5558, 77.0998", lastSeen: "5 min ago", lastSeenHi: "5 मिनट पहले", tag: "GPS" },
  { id: "E003", type: "Excavator", make: "JCB 220LC", site: "S001", operator: "Mohan Lal", fuel: 23, status: "idle", hours: 1.5, gps: "28.5560, 77.1010", lastSeen: "35 min ago", lastSeenHi: "35 मिनट पहले", tag: "GPS" },
  { id: "E004", type: "Concrete Mixer", make: "Ajax Fiori 500", site: "S001", operator: "Unassigned", fuel: 85, status: "maintenance", hours: 0, gps: "28.5550, 77.0990", lastSeen: "2 hr ago", lastSeenHi: "2 घंटे पहले", tag: "RFID" },
  { id: "E005", type: "Tipper Truck", make: "Tata Prima 2523", site: "S002", operator: "Vikram Negi", fuel: 61, status: "active", hours: 7.2, gps: "30.1288, 78.0320", lastSeen: "1 min ago", lastSeenHi: "1 मिनट पहले", tag: "GPS" },
  { id: "E006", type: "Compactor", make: "Wirtgen Hamm HD+90", site: "S002", operator: "Deepak Rawat", fuel: 15, status: "idle", hours: 2.1, gps: "30.1292, 78.0330", lastSeen: "1.5 hr ago", lastSeenHi: "1.5 घंटे पहले", tag: "GPS" },
  { id: "E007", type: "Tower Crane", make: "Liebherr EC-H 10", site: "S003", operator: "Anil Sharma", fuel: 90, status: "active", hours: 8.0, gps: "28.6690, 77.4540", lastSeen: "Just now", lastSeenHi: "अभी-अभी", tag: "GPS" },
  { id: "E008", type: "Concrete Pump", make: "Putzmeister BSF 47", site: "S003", operator: "Ravi Pandey", fuel: 55, status: "active", hours: 5.5, gps: "28.6695, 77.4535", lastSeen: "8 min ago", lastSeenHi: "8 मिनट पहले", tag: "GPS" },
];

const alerts = [
  { id: "A001", type: "theft", site: "S002", asset: "Compactor HD+90 (E006)", time: "09:45 AM", desc: "Moved 400m beyond geofence boundary", descHi: "जियोफेंस सीमा से 400मी बाहर गई", severity: "critical" },
  { id: "A002", type: "idle", site: "S001", asset: "Excavator JCB 220LC (E003)", time: "08:20 AM", desc: "Idle for 3.5 hours — fuel burning", descHi: "3.5 घंटे से निष्क्रिय — ईंधन बर्बाद", severity: "high" },
  { id: "A003", type: "fuel", site: "S002", asset: "Compactor HD+90 (E006)", time: "07:10 AM", desc: "Fuel below 15% — refuel required", descHi: "ईंधन 15% से कम — रीफिल जरूरी", severity: "high" },
  { id: "A004", type: "maintenance", site: "S001", asset: "Concrete Mixer Ajax (E004)", time: "Yesterday", desc: "Service due: 450 engine hours exceeded", descHi: "सर्विस देय: 450 इंजन घंटे पूरे", severity: "medium" },
];

const odooAnalysis = [
  { module: "Asset Management", fit: 70, notes: "Covers asset register, depreciation. Missing: GPS-linked status, real-time utilization", notesHi: "एसेट रजिस्टर ठीक है। रियल-टाइम GPS लिंक नहीं है।", custom: "GPS integration module needed" },
  { module: "Fleet Management", fit: 55, notes: "Vehicle tracking UI exists but no IoT sensor integration or geofencing", notesHi: "वाहन ट्रैकिंग UI है, IoT नहीं", custom: "Custom IoT bridge + geofence engine" },
  { module: "Project Management", fit: 85, notes: "Excellent multi-project, milestone tracking. Works well for site progress", notesHi: "मल्टी-प्रोजेक्ट और माइलस्टोन ट्रैकिंग अच्छा है", custom: "Minor config only" },
  { module: "HR & Operators", fit: 80, notes: "Shift management, attendance, payroll. Needs field app adaptation", notesHi: "शिफ्ट और हाजिरी अच्छा, फील्ड ऐप चाहिए", custom: "Mobile offline adaptation" },
  { module: "Fuel Management", fit: 30, notes: "Only manual fuel logs. No sensor integration, no leakage detection", notesHi: "मैनुअल लॉग ही है, सेंसर नहीं", custom: "Full custom fuel module" },
  { module: "Alerts & Geofencing", fit: 10, notes: "Not available natively. Requires full custom development", notesHi: "यह सुविधा ओडू में नहीं है", custom: "Full custom — Kafka + PostGIS" },
  { module: "Audit & Compliance", fit: 75, notes: "Document management and approval workflows are strong", notesHi: "दस्तावेज प्रबंधन अच्छा है", custom: "NHAI compliance templates" },
  { module: "Import / Export", fit: 90, notes: "Excel/CSV import, REST API, EDI support — very good", notesHi: "Excel/CSV और API सपोर्ट बहुत अच्छा", custom: "Standard config" },
];

// ─── UTILITIES ──────────────────────────────────────────────────────────────
const getFuelColor = (pct) => pct < 20 ? "#FF4444" : pct < 40 ? "#FF9800" : "#4CAF50";
const getStatusColor = (s) => s === "active" ? "#4CAF50" : s === "idle" ? "#FF9800" : "#FF4444";
const getStatusBg = (s) => s === "active" ? "#0D2818" : s === "idle" ? "#2A1800" : "#2A0000";
const getAlertColor = (t) => t === "theft" ? "#FF4444" : t === "idle" ? "#FF9800" : t === "fuel" ? "#FF6B35" : "#888";
const getFitColor = (pct) => pct >= 75 ? "#4CAF50" : pct >= 40 ? "#FF9800" : "#FF4444";

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

const StatCard = ({ label, value, sub, color }) => (
  <div style={{
    background: "#12141A",
    border: `1px solid ${color}33`,
    borderTop: `3px solid ${color}`,
    padding: "20px",
    flex: 1,
    minWidth: "120px",
  }}>
    <div style={{ fontSize: "28px", fontWeight: "900", color, fontFamily: "'Rajdhani', sans-serif" }}>{value}</div>
    <div style={{ fontSize: "11px", color: "#888", marginTop: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</div>
    {sub && <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>{sub}</div>}
  </div>
);

const FuelBar = ({ pct }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
    <div style={{ flex: 1, background: "#222", height: "6px", borderRadius: "3px" }}>
      <div style={{ width: `${pct}%`, background: getFuelColor(pct), height: "100%", borderRadius: "3px", transition: "width 0.5s" }} />
    </div>
    <span style={{ fontSize: "11px", color: getFuelColor(pct), width: "30px", textAlign: "right" }}>{pct}%</span>
  </div>
);

const ProgressBar = ({ pct, color = "#FF6B35" }) => (
  <div style={{ background: "#222", height: "8px", borderRadius: "4px", overflow: "hidden" }}>
    <div style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, ${color}88)`, height: "100%", borderRadius: "4px" }} />
  </div>
);

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const [nav, setNav] = useState("dashboard");
  const [selectedSite, setSelectedSite] = useState("all");
  const [showTransfer, setShowTransfer] = useState(false);
  const [transferEq, setTransferEq] = useState(null);
  const [animIn, setAnimIn] = useState(true);

  const t = T[lang];

  const toggleLang = () => {
    setAnimIn(false);
    setTimeout(() => { setLang(l => l === "en" ? "hi" : "en"); setAnimIn(true); }, 150);
  };

  const filteredEquipment = selectedSite === "all" ? equipment : equipment.filter(e => e.site === selectedSite);
  const totalEquip = sites.reduce((a, s) => a + s.equipment, 0);
  const totalActive = sites.reduce((a, s) => a + s.active, 0);
  const totalIdle = sites.reduce((a, s) => a + s.idle, 0);
  const totalMaint = sites.reduce((a, s) => a + s.maint, 0);

  const sideNavItems = [
    { key: "dashboard", label: t.dashboard, icon: "⬛" },
    { key: "sites", label: t.sites, icon: "📍" },
    { key: "equipment", label: t.equipment, icon: "🚜" },
    { key: "alerts", label: t.alerts, icon: "🔔", badge: alerts.filter(a => a.severity === "critical").length },
    { key: "reports", label: t.reports, icon: "📊" },
    { key: "imports", label: t.imports, icon: "↕️" },
    { key: "odooEval", label: t.odooEval, icon: "🔩" },
  ];

  return (
    <div style={{
      fontFamily: lang === "hi" ? "'Noto Sans Devanagari', 'Rajdhani', sans-serif" : "'Rajdhani', 'Segoe UI', sans-serif",
      background: "#0C0D12",
      minHeight: "100vh",
      color: "#E2E4EC",
      display: "flex",
      flexDirection: "column",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet" />

      {/* TOP BAR */}
      <div style={{
        background: "#0A0B10",
        borderBottom: "2px solid #FF6B35",
        padding: "0 24px",
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ background: "#FF6B35", color: "#0A0B10", fontWeight: "900", fontSize: "13px", padding: "4px 10px", letterSpacing: "0.1em" }}>CEMS</div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "700", letterSpacing: "0.05em", lineHeight: 1 }}>{t.appName}</div>
            <div style={{ fontSize: "10px", color: "#FF6B35", letterSpacing: "0.12em" }}>{t.tagline}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "13px", fontWeight: "700" }}>{t.companyName}</div>
            <div style={{ fontSize: "10px", color: "#888" }}>{t.companyType} | {t.parentContractors} <span style={{ color: "#FF6B35" }}>L&T, Adani, HCC</span></div>
          </div>
          <button onClick={toggleLang} style={{
            background: "#1A1D26",
            border: "1px solid #FF6B35",
            color: "#FF6B35",
            padding: "6px 14px",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: "700",
            letterSpacing: "0.06em",
            fontFamily: "inherit",
          }}>{t.switchLang}</button>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        {/* SIDEBAR */}
        <div style={{ width: "200px", minWidth: "200px", background: "#0A0B10", borderRight: "1px solid #1A1D26", padding: "16px 0" }}>
          {sideNavItems.map(item => (
            <button key={item.key} onClick={() => setNav(item.key)} style={{
              display: "flex", alignItems: "center", gap: "10px",
              width: "100%", padding: "12px 20px",
              background: nav === item.key ? "#161820" : "transparent",
              borderLeft: nav === item.key ? "3px solid #FF6B35" : "3px solid transparent",
              border: "none", color: nav === item.key ? "#E2E4EC" : "#666",
              cursor: "pointer", fontSize: "13px", fontFamily: "inherit",
              fontWeight: nav === item.key ? "700" : "400",
              letterSpacing: "0.04em", textAlign: "left",
            }}>
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: "#FF4444", color: "white", borderRadius: "10px", padding: "1px 6px", fontSize: "10px", fontWeight: "900" }}>{item.badge}</span>}
            </button>
          ))}

          <div style={{ margin: "24px 16px 8px", borderTop: "1px solid #1A1D26", paddingTop: "16px" }}>
            <div style={{ fontSize: "10px", color: "#444", letterSpacing: "0.08em", marginBottom: "8px" }}>LIVE STATUS</div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4CAF50", boxShadow: "0 0 6px #4CAF50" }} />
              <span style={{ fontSize: "11px", color: "#888" }}>3 Sites Online</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#FF4444", animation: "pulse 1s infinite" }} />
              <span style={{ fontSize: "11px", color: "#888" }}>1 Critical Alert</span>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div style={{ flex: 1, padding: "24px", overflowY: "auto", opacity: animIn ? 1 : 0, transition: "opacity 0.15s" }}>

          {/* ── DASHBOARD ── */}
          {nav === "dashboard" && (
            <div>
              <div style={{ marginBottom: "24px" }}>
                <div style={{ fontSize: "22px", fontWeight: "900", letterSpacing: "0.04em" }}>{t.greeting}, Ramesh Gupta 👷</div>
                <div style={{ fontSize: "12px", color: "#888", marginTop: "2px" }}>Sunday, 01 March 2026 | 3 Active Sites | NH-48, NH-72A, Delhi-Meerut</div>
              </div>

              {/* STAT CARDS */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
                <StatCard label={t.totalEquipment} value={totalEquip} sub="Across 3 sites" color="#FF6B35" />
                <StatCard label={t.active} value={totalActive} sub="Running now" color="#4CAF50" />
                <StatCard label={t.idle} value={totalIdle} sub="Cost: ₹18K/hr" color="#FF9800" />
                <StatCard label={t.maintenance} value={totalMaint} sub="2 overdue" color="#888" />
                <StatCard label={t.stolen} value="1" sub="NH-72A site" color="#FF4444" />
              </div>

              {/* SITE CARDS */}
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#888", letterSpacing: "0.1em", marginBottom: "12px", textTransform: "uppercase" }}>{t.siteOverview}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px", marginBottom: "28px" }}>
                {sites.map(s => (
                  <div key={s.id} onClick={() => { setSelectedSite(s.id); setNav("equipment"); }} style={{
                    background: "#12141A",
                    border: "1px solid #1E2028",
                    borderTop: `3px solid ${s.status === "on-track" ? "#4CAF50" : "#FF4444"}`,
                    padding: "20px", cursor: "pointer",
                    transition: "border-color 0.2s, transform 0.1s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#FF6B35"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#1E2028"}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                      <div>
                        <div style={{ fontWeight: "700", fontSize: "15px", lineHeight: 1.2 }}>{lang === "hi" ? s.nameHi : s.name}</div>
                        <div style={{ fontSize: "11px", color: "#888", marginTop: "4px" }}>{lang === "hi" ? s.locationHi : s.location}</div>
                      </div>
                      <div style={{
                        background: s.status === "on-track" ? "#0D2818" : "#2A0000",
                        color: s.status === "on-track" ? "#4CAF50" : "#FF4444",
                        fontSize: "10px", fontWeight: "700", padding: "3px 8px", letterSpacing: "0.06em",
                      }}>{lang === "hi" ? s.statusHi : s.status.toUpperCase()}</div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "14px", fontSize: "12px" }}>
                      <div><span style={{ color: "#666" }}>{t.contractor}: </span><span style={{ color: "#FF6B35", fontWeight: "600" }}>{s.contractor}</span></div>
                      <div><span style={{ color: "#666" }}>{t.project}: </span><span>{s.project}</span></div>
                      <div><span style={{ color: "#666" }}>Value: </span><span style={{ fontWeight: "700" }}>{s.value}</span></div>
                      <div><span style={{ color: "#666" }}>Equipment: </span><span style={{ fontWeight: "700" }}>{s.equipment}</span></div>
                    </div>

                    <div style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
                      <span style={{ color: "#888" }}>Progress</span>
                      <span style={{ fontWeight: "700" }}>{s.progress}%</span>
                    </div>
                    <ProgressBar pct={s.progress} color={s.status === "on-track" ? "#4CAF50" : "#FF4444"} />

                    <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                      {[["🟢", s.active, t.active], ["🟠", s.idle, t.idle], ["🔴", s.maint, t.maintenance]].map(([dot, count, label]) => (
                        <div key={label} style={{ fontSize: "11px", color: "#888" }}>{dot} {count} {label}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* RECENT ALERTS PREVIEW */}
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#888", letterSpacing: "0.1em", marginBottom: "12px", textTransform: "uppercase" }}>{t.alerts_title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {alerts.slice(0, 3).map(a => (
                  <div key={a.id} style={{
                    background: "#12141A", border: "1px solid #1E2028",
                    borderLeft: `4px solid ${getAlertColor(a.type)}`,
                    padding: "12px 16px", display: "flex", alignItems: "center", gap: "16px",
                  }}>
                    <div style={{ fontSize: "20px" }}>{a.type === "theft" ? "🚨" : a.type === "idle" ? "⏰" : a.type === "fuel" ? "⛽" : "🔧"}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: "700" }}>{a.asset}</div>
                      <div style={{ fontSize: "12px", color: "#888" }}>{lang === "hi" ? a.descHi : a.desc}</div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#555" }}>{a.time}</div>
                    <div style={{
                      background: getAlertColor(a.type) + "22", color: getAlertColor(a.type),
                      fontSize: "10px", fontWeight: "700", padding: "3px 8px", letterSpacing: "0.06em",
                    }}>{a.severity.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── EQUIPMENT ── */}
          {nav === "equipment" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "900" }}>{t.equipment}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{filteredEquipment.length} assets shown</div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["all", ...sites.map(s => s.id)].map(sid => (
                    <button key={sid} onClick={() => setSelectedSite(sid)} style={{
                      background: selectedSite === sid ? "#FF6B35" : "#1A1D26",
                      color: selectedSite === sid ? "#0A0B10" : "#888",
                      border: "none", padding: "6px 14px", cursor: "pointer",
                      fontSize: "11px", fontWeight: "700", fontFamily: "inherit", letterSpacing: "0.06em",
                    }}>
                      {sid === "all" ? t.allSites : sites.find(s => s.id === sid)?.name.split(" ").slice(0, 2).join(" ")}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ background: "#12141A", border: "1px solid #1E2028", overflow: "hidden" }}>
                <div style={{
                  display: "grid", gridTemplateColumns: "60px 1fr 120px 100px 1fr 90px 80px 80px",
                  background: "#0A0B10", padding: "10px 16px",
                  fontSize: "10px", color: "#666", letterSpacing: "0.1em", textTransform: "uppercase", gap: "12px",
                }}>
                  <div>ID</div><div>{t.equipment}</div><div>{t.operator}</div><div>Tag</div><div>{t.fuelLevel}</div><div>{t.hoursToday}</div><div>{t.status}</div><div>{t.lastSeen}</div>
                </div>
                {filteredEquipment.map((eq, i) => (
                  <div key={eq.id} style={{
                    display: "grid", gridTemplateColumns: "60px 1fr 120px 100px 1fr 90px 80px 80px",
                    padding: "14px 16px", gap: "12px", alignItems: "center",
                    borderTop: i > 0 ? "1px solid #1A1D26" : "none",
                    background: i % 2 === 0 ? "#12141A" : "#0F1015",
                    fontSize: "13px",
                  }}>
                    <div style={{ fontSize: "11px", color: "#555", fontWeight: "700" }}>{eq.id}</div>
                    <div>
                      <div style={{ fontWeight: "700" }}>{eq.type}</div>
                      <div style={{ fontSize: "11px", color: "#888" }}>{eq.make}</div>
                    </div>
                    <div style={{ fontSize: "12px", color: "#CCC" }}>{eq.operator}</div>
                    <div>
                      <span style={{ background: eq.tag === "GPS" ? "#004E8933" : "#2A180033", color: eq.tag === "GPS" ? "#64B5F6" : "#FF9800", fontSize: "10px", padding: "2px 6px", fontWeight: "700" }}>{eq.tag}</span>
                    </div>
                    <FuelBar pct={eq.fuel} />
                    <div style={{ fontWeight: "700", color: "#CCC" }}>{eq.hours}h</div>
                    <div>
                      <span style={{ background: getStatusBg(eq.status), color: getStatusColor(eq.status), fontSize: "10px", padding: "3px 8px", fontWeight: "700", letterSpacing: "0.04em" }}>
                        {eq.status.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "#666" }}>{lang === "hi" ? eq.lastSeenHi : eq.lastSeen}</div>
                      <button onClick={() => { setTransferEq(eq); setShowTransfer(true); }} style={{
                        background: "transparent", border: "1px solid #333", color: "#888",
                        fontSize: "10px", padding: "2px 6px", cursor: "pointer", fontFamily: "inherit", marginTop: "3px",
                      }}>{t.handover}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ALERTS ── */}
          {nav === "alerts" && (
            <div>
              <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "20px" }}>{t.alerts_title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {alerts.map(a => {
                  const site = sites.find(s => s.id === a.site);
                  return (
                    <div key={a.id} style={{
                      background: "#12141A", border: "1px solid #1E2028",
                      borderLeft: `5px solid ${getAlertColor(a.type)}`,
                      padding: "20px 24px",
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                          <div style={{ fontSize: "32px" }}>{a.type === "theft" ? "🚨" : a.type === "idle" ? "⏰" : a.type === "fuel" ? "⛽" : "🔧"}</div>
                          <div>
                            <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "4px" }}>{a.asset}</div>
                            <div style={{ fontSize: "13px", color: "#AAA", marginBottom: "8px" }}>{lang === "hi" ? a.descHi : a.desc}</div>
                            <div style={{ fontSize: "12px", color: "#666" }}>
                              📍 {lang === "hi" ? site?.nameHi : site?.name} | ⏱ {a.time}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-end" }}>
                          <div style={{ background: getAlertColor(a.type) + "22", color: getAlertColor(a.type), fontSize: "11px", fontWeight: "700", padding: "4px 12px" }}>
                            {a.severity.toUpperCase()}
                          </div>
                          <button style={{ background: "#1A1D26", border: "1px solid #333", color: "#CCC", padding: "6px 12px", cursor: "pointer", fontSize: "12px", fontFamily: "inherit" }}>
                            Mark Resolved
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── IMPORT / EXPORT ── */}
          {nav === "imports" && (
            <div>
              <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "8px" }}>{t.imports}</div>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "24px" }}>Bulk operations with L&T, Adani, HCC contractor systems</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  { label: t.importData, icon: "📥", color: "#4CAF50", items: ["Import Equipment from Excel/CSV", "Import Site Assignments (NHAI format)", "Bulk Operator Onboarding", "Contractor Master Data Sync (L&T/Adani)", "NHAI BOQ Import"] },
                  { label: t.exportData, icon: "📤", color: "#FF6B35", items: ["Export Daily Utilization Report (PDF)", "Export to Excel for L&T Billing", "NHAI Compliance Report Export", "Odoo-Compatible CSV Export", "Asset Register PDF for Insurance"] },
                ].map(section => (
                  <div key={section.label} style={{ background: "#12141A", border: `1px solid ${section.color}33`, borderTop: `3px solid ${section.color}` }}>
                    <div style={{ padding: "16px 20px", borderBottom: "1px solid #1E2028", fontWeight: "700", fontSize: "15px" }}>
                      {section.icon} {section.label}
                    </div>
                    <div style={{ padding: "16px" }}>
                      {section.items.map(item => (
                        <div key={item} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1A1D26" }}>
                          <span style={{ fontSize: "13px", color: "#CCC" }}>{item}</span>
                          <button style={{ background: section.color + "22", color: section.color, border: `1px solid ${section.color}44`, padding: "5px 12px", fontSize: "11px", cursor: "pointer", fontFamily: "inherit", fontWeight: "700" }}>
                            {section.label === t.importData ? "Upload" : "Download"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#12141A", border: "1px solid #1E2028", marginTop: "20px", padding: "20px" }}>
                <div style={{ fontWeight: "700", marginBottom: "12px" }}>🔗 API Integrations</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                  {["L&T ERP Webhook", "Adani Project Portal API", "NHAI GeM Portal", "Tally Prime Export", "GST Portal (GSTIN sync)", "Insurance Portal"].map(api => (
                    <div key={api} style={{ background: "#0A0B10", border: "1px solid #222", padding: "12px 16px", fontSize: "12px", display: "flex", justifyContent: "space-between" }}>
                      <span>{api}</span>
                      <span style={{ color: "#4CAF50", fontSize: "10px" }}>READY</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── ODOO EVALUATION ── */}
          {nav === "odooEval" && (
            <div>
              <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "4px" }}>{t.odooTitle}</div>
              <div style={{ fontSize: "12px", color: "#888", marginBottom: "24px" }}>SME Sub-Contractor Perspective | Odoo Community v17 vs Custom CEMS vs Hybrid</div>

              {/* VERDICT BANNER */}
              <div style={{ background: "#12141A", border: "1px solid #FF9800", padding: "20px", marginBottom: "24px", display: "flex", gap: "20px" }}>
                <div style={{ fontSize: "40px" }}>⚖️</div>
                <div>
                  <div style={{ fontWeight: "900", fontSize: "16px", color: "#FF9800", marginBottom: "8px" }}>VERDICT: Hybrid Architecture Recommended</div>
                  <div style={{ fontSize: "13px", color: "#AAA", lineHeight: 1.7 }}>
                    Use <strong style={{ color: "#FF6B35" }}>Odoo Community (free)</strong> for Project Management, HR/Operators, Compliance & Audit, and Import/Export.
                    Build <strong style={{ color: "#4CAF50" }}>custom microservices</strong> for GPS/IoT tracking, Geofencing, Fuel Monitoring, and Real-time Alerts.
                    Connect via REST API. <strong>Total cost saving vs full custom: ~40%.</strong>
                  </div>
                </div>
              </div>

              {/* FIT-GAP TABLE */}
              <div style={{ background: "#12141A", border: "1px solid #1E2028", overflow: "hidden", marginBottom: "20px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "180px 80px 1fr 160px", background: "#0A0B10", padding: "10px 16px", fontSize: "10px", color: "#666", letterSpacing: "0.1em", textTransform: "uppercase", gap: "12px" }}>
                  <div>Module</div><div>Fit %</div><div>Notes</div><div>Custom Work</div>
                </div>
                {odooAnalysis.map((row, i) => (
                  <div key={row.module} style={{ display: "grid", gridTemplateColumns: "180px 80px 1fr 160px", padding: "14px 16px", gap: "12px", borderTop: "1px solid #1A1D26", background: i % 2 === 0 ? "#12141A" : "#0F1015", alignItems: "start" }}>
                    <div style={{ fontWeight: "700", fontSize: "13px" }}>{row.module}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span style={{ color: getFitColor(row.fit), fontWeight: "900", fontSize: "16px" }}>{row.fit}%</span>
                      <div style={{ background: "#222", height: "4px", borderRadius: "2px" }}>
                        <div style={{ width: `${row.fit}%`, background: getFitColor(row.fit), height: "100%", borderRadius: "2px" }} />
                      </div>
                    </div>
                    <div style={{ fontSize: "12px", color: "#AAA", lineHeight: 1.6 }}>{lang === "hi" ? row.notesHi : row.notes}</div>
                    <div style={{ fontSize: "11px", color: "#666", background: "#0A0B10", padding: "6px 10px" }}>{row.custom}</div>
                  </div>
                ))}
              </div>

              {/* COST COMPARISON */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                {[
                  { title: "Full Custom Build", cost: "₹80-120L", time: "12-18 months", pros: ["100% fit", "Full control", "No license fees"], cons: ["High upfront cost", "Long timeline", "Maintenance burden"], color: "#FF6B35" },
                  { title: "Odoo Only", cost: "₹30-50L", time: "6-9 months", pros: ["Fast deployment", "Low license cost", "Community modules"], cons: ["45% gap in IoT/GPS", "Customization limits", "No real-time tracking"], color: "#FF9800" },
                  { title: "Hybrid (Recommended)", cost: "₹50-70L", time: "9-12 months", pros: ["Best of both worlds", "Odoo for ERP modules", "Custom for IoT/GPS"], cons: ["Two systems to maintain", "Integration complexity"], color: "#4CAF50" },
                ].map(opt => (
                  <div key={opt.title} style={{ background: "#12141A", border: `1px solid ${opt.color}44`, borderTop: `3px solid ${opt.color}`, padding: "20px" }}>
                    <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "4px" }}>{opt.title}</div>
                    <div style={{ fontSize: "22px", fontWeight: "900", color: opt.color, marginBottom: "4px" }}>{opt.cost}</div>
                    <div style={{ fontSize: "11px", color: "#888", marginBottom: "14px" }}>⏱ {opt.time}</div>
                    {opt.pros.map(p => <div key={p} style={{ fontSize: "12px", color: "#4CAF50", marginBottom: "4px" }}>✓ {p}</div>)}
                    {opt.cons.map(c => <div key={c} style={{ fontSize: "12px", color: "#FF6B35", marginBottom: "4px" }}>✗ {c}</div>)}
                  </div>
                ))}
              </div>

              {/* FIGMA NOTE */}
              <div style={{ background: "#12141A", border: "1px solid #A259FF44", borderLeft: "4px solid #A259FF", padding: "16px 20px", marginTop: "20px" }}>
                <div style={{ fontWeight: "700", color: "#A259FF", marginBottom: "8px" }}>🎨 Figma Export Strategy</div>
                <div style={{ fontSize: "13px", color: "#AAA", lineHeight: 1.7 }}>
                  This React POC uses a structured component hierarchy suitable for Figma conversion. Recommended path: <br />
                  1. Export current JSX components → use <strong style={{ color: "#A259FF" }}>Anima or Builder.io</strong> plugin to convert React → Figma frames<br />
                  2. Alternatively, recreate as <strong style={{ color: "#A259FF" }}>Figma Design Tokens</strong> from CSS variables (colors, spacing) for a design system<br />
                  3. Each card component maps to a Figma Component with variants (active/idle/maintenance states)<br />
                  4. Typography: Rajdhani available on Google Fonts — install in Figma before import
                </div>
              </div>
            </div>
          )}

          {/* ── REPORTS ── */}
          {nav === "reports" && (
            <div>
              <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "20px" }}>{t.reports}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                {[
                  { title: "Daily Utilization", icon: "📈", desc: "Equipment hours, idle time, fuel consumed per site", color: "#FF6B35" },
                  { title: "Theft & Incident Log", icon: "🔒", desc: "All geofence breaches, unauthorized movements, FIR refs", color: "#FF4444" },
                  { title: "Fuel Consumption", icon: "⛽", desc: "Per machine fuel log, comparison vs expected", color: "#FF9800" },
                  { title: "Operator Productivity", icon: "👷", desc: "Shift hours, machine operated, safety score", color: "#4CAF50" },
                  { title: "L&T Billing Report", icon: "💼", desc: "Equipment deployed for L&T projects — invoice ready", color: "#64B5F6" },
                  { title: "NHAI Compliance", icon: "🏛️", desc: "Regulatory compliance checklist + document tracker", color: "#A259FF" },
                ].map(r => (
                  <div key={r.title} style={{ background: "#12141A", border: `1px solid ${r.color}33`, borderLeft: `4px solid ${r.color}`, padding: "20px", cursor: "pointer" }}>
                    <div style={{ fontSize: "28px", marginBottom: "10px" }}>{r.icon}</div>
                    <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "6px" }}>{r.title}</div>
                    <div style={{ fontSize: "12px", color: "#888", lineHeight: 1.6, marginBottom: "14px" }}>{r.desc}</div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button style={{ background: r.color + "22", color: r.color, border: "none", padding: "6px 14px", fontSize: "11px", cursor: "pointer", fontFamily: "inherit", fontWeight: "700" }}>View</button>
                      <button style={{ background: "#1A1D26", color: "#888", border: "none", padding: "6px 14px", fontSize: "11px", cursor: "pointer", fontFamily: "inherit" }}>PDF</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SITES ── */}
          {nav === "sites" && (
            <div>
              <div style={{ fontSize: "20px", fontWeight: "900", marginBottom: "20px" }}>{t.sites}</div>
              {sites.map(s => (
                <div key={s.id} style={{ background: "#12141A", border: "1px solid #1E2028", marginBottom: "16px", overflow: "hidden" }}>
                  <div style={{ background: s.status === "on-track" ? "#0D2818" : "#2A0000", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: "900", fontSize: "17px" }}>{lang === "hi" ? s.nameHi : s.name}</div>
                      <div style={{ fontSize: "12px", color: "#888", marginTop: "2px" }}>{lang === "hi" ? s.locationHi : s.location}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: s.status === "on-track" ? "#4CAF50" : "#FF4444", fontWeight: "700" }}>{lang === "hi" ? s.statusHi : s.status.toUpperCase()}</div>
                      <div style={{ fontSize: "11px", color: "#888" }}>ID: {s.id}</div>
                    </div>
                  </div>
                  <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", fontSize: "13px" }}>
                    <div><div style={{ color: "#888", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>{t.contractor}</div><div style={{ color: "#FF6B35", fontWeight: "700" }}>{s.contractor}</div></div>
                    <div><div style={{ color: "#888", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>Project</div><div style={{ fontWeight: "600" }}>{s.project}</div></div>
                    <div><div style={{ color: "#888", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>Value</div><div style={{ fontWeight: "700", fontSize: "16px" }}>{s.value}</div></div>
                    <div><div style={{ color: "#888", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>Timeline</div><div>{s.startDate} → {s.endDate}</div></div>
                  </div>
                  <div style={{ padding: "0 20px 20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "12px" }}>
                      <span style={{ color: "#888" }}>Construction Progress</span>
                      <span style={{ fontWeight: "700" }}>{s.progress}%</span>
                    </div>
                    <ProgressBar pct={s.progress} color={s.status === "on-track" ? "#4CAF50" : "#FF4444"} />
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* CUSTODY TRANSFER MODAL */}
      {showTransfer && transferEq && (
        <div style={{ position: "fixed", inset: 0, background: "#000000CC", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ background: "#12141A", border: "2px solid #FF6B35", padding: "32px", width: "460px", maxWidth: "90vw" }}>
            <div style={{ fontWeight: "900", fontSize: "18px", marginBottom: "4px" }}>{t.custodyTransfer}</div>
            <div style={{ fontSize: "12px", color: "#888", marginBottom: "24px" }}>Digital Handover Log — {transferEq.type} ({transferEq.id})</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "24px" }}>
              {[["Equipment", `${transferEq.type} — ${transferEq.make}`], ["Current Operator", transferEq.operator], ["Site", sites.find(s => s.id === transferEq.site)?.name], ["Fuel at Handover", `${transferEq.fuel}%`], ["Engine Hours", `${transferEq.hours}h today`]].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #1E2028", paddingBottom: "8px", fontSize: "13px" }}>
                  <span style={{ color: "#888" }}>{label}</span>
                  <span style={{ fontWeight: "700" }}>{value}</span>
                </div>
              ))}
              <div>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px" }}>Transfer To (Operator Name)</div>
                <div style={{ background: "#0A0B10", border: "1px solid #333", padding: "10px 14px", color: "#888", fontSize: "13px" }}>[ Select Operator — Dropdown ]</div>
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px" }}>Notes / Damage Remarks</div>
                <div style={{ background: "#0A0B10", border: "1px solid #333", padding: "10px 14px", color: "#555", fontSize: "13px", height: "60px" }}>[ Optional remarks ]</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={() => setShowTransfer(false)} style={{ background: "#FF6B35", color: "#0A0B10", border: "none", padding: "12px 24px", fontWeight: "900", cursor: "pointer", fontFamily: "inherit", fontSize: "14px", flex: 1 }}>
                ✓ Confirm Handover + Generate QR
              </button>
              <button onClick={() => setShowTransfer(false)} style={{ background: "#1A1D26", color: "#888", border: "1px solid #333", padding: "12px 20px", cursor: "pointer", fontFamily: "inherit", fontSize: "14px" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
