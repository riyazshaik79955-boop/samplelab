const SUPABASE_URL =
"https://tmpczrhxwjszjefunyrn.supabase.co";

const SUPABASE_KEY =
"sb_publishable_UwIRu_5kHv-ByieeuVW0FA_ALhAKwYh";

const db =
window.supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);

let allReports = [];

loadReports();

async function loadReports() {

const { data, error } = await db
.from("reports")
.select("*")
.order("id", { ascending: false });

if(error){
console.log(error);
return;
}

allReports = data || [];

displayReports(allReports);

}

function displayReports(reports) {

const tbody =
document.querySelector("#historyTable tbody");

tbody.innerHTML = "";

reports.forEach(report => {

const row = `
<tr>
<td>${report.patient_id || "-"}</td>
<td>${report.report_data?.patientName || "-"}</td>
<td>${report.report_date || "-"}</td>
<td>${report.report_type || "-"}</td>
<td>
<button onclick="viewReport('${report.patient_id}')">
View
</button>
</td>
</tr>
`;

tbody.innerHTML += row;

});

}

document
.getElementById("searchInput")
.addEventListener("input", function() {

const search =
this.value.toLowerCase();

const filtered =
allReports.filter(report => {

const patientId =
(report.patient_id || "")
.toLowerCase();

const patientName =
(report.report_data?.patientName || "")
.toLowerCase();

return (
patientId.includes(search) ||
patientName.includes(search)
);

});

displayReports(filtered);

});

function viewReport(patientId){

window.location.href =
`view-report.html?patientId=${patientId}`;

}