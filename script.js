// =========================
// الوقت والتاريخ
// =========================
function updateDateTime() {
const now = new Date();
const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const day = days[now.getDay()];
let hours = now.getHours();
const minutes = now.getMinutes().toString().padStart(2,'0');
const ampm = hours >= 12 ? 'مساءً' : 'صباحًا';
hours = hours % 12 || 12;
document.getElementById('datetime').innerText = `${day}, ${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()} – ${hours}:${minutes} ${ampm}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();
// =========================
// البيانات الأساسية
// =========================
let data = JSON.parse(localStorage.getItem('trainingData')) || {
level:1, xp:0, salary:3000, rating:"ضعيف", badges:[], tasks:{}
};
function updateDashboard() {
document.getElementById('xp').innerText = data.xp;
document.getElementById('level').innerText = data.level;
document.getElementById('salary').innerText = data.salary;
document.getElementById('rating').innerText = data.rating;
document.getElementById('badges').innerText = data.badges.join(', ') || "لا يوجد";
}
updateDashboard();
function saveData() {
localStorage.setItem('trainingData', JSON.stringify(data));
}
// =========================
// فتح مسار
// =========================
function openPath(path) {
if(!data.tasks[path]) data.tasks[path] = [];
const content = document.getElementById('pathContent');
content.innerHTML = `<h2>${path}</h2>
<p>هنا تعرض المهام الخاصة بمسار ${path}.</p>
<button onclick="completeTask('${path}')">إنهاء مهمة +10XP</button>
<ul id="taskList"></ul>`;
renderTasks(path);
}
// =========================
// إنهاء مهمة
// =========================
function completeTask(path) {
data.xp += 10;
data.tasks[path].push({task:"مهمة جديدة", date:new Date().toISOString()});
if(data.xp >= 100){ data.level++; data.xp=0; data.badges.push("ترقية مستوى"); }
// تحديث الراتب حسب المستوى
data.salary = 3000 + (data.level-1)*250;
// تحديث التقييم
if(data.xp < 50) data.rating = "ضعيف";
else if(data.xp < 100) data.rating = "جيد";
else data.rating = "ممتاز";
updateDashboard();
renderTasks(path);
saveData();
}
function renderTasks(path){
const list = document.getElementById('taskList');
list.innerHTML = "";
data.tasks[path].forEach((t,i)=>{
let li = document.createElement('li');
li.innerText = `${i+1}. ${t.task} (${new Date(t.date).toLocaleString()})`;
list.appendChild(li);
});
}
// =========================
// تصدير بيانات JSON
// =========================
function exportData() {
const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = "training_data.json";
a.click();
URL.revokeObjectURL(url);
}

