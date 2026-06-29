

const SUPABASE_URL =
"https://tmpczrhxwjszjefunyrn.supabase.co";

const SUPABASE_KEY =
"sb_publishable_UwIRu_5kHv-ByieeuVW0FA_ALhAKwYh";

const db =
window.supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);
let currentPatientId = "";

function generateCBC() {

const patientName = document.getElementById("patientName").value;
const age = document.getElementById("age").value;
const gender = document.getElementById("gender").value;
const doctor = document.getElementById("doctor").value;
const reportDate = document.getElementById("reportDate").value;

const hb = document.getElementById("hb").value;
const tc = document.getElementById("tc").value;
const neutrophils = document.getElementById("neutrophils").value;
const lymphocytes = document.getElementById("lymphocytes").value;
const eosinophils = document.getElementById("eosinophils").value;
const monocytes = document.getElementById("monocytes").value;
const esr = document.getElementById("esr").value;
const rbc = document.getElementById("rbc").value;
const pcv = document.getElementById("pcv").value;
const mcv = document.getElementById("mcv").value;
const mch = document.getElementById("mch").value;
const mchc = document.getElementById("mchc").value;
const aec = document.getElementById("aec").value;
const platelets = document.getElementById("platelets").value;

const today = new Date();

const datePart =
String(today.getFullYear()).slice(-2) +
String(today.getMonth() + 1).padStart(2, "0") +
String(today.getDate()).padStart(2, "0");

const patientId = currentPatientId || `RL${datePart}XXX`;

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
<table style="width:100%; table-layout:auto;">

<tr>
<td><b>Patient Name:</b> ${patientName}</td>
<td><b>Patient ID:</b> ${patientId}</td>
</tr>

<tr>
<td><b>Age / Gender:</b> ${age} / ${gender}</td>
<td><b>Report Date:</b> ${reportDate}</td>
</tr>

<tr>
<td><b>Referred By:</b> ${doctor}</td>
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
<th>BIOLOGICAL REFERENCE RANGE</th>
</tr>

<tr><td>Haemoglobin</td><td>${hb}</td><td>gm%</td><td>12 - 16</td></tr>
<tr><td>Total Count (TC)</td><td>${tc}</td><td>cells/cu.mm</td><td>4000 - 11000</td></tr>
<tr><td>Neutrophils</td><td>${neutrophils}</td><td>%</td><td>40 - 75</td></tr>
<tr><td>Lymphocytes</td><td>${lymphocytes}</td><td>%</td><td>20 - 45</td></tr>
<tr><td>Eosinophils</td><td>${eosinophils}</td><td>%</td><td>1 - 6</td></tr>
<tr><td>Monocytes</td><td>${monocytes}</td><td>%</td><td>2 - 10</td></tr>
<tr><td>ESR</td><td>${esr}</td><td>mm/hr</td><td>0 - 15</td></tr>
<tr><td>RBC Count</td><td>${rbc}</td><td>mill/cu.mm</td><td>4.5 - 5.5</td></tr>
<tr><td>PCV</td><td>${pcv}</td><td>%</td><td>40 - 50</td></tr>
<tr><td>MCV</td><td>${mcv}</td><td>fL</td><td>80 - 100</td></tr>
<tr><td>MCH</td><td>${mch}</td><td>pg</td><td>27 - 34</td></tr>
<tr><td>MCHC</td><td>${mchc}</td><td>g/dL</td><td>32 - 36</td></tr>
<tr><td>AEC</td><td>${aec}</td><td>cells/cu.mm</td><td>40 - 400</td></tr>
<tr><td>Platelet Count</td><td>${platelets}</td><td>Lakhs/cu.mm</td><td>1.5 - 4.5</td></tr>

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

}

function printReport() {

const reportContent =
document.getElementById("reportPreview").innerHTML;

const printWindow =
window.open("", "", "width=1200,height=900");

printWindow.document.write(`
<html>
<head>
<title>ROYAL LABORATORY CBC REPORT</title>

<style>

body{
font-family:Poppins,sans-serif;
margin:0;
padding:20px;
background:white;
}

.report-paper{
width:100%;
max-width:900px;
margin:auto;
background:white;
}

.report-header{
display:flex;
align-items:center;
gap:20px;
border-bottom:3px solid #0b2d75;
padding-bottom:15px;
}

.report-logo{
width:90px;
height:90px;
object-fit:contain;
}

.lab-details h1{
color:#0b2d75;
margin:0;
}

table{
width:100%;
border-collapse:collapse;
}

th,td{
border:1px solid #999;
padding:8px;
}

.report-title{
background:#0b2d75;
color:white;
padding:10px;
text-align:center;
font-weight:bold;
margin:15px 0;
}

</style>

</head>

<body>

${reportContent}

</body>
</html>
`);

printWindow.document.close();

setTimeout(() => {
printWindow.print();
}, 1000);

}
async function saveCBCReport() {

const patientName = document.getElementById("patientName").value;
const age = document.getElementById("age").value;
const gender = document.getElementById("gender").value;
const doctor = document.getElementById("doctor").value;
const reportDate = document.getElementById("reportDate").value;
console.log("REPORT DATE =", reportDate);

const hb = document.getElementById("hb").value;
const tc = document.getElementById("tc").value;
const neutrophils = document.getElementById("neutrophils").value;
const lymphocytes = document.getElementById("lymphocytes").value;
const eosinophils = document.getElementById("eosinophils").value;
const monocytes = document.getElementById("monocytes").value;
const esr = document.getElementById("esr").value;
const rbc = document.getElementById("rbc").value;
const pcv = document.getElementById("pcv").value;
const mcv = document.getElementById("mcv").value;
const mch = document.getElementById("mch").value;
const mchc = document.getElementById("mchc").value;
const aec = document.getElementById("aec").value;
const platelets = document.getElementById("platelets").value;

const today = new Date();

const datePart =
String(today.getFullYear()).slice(-2) +
String(today.getMonth() + 1).padStart(2, "0") +
String(today.getDate()).padStart(2, "0");

const { count } = await db
.from("reports")
.select("*", { count: "exact", head: true });

const patientId =
`RL${datePart}${String((count || 0) + 1).padStart(3, "0")}`;
currentPatientId = patientId;

const { error } = await db
.from("reports")
.insert([
{
patient_id: patientId,
report_type: "CBC",
doctor: doctor,
report_date: reportDate,
report_data: {
patientName,
age,
gender,
hb,
tc,
neutrophils,
lymphocytes,
eosinophils,
monocytes,
esr,
rbc,
pcv,
mcv,
mch,
mchc,
aec,
platelets
}
}
]);

if(error){
console.error(error);
alert("Save Failed");
}
else{
    generateCBC();
alert("Saved Successfully\nPatient ID: " + patientId);
}

}