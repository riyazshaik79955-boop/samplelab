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

function generateUrine() {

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

const colour =
document.getElementById("colour").value;

const appearance =
document.getElementById("appearance").value;

const specificGravity =
document.getElementById("specificGravity").value;

const ph =
document.getElementById("ph").value;

const protein =
document.getElementById("protein").value;

const sugar =
document.getElementById("sugar").value;

const ketone =
document.getElementById("ketone").value;

const bileSalts =
document.getElementById("bileSalts").value;

const bilePigments =
document.getElementById("bilePigments").value;

const pusCells =
document.getElementById("pusCells").value;

const rbc =
document.getElementById("rbc").value;

const epithelialCells =
document.getElementById("epithelialCells").value;

const casts =
document.getElementById("casts").value;

const crystals =
document.getElementById("crystals").value;

const others =
document.getElementById("others").value;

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

<tr><td>Colour</td><td>${colour}</td></tr>
<tr><td>Appearance</td><td>${appearance}</td></tr>
<tr><td>Specific Gravity</td><td>${specificGravity}</td></tr>
<tr><td>pH</td><td>${ph}</td></tr>

<tr>
<td colspan="2"><b>CHEMICAL EXAMINATION</b></td>
</tr>

<tr><td>Protein (Albumin)</td><td>${protein}</td></tr>
<tr><td>Sugar (Glucose)</td><td>${sugar}</td></tr>
<tr><td>Ketone Bodies</td><td>${ketone}</td></tr>
<tr><td>Bile Salts</td><td>${bileSalts}</td></tr>
<tr><td>Bile Pigments</td><td>${bilePigments}</td></tr>

<tr>
<td colspan="2"><b>MICROSCOPIC EXAMINATION</b></td>
</tr>

<tr><td>Pus Cells</td><td>${pusCells}</td></tr>
<tr><td>RBC</td><td>${rbc}</td></tr>
<tr><td>Epithelial Cells</td><td>${epithelialCells}</td></tr>
<tr><td>Casts</td><td>${casts}</td></tr>
<tr><td>Crystals</td><td>${crystals}</td></tr>
<tr><td>Others</td><td>${others}</td></tr>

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
async function saveUrineReport() {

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

const colour =
document.getElementById("colour").value;

const appearance =
document.getElementById("appearance").value;

const specificGravity =
document.getElementById("specificGravity").value;

const ph =
document.getElementById("ph").value;

const protein =
document.getElementById("protein").value;

const sugar =
document.getElementById("sugar").value;

const ketone =
document.getElementById("ketone").value;

const bileSalts =
document.getElementById("bileSalts").value;

const bilePigments =
document.getElementById("bilePigments").value;

const pusCells =
document.getElementById("pusCells").value;

const rbc =
document.getElementById("rbc").value;

const epithelialCells =
document.getElementById("epithelialCells").value;

const casts =
document.getElementById("casts").value;

const crystals =
document.getElementById("crystals").value;

const others =
document.getElementById("others").value;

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
report_type: "URINE",
doctor: doctor,
report_date: reportDate,
report_data: {
patientName,
age,
gender,
colour,
appearance,
specificGravity,
ph,
protein,
sugar,
ketone,
bileSalts,
bilePigments,
pusCells,
rbc,
epithelialCells,
casts,
crystals,
others
}
}
]);

if(error){

console.log(error);
alert("Save Failed");

}
else{

generateUrine();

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
<title>ROYAL LABORATORY URINE REPORT</title>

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