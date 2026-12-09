const API = '/api/students';
let students = [];
let editingId = null;

const rows = document.getElementById('studentRows');
const modal = document.getElementById('modalBackdrop');
const form = document.getElementById('studentForm');
const errorBox = document.getElementById('formError');

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.message || Object.values(data || {}).join(', ') || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

async function loadStudents() {
  try {
    students = await request(API);
    renderStudents();
  } catch (error) {
    rows.innerHTML = `<tr><td colspan="6" class="empty">Could not load students. Make sure the Spring Boot server is running.</td></tr>`;
    showToast(error.message);
  }
}

function renderStudents() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const filtered = students.filter(s =>
    [s.name, s.email, s.department, s.semester, String(s.id)].some(v => String(v).toLowerCase().includes(query))
  );
  document.getElementById('totalCount').textContent = students.length;
  document.getElementById('departmentCount').textContent = new Set(students.map(s => s.department)).size;
  document.getElementById('semesterCount').textContent = new Set(students.map(s => s.semester)).size;
  document.getElementById('recordCount').textContent = `Showing ${filtered.length} of ${students.length} students`;

  if (!filtered.length) {
    rows.innerHTML = `<tr><td colspan="6" class="empty">No students found.</td></tr>`;
    return;
  }
  rows.innerHTML = filtered.map(s => `
    <tr>
      <td><div class="student-cell"><div class="student-avatar">${escapeHtml(initials(s.name))}</div><div><div class="student-name">${escapeHtml(s.name)}</div><div class="student-email">${escapeHtml(s.email)}</div></div></div></td>
      <td>#${s.id}</td><td><span class="dept-pill">${escapeHtml(s.department)}</span></td>
      <td>${escapeHtml(s.semester)}</td><td>${escapeHtml(s.email)}</td>
      <td><div class="actions"><button class="icon-btn" title="Edit" data-edit="${s.id}">✎</button><button class="icon-btn delete" title="Delete" data-delete="${s.id}">⌫</button></div></td>
    </tr>`).join('');
  rows.querySelectorAll('[data-edit]').forEach(btn => btn.addEventListener('click', () => editStudent(Number(btn.dataset.edit))));
  rows.querySelectorAll('[data-delete]').forEach(btn => btn.addEventListener('click', () => deleteStudent(Number(btn.dataset.delete))));
}

function initials(name) { return name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase(); }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function openModal(student = null) {
  editingId = student ? student.id : null;
  form.reset();
  errorBox.textContent = '';
  document.getElementById('modalTitle').textContent = student ? 'Update student' : 'Add a student';
  document.getElementById('saveBtn').textContent = student ? 'Save changes' : 'Save student';
  if (student) {
    Object.entries(student).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value; });
    form.elements.id.disabled = true;
  } else {
    form.elements.id.disabled = false;
  }
  modal.classList.add('show');
}
function closeModal() { modal.classList.remove('show'); form.elements.id.disabled = false; }
async function editStudent(id) {
  try { openModal(await request(`${API}/${id}`)); }
  catch (error) { showToast(error.message); }
}
async function deleteStudent(id) {
  const student = students.find(s => s.id === id);
  if (!confirm(`Delete ${student?.name || 'this student'} (ID: ${id})?`)) return;
  try {
    await request(`${API}/${id}`, { method: 'DELETE' });
    showToast('Student deleted successfully');
    await loadStudents();
  } catch (error) { showToast(error.message); }
}
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  errorBox.textContent = '';
  const student = {
    id: Number(form.elements.id.value),
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    department: form.elements.department.value.trim(),
    semester: form.elements.semester.value.trim()
  };
  try {
    await request(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? 'PUT' : 'POST',
      body: JSON.stringify(student)
    });
    closeModal();
    showToast(editingId ? 'Student updated successfully' : 'Student added successfully');
    await loadStudents();
  } catch (error) { errorBox.textContent = error.message; }
});

document.getElementById('topAdd').addEventListener('click', () => openModal());
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelBtn').addEventListener('click', closeModal);
document.getElementById('refreshBtn').addEventListener('click', loadStudents);
document.getElementById('searchInput').addEventListener('input', renderStudents);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
loadStudents();
