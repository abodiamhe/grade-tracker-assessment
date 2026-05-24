const studentInput = document.getElementById('student_name')
const gradeInput = document.getElementById('grade') 
const table = document.getElementById('student_table')
const errorInput = document.getElementById('error')
const gradeEl = document.getElementById('gradeEl')

let students = []

// form to add new student to array
document.querySelector("form").addEventListener('submit', (e) => {
  e.preventDefault() 

  if(studentInput.value.trim() !== '' && (+gradeInput.value > 0 && +gradeInput.value <= 100 )) {
    const newStudent = {
      id: Date.now(),
      name: studentInput.value,
      grade: +gradeInput.value
    }

    students.unshift(newStudent)
    displayStudent() //recall display to fetch latest data
    displayAverage() //update average score of students

    studentInput.value = ''
    gradeInput.value = ''
    errorInput.innerHTML = ''
  } else { 
    errorInput.innerHTML = 'username must not be empty'
    errorInput.style.color = 'red'
  } 
})

function deleteStudent(id) {
  // return only students without this ID
  const confirm = window.confirm('This student data will permanently be deleted.')
  if(confirm) {
    const newStudent =  students.filter((student) => {
      return student.id !== id
    })
  
    students = newStudent
    displayStudent() //recall display to fetch latest data
    displayAverage() //update average score of students
  }
} 

//Helper function to display table
function displayStudent() {
  table.innerHTML = ''

  students.forEach((student, index) => {
    const html = `
      <div class="table student_group">
        <p>${student.name}</p>
        <p>${student.grade}</p>  
        <button onClick="deleteStudent(${student.id})" id="delete">&#x2715;</button>
      </div>
    `
    table.insertAdjacentHTML("beforeend", html)
  })
}

function displayAverage() {
  const grade = students.map((student) => student.grade )
  const sum = grade.reduce((cur, acc) => cur + acc, 0)
  gradeEl.innerHTML = Math.floor(sum / grade.length)
}