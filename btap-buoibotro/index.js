

let students = JSON.parse(localStorage.getItem("students")) || [];

// hiển thị
function render(students){
    let studentListElement = document.getElementById("listStudent");
    studentListElement.innerHTML = "";  students.forEach(student => {
        studentListElement.innerHTML += `<tr>
            <td>${student.id}</td>
             <td>${student.msv}</td>
            <td>${student.studentName}</td>
            <td>${student.email}</td>
            <td>${student.score}</td>
        </tr>`
    })
    if (score >= 50) {
        alert("pass")
    } else {
        alert("fail")
    }
}
// va li đết
function validate(name, msv, email) {
  if (!name) {
    alert("Vui lòng nhập tên sinh viên");
    return false;
  }
  if (!msv) {
    alert("mã sv ko được để trống");
    return false;
  }
  if (!email) {
    alert("ko được để trống email sinh viên");
    return false;
  }

  


}
  
// thêm sinh viên
function addStudent(e) {
    e.preventDefault();
    const studentInputElement = document.getElementById("studentInput");
    const studentMvsElement = document.getElementById("studentMvs");
    const studentEmailElement = document.getElementById("emailStudent");
    const studentScoreElement = document.getElementById("scoreStudent");
    const studentInput = studentInputElement.value;
    const studentMvs = studentMvsElement.value;
    const studentEmail = studentEmailElement.value;
    const studentScore = studentScoreElement.value;
    const newStudent = {
        studentName: studentInput,
        msv: studentMvs,
        email: studentEmail,
        score: studentScore,
        id: students.length !== 0 ? students[students.length - 1].id + 1 : 1
    };
    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));
    render(students);
}


render();
addStudent();
validate();