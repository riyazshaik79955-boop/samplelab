const SUPABASE_URL =
"https://tmpczrhxwjszjefunyrn.supabase.co";

const SUPABASE_KEY =
"sb_publishable_UwIRu_5kHv-ByieeuVW0FA_ALhAKwYh";

const db =
window.supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);

loadReport();

async function loadReport() {

const params =
new URLSearchParams(window.location.search);

const patientId =
params.get("patientId");

const { data, error } = await db
.from("reports")
.select("*")
.eq("patient_id", patientId)
.single();

if(error){
document.getElementById("reportPreview").innerHTML =
"<h2>Report Not Found</h2>";
return;
}

const r = data.report_data;
if(data.report_type === "HIV"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
HIV I & II TEST
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td>HIV I & II</td>
<td>${r.hivResult || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "ELECTROLYTES"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
ELECTROLYTES PANEL
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Sodium (Na+)</td>
<td>${r.sodium || ""}</td>
<td>mmol/L</td>
<td>135 - 145</td>
</tr>

<tr>
<td>Potassium (K+)</td>
<td>${r.potassium || ""}</td>
<td>mmol/L</td>
<td>3.5 - 5.5</td>
</tr>

<tr>
<td>Chloride (Cl-)</td>
<td>${r.chloride || ""}</td>
<td>mmol/L</td>
<td>98 - 107</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "HBSAG"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
HBsAg TEST
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td>HBsAg</td>
<td>${r.hbsagResult || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "URINE"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
URINE ROUTINE EXAMINATION
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td colspan="2"><b>PHYSICAL EXAMINATION</b></td>
</tr>

<tr>
<td>Colour</td>
<td>${r.colour || ""}</td>
</tr>

<tr>
<td>Appearance</td>
<td>${r.appearance || ""}</td>
</tr>

<tr>
<td>Specific Gravity</td>
<td>${r.specificGravity || ""}</td>
</tr>

<tr>
<td>pH</td>
<td>${r.ph || ""}</td>
</tr>

<tr>
<td colspan="2"><b>CHEMICAL EXAMINATION</b></td>
</tr>

<tr>
<td>Protein (Albumin)</td>
<td>${r.protein || ""}</td>
</tr>

<tr>
<td>Sugar (Glucose)</td>
<td>${r.sugar || ""}</td>
</tr>

<tr>
<td>Ketone Bodies</td>
<td>${r.ketone || ""}</td>
</tr>

<tr>
<td>Bile Salts</td>
<td>${r.bileSalts || ""}</td>
</tr>

<tr>
<td>Bile Pigments</td>
<td>${r.bilePigments || ""}</td>
</tr>

<tr>
<td colspan="2"><b>MICROSCOPIC EXAMINATION</b></td>
</tr>

<tr>
<td>Pus Cells</td>
<td>${r.pusCells || ""}</td>
</tr>

<tr>
<td>RBC</td>
<td>${r.rbc || ""}</td>
</tr>

<tr>
<td>Epithelial Cells</td>
<td>${r.epithelialCells || ""}</td>
</tr>

<tr>
<td>Casts</td>
<td>${r.casts || ""}</td>
</tr>

<tr>
<td>Crystals</td>
<td>${r.crystals || ""}</td>
</tr>

<tr>
<td>Others</td>
<td>${r.others || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "MALARIA"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
MALARIA TEST
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td>MP Antigen</td>
<td>${r.mpAntigen || ""}</td>
</tr>

<tr>
<td>P. Vivax</td>
<td>${r.vivax || ""}</td>
</tr>

<tr>
<td>P. Falciparum</td>
<td>${r.falciparum || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "DENGUE"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
DENGUE TEST
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td>Dengue NS1 Antigen</td>
<td>${r.ns1 || ""}</td>
</tr>

<tr>
<td>Dengue IgG</td>
<td>${r.igg || ""}</td>
</tr>

<tr>
<td>Dengue IgM</td>
<td>${r.igm || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "WIDAL"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
WIDAL TEST
</div>

<table class="cbc-table">

<tr>
<th>TEST</th>
<th>RESULT</th>
</tr>

<tr>
<td>S. Typhi O</td>
<td>${r.typhiO || ""}</td>
</tr>

<tr>
<td>S. Typhi H</td>
<td>${r.typhiH || ""}</td>
</tr>

<tr>
<td>S. Paratyphi AH</td>
<td>${r.paraAH || ""}</td>
</tr>

<tr>
<td>S. Paratyphi BH</td>
<td>${r.paraBH || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "THYROID"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
THYROID PROFILE
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>T3</td>
<td>${r.t3 || ""}</td>
<td>ng/dL</td>
<td>80 - 200</td>
</tr>

<tr>
<td>T4</td>
<td>${r.t4 || ""}</td>
<td>µg/dL</td>
<td>5.0 - 12.0</td>
</tr>

<tr>
<td>TSH</td>
<td>${r.tsh || ""}</td>
<td>µIU/mL</td>
<td>0.4 - 4.0</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}

if(data.report_type === "LIPID"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
LIPID PROFILE
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Total Cholesterol</td>
<td>${r.totalCholesterol || ""}</td>
<td>mg/dL</td>
<td>&lt; 200</td>
</tr>

<tr>
<td>Triglycerides</td>
<td>${r.triglycerides || ""}</td>
<td>mg/dL</td>
<td>&lt; 150</td>
</tr>

<tr>
<td>HDL Cholesterol</td>
<td>${r.hdl || ""}</td>
<td>mg/dL</td>
<td>&gt; 40</td>
</tr>

<tr>
<td>LDL Cholesterol</td>
<td>${r.ldl || ""}</td>
<td>mg/dL</td>
<td>&lt; 100</td>
</tr>

<tr>
<td>VLDL Cholesterol</td>
<td>${r.vldl || ""}</td>
<td>mg/dL</td>
<td>5 - 40</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "KFT"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
KIDNEY FUNCTION TEST (KFT)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Blood Urea</td>
<td>${r.urea || ""}</td>
<td>mg/dL</td>
<td>15 - 40</td>
</tr>

<tr>
<td>Serum Creatinine</td>
<td>${r.creatinine || ""}</td>
<td>mg/dL</td>
<td>0.7 - 1.3</td>
</tr>

<tr>
<td>Serum Uric Acid</td>
<td>${r.uricacid || ""}</td>
<td>mg/dL</td>
<td>Male: 3.4 - 7.0 | Female: 2.4 - 6.0</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "LFT"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
LIVER FUNCTION TEST (LFT)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr><td>Total Bilirubin</td><td>${r.totalBilirubin || ""}</td><td>mg/dL</td><td>0.2 - 1.2</td></tr>
<tr><td>Direct Bilirubin</td><td>${r.directBilirubin || ""}</td><td>mg/dL</td><td>0.0 - 0.3</td></tr>
<tr><td>Indirect Bilirubin</td><td>${r.indirectBilirubin || ""}</td><td>mg/dL</td><td>0.2 - 0.9</td></tr>

<tr><td>SGOT (AST)</td><td>${r.sgot || ""}</td><td>U/L</td><td>5 - 40</td></tr>
<tr><td>SGPT (ALT)</td><td>${r.sgpt || ""}</td><td>U/L</td><td>7 - 56</td></tr>
<tr><td>ALP</td><td>${r.alp || ""}</td><td>U/L</td><td>44 - 147</td></tr>

<tr><td>Total Protein</td><td>${r.totalProtein || ""}</td><td>g/dL</td><td>6.0 - 8.3</td></tr>
<tr><td>Albumin</td><td>${r.albumin || ""}</td><td>g/dL</td><td>3.5 - 5.0</td></tr>
<tr><td>Globulin</td><td>${r.globulin || ""}</td><td>g/dL</td><td>2.0 - 3.5</td></tr>
<tr><td>A/G Ratio</td><td>${r.agRatio || ""}</td><td>-</td><td>1.0 - 2.2</td></tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "BILIRUBIN"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
SERUM BILIRUBIN
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Total Bilirubin</td>
<td>${r.totalBilirubin || ""}</td>
<td>mg/dL</td>
<td>0.2 - 1.2</td>
</tr>

<tr>
<td>Direct Bilirubin</td>
<td>${r.directBilirubin || ""}</td>
<td>mg/dL</td>
<td>0.0 - 0.3</td>
</tr>

<tr>
<td>Indirect Bilirubin</td>
<td>${r.indirectBilirubin || ""}</td>
<td>mg/dL</td>
<td>0.2 - 0.9</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "URICACID"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">
<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
SERUM URIC ACID
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Serum Uric Acid</td>
<td>${r.uricacid || ""}</td>
<td>mg/dL</td>
<td>Male: 3.4 - 7.0 | Female: 2.4 - 6.0</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "UREA"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">
<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>
</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
BLOOD UREA
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Blood Urea</td>
<td>${r.urea || ""}</td>
<td>mg/dL</td>
<td>15 - 40</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "CREATININE"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
SERUM CREATININE
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Serum Creatinine</td>
<td>${r.creatinine || ""}</td>
<td>mg/dL</td>
<td>Male: 0.7 - 1.3 | Female: 0.6 - 1.1</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}

if(data.report_type === "HBA1C"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
HbA1c (GLYCOSYLATED HEMOGLOBIN)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>HbA1c</td>
<td>${r.hba1c || ""}</td>
<td>%</td>
<td>4.0 - 5.6</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "PPBS"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
POST PRANDIAL BLOOD SUGAR (PPBS)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Post Prandial Blood Sugar</td>
<td>${r.ppbs || ""}</td>
<td>mg/dL</td>
<td>&lt; 140</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "FBS"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
FASTING BLOOD SUGAR (FBS)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Fasting Blood Sugar</td>
<td>${r.fbs || ""}</td>
<td>mg/dL</td>
<td>70 - 100</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "RBS"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
RANDOM BLOOD SUGAR (RBS)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Random Blood Sugar</td>
<td>${r.rbs || ""}</td>
<td>mg/dL</td>
<td>70 - 140</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "BLOODGROUP"){

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
BLOOD GROUP & Rh TYPING
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
</tr>

<tr>
<td>Blood Group</td>
<td>${r.bloodGroup || ""}</td>
</tr>

<tr>
<td>Rh Factor</td>
<td>${r.rhFactor || ""}</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>

`;

return;
}
if(data.report_type === "HB"){

document.getElementById("reportPreview").innerHTML = `
<div class="report-paper">

<div class="report-header">
<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">
<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>
</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
HEMOGLOBIN (Hb)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>Hemoglobin (Hb)</td>
<td>${r.hb || ""}</td>
<td>gm/dL</td>
<td>Male: 13-17 | Female: 12-15</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>
`;

return;
}
if(data.report_type === "ESR"){

document.getElementById("reportPreview").innerHTML = `
<div class="report-paper">

<div class="report-header">
<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">
<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>
</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
ERYTHROCYTE SEDIMENTATION RATE (ESR)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr>
<td>ESR</td>
<td>${r.esr || ""}</td>
<td>mm/hr</td>
<td>0 - 15</td>
</tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

<br><br><br>

<div style="display:flex;justify-content:space-between;">

<div>
<b>Lab Incharge</b><br><br>
<b>RIYAZ</b>
</div>

<div>
<b>Signature</b><br><br>
__________________
</div>

</div>

</div>
`;

return;
}

document.getElementById("reportPreview").innerHTML = `

<div class="report-paper">

<div class="report-header">

<img src="LOGO LAB.jpeg" class="report-logo">

<div class="lab-details">

<h1>ROYAL LABORATORY</h1>

<p>
Banigandlapadu, Yerrupalem Mandal<br>
Khammam District, Telangana
</p>

<p>
Ph: 9908304515 | 8639196426
</p>

</div>

</div>

<hr>

<div class="patient-details">

<table style="width:100%;">

<tr>
<td><b>Patient Name:</b> ${r.patientName || ""}</td>
<td><b>Patient ID:</b> ${data.patient_id}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${r.age || ""} / ${r.gender || ""}</td>
<td><b>Report Date:</b> ${data.report_date}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${data.doctor || ""}</td>
<td><b>Status:</b> Completed</td>
</tr>

</table>

</div>

<div class="report-title">
COMPLETE BLOOD PICTURE (CBC)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr><td>Haemoglobin</td><td>${r.hb || ""}</td><td>gm%</td><td>12 - 16</td></tr>
<tr><td>Total Count (TC)</td><td>${r.tc || ""}</td><td>cells/cu.mm</td><td>4000 - 11000</td></tr>
<tr><td>Neutrophils</td><td>${r.neutrophils || ""}</td><td>%</td><td>40 - 75</td></tr>
<tr><td>Lymphocytes</td><td>${r.lymphocytes || ""}</td><td>%</td><td>20 - 45</td></tr>
<tr><td>Eosinophils</td><td>${r.eosinophils || ""}</td><td>%</td><td>1 - 6</td></tr>
<tr><td>Monocytes</td><td>${r.monocytes || ""}</td><td>%</td><td>2 - 10</td></tr>
<tr><td>ESR</td><td>${r.esr || ""}</td><td>mm/hr</td><td>0 - 15</td></tr>
<tr><td>RBC Count</td><td>${r.rbc || ""}</td><td>mill/cu.mm</td><td>4.5 - 5.5</td></tr>
<tr><td>PCV</td><td>${r.pcv || ""}</td><td>%</td><td>40 - 50</td></tr>
<tr><td>MCV</td><td>${r.mcv || ""}</td><td>fL</td><td>80 - 100</td></tr>
<tr><td>MCH</td><td>${r.mch || ""}</td><td>pg</td><td>27 - 34</td></tr>
<tr><td>MCHC</td><td>${r.mchc || ""}</td><td>g/dL</td><td>32 - 36</td></tr>
<tr><td>AEC</td><td>${r.aec || ""}</td><td>cells/cu.mm</td><td>40 - 400</td></tr>
<tr><td>Platelet Count</td><td>${r.platelets || ""}</td><td>Lakhs/cu.mm</td><td>1.5 - 4.5</td></tr>

</table>

<br><br>

<center>
-------- End of Report --------
</center>

</div>

`;

}