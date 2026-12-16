const studentForm = document.getElementById('studentForm');

studentForm.addEventListener('submit', function(event) {
  
    event.preventDefault();

  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const courseName = document.getElementById('courseName').value;

  console.log("Student Registration Details:");
  console.log("Full Name:", fullName);
  console.log("Email Address:", email);
  console.log("Course Name:", courseName);
});