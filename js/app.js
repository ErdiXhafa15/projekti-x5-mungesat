"use strict";
// Të gjitha emrat dhe të dhënat janë shembuj fiktivë.
const students = [
  { id: 1, name: "Ardi Drita", group: "X-1" },
  { id: 2, name: "Era Lisi", group: "X-2" },
  { id: 3, name: "Luan Bora", group: "X-3" },
  { id: 4, name: "Nora Mali", group: "X-4" },
  { id: 5, name: "Ari Ylli", group: "X-5" }
];
const subjects = ["Matematikë", "Gjuhë shqipe", "TIK", "Anglisht", "Fizikë"];
const initial = [
  { id: 1, student: 1, subject: "Matematikë", date: "2026-12-14", period: 1, status: "arsyetuar" },
  { id: 2, student: 2, subject: "Gjuhë shqipe", date: "2026-12-14", period: 2, status: "paarsyetuar" },
  { id: 3, student: 3, subject: "TIK", date: "2026-12-15", period: 3, status: "arsyetuar" },
  { id: 4, student: 4, subject: "Anglisht", date: "2026-12-16", period: 4, status: "paarsyetuar" },
  { id: 5, student: 5, subject: "Fizikë", date: "2026-12-17", period: 5, status: "paarsyetuar" }
];
const key = "x5-mungesat-v1";
const $ = id => document.getElementById(id);
const form = $("absence-form");
let editing = null;
let records;
try {
  const stored = JSON.parse(localStorage.getItem(key));
  records = Array.isArray(stored) ? stored : initial.slice();
} catch { records = initial.slice(); }

function option(select, value, label) {
  const el = document.createElement("option");
  el.value = value;
  el.textContent = label;
  select.append(el);
}
students.forEach(s => option($("student"), s.id, s.name + " — " + s.group));
subjects.forEach(s => option($("subject"), s, s));

function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    records = next;
    return true;
  } catch {
    $("message").textContent = "Ruajtja lokale dështoi. Provo përsëri.";
    $("notice").textContent = "Ruajtja lokale dështoi.";
    return false;
  }
}

function studentOf(id) { return students.find(s => s.id === id); }
function cell(row, text, extra) {
  const td = document.createElement("td");
  td.textContent = text;
  if (extra) {
    const small = document.createElement("small");
    small.textContent = extra;
    td.append(small);
  }
  row.append(td);
  return td;
}
function render() {
  const query = $("search").value.trim().toLocaleLowerCase("sq");
  const filter = $("filter").value;
  const visible = records.filter(r => studentOf(r.student).name.toLocaleLowerCase("sq").includes(query) && (!filter || r.status === filter));
  $("rows").replaceChildren();
  for (const r of visible) {
    const tr = document.createElement("tr");
    const student = studentOf(r.student);
    cell(tr, student.name, student.group);
    cell(tr, r.subject, r.date.split("-").reverse().join("."));
    cell(tr, r.period);
    const tag = document.createElement("span");
    tag.className = r.status === "arsyetuar" ? "tag" : "tag unjustified";
    tag.textContent = r.status === "arsyetuar" ? "E arsyetuar" : "E paarsyetuar";
    cell(tr, "").append(tag);
    const actions = document.createElement("div");
    actions.className = "actions";
    const edit = document.createElement("button");
    edit.textContent = "Ndrysho";
    edit.addEventListener("click", () => startEdit(r));
    const del = document.createElement("button");
    del.textContent = "Fshi";
    del.className = "delete";
    del.addEventListener("click", () => remove(r.id));
    actions.append(edit, del);
    cell(tr, "").append(actions);
    $("rows").append(tr);
  }
  $("empty").hidden = visible.length !== 0;
  $("count").textContent = "Po shfaqen " + visible.length + " nga " + records.length + " mungesa";
  $("total").textContent = records.length;
  $("justified").textContent = records.filter(r => r.status === "arsyetuar").length;
  $("unjustified").textContent = records.filter(r => r.status === "paarsyetuar").length;
}
// Kontrollon fushat dhe pengon dy mungesa për të njëjtin nxënës, datë dhe orë.
function validate(r) {
  if (!studentOf(r.student) || !subjects.includes(r.subject) || !r.date || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || !["arsyetuar","paarsyetuar"].includes(r.status)) return "Plotëso të gjitha fushat me vlera të vlefshme.";
  if ($("date").validity.badInput || !Number.isInteger(r.period) || r.period < 1 || r.period > 8) return "Ora mësimore duhet të jetë numër i plotë nga 1 deri në 8.";
  for (const existing of records) {
    if (existing.id !== editing && existing.student === r.student && existing.date === r.date && existing.period === r.period) return "Kjo mungesë është regjistruar më parë për këtë nxënës, datë dhe orë.";
  }
  return "";
}
function reset() {
  editing = null;
  form.reset();
  $("form-title").textContent = "Shto mungesë";
  $("submit").textContent = "Ruaj mungesën";
  $("cancel").hidden = true;
  $("message").textContent = "";
}
function startEdit(r) {
  editing = r.id;
  for (const field of ["student","subject","date","period","status"]) $(field).value = r[field];
  $("form-title").textContent = "Ndrysho mungesën";
  $("submit").textContent = "Ruaj ndryshimin";
  $("cancel").hidden = false;
  $("message").textContent = "";
  $("student").focus();
}
function remove(id) {
  if (!confirm("A dëshiron ta fshish këtë mungesë?")) return;
  if (save(records.filter(r => r.id !== id))) {
    if (editing === id) reset();
    render();
    $("notice").textContent = "Mungesa u fshi.";
  }
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const r = {
    id: editing ?? Math.max(0,...records.map(r => r.id)) + 1,
    student: Number($("student").value),
    subject: $("subject").value,
    date: $("date").value,
    period: Number($("period").value),
    status: $("status").value
  };
  const error = validate(r);
  if (error) { $("message").textContent = error; return; }
  const wasEditing = editing !== null;
  const next = wasEditing ? records.map(old => old.id === editing ? r : old) : [...records, r];
  if (save(next)) {
    reset();
    render();
    $("notice").textContent = wasEditing ? "Mungesa u ndryshua." : "Mungesa u shtua.";
  }
});
$("cancel").addEventListener("click", reset);
$("search").addEventListener("input", render);
$("filter").addEventListener("change", render);
render();
