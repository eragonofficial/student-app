// MockAPI manzilingizni shu yerga qo'ying (agar bo'lmasa, 11-amaliydagisini ishlating)
const API_URL = "https://6b2b8ec5834721165eb54795.mockapi.io/api/v1/students";

// 9-topshiriq: GET - barcha talabalarni olish
function getStudents() {
  fetch(API_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error("Ma'lumotlarni olishda xatolik");
      }
      return response.json();
    })
    .then(data => {
      const students = document.getElementById("students");
      students.innerHTML = "";
      data.forEach(student => {
        students.innerHTML += `
          <div class="student">
            <div>
              <b>${student.name}</b>
              <p>Guruh: ${student.group}</p>
            </div>
            <div>
              <button onclick="editStudent('${student.id}', '${student.name}', '${student.group}')">Tahrirlash</button>
              <button onclick="deleteStudent('${student.id}')">O'chirish</button>
            </div>
          </div>
        `;
      });
    })
    .catch(error => {
      console.log("Xatolik:", error.message);
    });
}

// 10-topshiriq: POST - yangi talaba qo'shish
document.getElementById("studentForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const group = document.getElementById("group").value;

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, group })
  })
    .then(response => response.json())
    .then(data => {
      console.log("Yangi talaba:", data);
      document.getElementById("studentForm").reset();
      getStudents();
    })
    .catch(error => {
      console.log("Xatolik:", error.message);
    });
});

// 11-topshiriq: PUT - talaba ma'lumotini yangilash
function editStudent(id, oldName, oldGroup) {
  const name = prompt("Yangi ismni kiriting:", oldName);
  const group = prompt("Yangi guruhni kiriting:", oldGroup);
  if (!name || !group) return;

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, group })
  })
    .then(response => response.json())
    .then(() => getStudents())
    .catch(error => console.log("Xatolik:", error.message));
}

// 12-topshiriq: DELETE - talabani o'chirish
function deleteStudent(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("O'chirishda xatolik");
      }
      getStudents();
    })
    .catch(error => {
      console.log("Xatolik:", error.message);
    });
}

getStudents();