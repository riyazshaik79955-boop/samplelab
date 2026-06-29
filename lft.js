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

function generateLFT() {

const patientName =
document.getElementById("patientName").value;

const age =
document.getElementById("age").value;

const gender =
document.getElementById("gender").value;

const doctor =
document.getElementById("doctor").value;

const reportDate =
document.getElementById("reportDate").value;

const totalBilirubin =
document.getElementById("totalBilirubin").value;

const directBilirubin =
document.getElementById("directBilirubin").value;

const indirectBilirubin =
document.getElementById("indirectBilirubin").value;

const sgot =
document.getElementById("sgot").value;

const sgpt =
document.getElementById("sgpt").value;

const alp =
document.getElementById("alp").value;

const totalProtein =
document.getElementById("totalProtein").value;

const albumin =
document.getElementById("albumin").value;

const globulin =
document.getElementById("globulin").value;

const agRatio =
document.getElementById("agRatio").value;

const today = new Date();

const datePart =
String(today.getFullYear()).slice(-2) +
String(today.getMonth()+1).padStart(2,"0") +
String(today.getDate()).padStart(2,"0");

const patientId =
currentPatientId || `RL${datePart}XXX`;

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
LIVER FUNCTION TEST (LFT)
</div>

<table class="cbc-table">

<tr>
<th>TEST DESCRIPTION</th>
<th>RESULT</th>
<th>UNITS</th>
<th>REFERENCE RANGE</th>
</tr>

<tr><td>Total Bilirubin</td><td>${totalBilirubin}</td><td>mg/dL</td><td>0.2 - 1.2</td></tr>
<tr><td>Direct Bilirubin</td><td>${directBilirubin}</td><td>mg/dL</td><td>0.0 - 0.3</td></tr>
<tr><td>Indirect Bilirubin</td><td>${indirectBilirubin}</td><td>mg/dL</td><td>0.2 - 0.9</td></tr>

<tr><td>SGOT (AST)</td><td>${sgot}</td><td>U/L</td><td>5 - 40</td></tr>
<tr><td>SGPT (ALT)</td><td>${sgpt}</td><td>U/L</td><td>7 - 56</td></tr>
<tr><td>ALP</td><td>${alp}</td><td>U/L</td><td>44 - 147</td></tr>

<tr><td>Total Protein</td><td>${totalProtein}</td><td>g/dL</td><td>6.0 - 8.3</td></tr>
<tr><td>Albumin</td><td>${albumin}</td><td>g/dL</td><td>3.5 - 5.0</td></tr>
<tr><td>Globulin</td><td>${globulin}</td><td>g/dL</td><td>2.0 - 3.5</td></tr>
<tr><td>A/G Ratio</td><td>${agRatio}</td><td>-</td><td>1.0 - 2.2</td></tr>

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
async function saveLFTReport() {

const patientName =
document.getElementById("patientName").value;

const age =
document.getElementById("age").value;

const gender =
document.getElementById("gender").value;

const doctor =
document.getElementById("doctor").value;

const reportDate =
document.getElementById("reportDate").value;

const totalBilirubin =
document.getElementById("totalBilirubin").value;

const directBilirubin =
document.getElementById("directBilirubin").value;

const indirectBilirubin =
document.getElementById("indirectBilirubin").value;

const sgot =
document.getElementById("sgot").value;

const sgpt =
document.getElementById("sgpt").value;

const alp =
document.getElementById("alp").value;

const totalProtein =
document.getElementById("totalProtein").value;

const albumin =
document.getElementById("albumin").value;

const globulin =
document.getElementById("globulin").value;

const agRatio =
document.getElementById("agRatio").value;

if(!patientName){
alert("Please Enter Patient Name");
return;
}

if(!reportDate){
alert("Please Select Report Date");
return;
}

const today = new Date();

const datePart =
String(today.getFullYear()).slice(-2) +
String(today.getMonth()+1).padStart(2,"0") +
String(today.getDate()).padStart(2,"0");

const { count } = await db
.from("reports")
.select("*", {
count:"exact",
head:true
});

const patientId =
`RL${datePart}${String((count||0)+1).padStart(3,"0")}`;

currentPatientId = patientId;

const { error } = await db
.from("reports")
.insert([
{
patient_id: patientId,
report_type: "LFT",
doctor: doctor,
report_date: reportDate,
report_data: {
patientName,
age,
gender,
totalBilirubin,
directBilirubin,
indirectBilirubin,
sgot,
sgpt,
alp,
totalProtein,
albumin,
globulin,
agRatio
}
}
]);

if(error){

console.log(error);
alert("Save Failed");

}
else{

generateLFT();

alert(
"Saved Successfully\nPatient ID: " +
patientId
);

}

}

function printReport() {

const reportContent =
document.getElementById("reportPreview").innerHTML;

const printWindow =
window.open("", "", "width=1200,height=900");

printWindow.document.write(`
<html>
<head>
<title>ROYAL LABORATORY LFT REPORT</title>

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