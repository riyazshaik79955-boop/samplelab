const SUPABASE_URL =
"https://tmpczrhxwjszjefunyrn.supabase.co";

const SUPABASE_KEY =
"sb_publishable_UwIRu_5kHv-ByieeuVW0FA_ALhAKwYh";

const db =
window.supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);

loadDashboard();

async function loadDashboard() {

try {

// Total Reports
const { count: totalReports } = await db
.from("reports")
.select("*", { count: "exact", head: true });

document.getElementById("totalReports").innerText =
totalReports || 0;


// Total Patients + Today's Reports
const { data } = await db
.from("reports")
.select("patient_id, report_date");

const uniquePatients =
new Set(data?.map(r => r.patient_id));

document.getElementById("totalPatients").innerText =
uniquePatients.size || 0;

const today =
new Date().toISOString().split("T")[0];

const todayCount =
data?.filter(r => r.report_date === today).length || 0;

document.getElementById("todayReports").innerText =
todayCount;


// Recent Reports
const { data: reports, error } = await db
.from("reports")
.select("*")
.order("id", { ascending: false })
.limit(10);

if(error){
console.log(error);
return;
}

const tbody =
document.querySelector("#reportsTable tbody");

if(!tbody){
console.log("reportsTable tbody not found");
return;
}

tbody.innerHTML = "";

reports.forEach(report => {

const row = `
<tr>
<td>${report.patient_id || "-"}</td>
<td>${report.report_data?.patientName || "-"}</td>
<td>${report.report_date || "-"}</td>
<td>${report.report_type || "-"}</td>
</tr>
`;

tbody.innerHTML += row;

});

}
catch(err){
console.log(err);
}

}