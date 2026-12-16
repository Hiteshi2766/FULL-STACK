function Login() {
  const un = document.getElementById("userName").value.trim();
  const ps = document.getElementById("password").value;

  console.log(un, ps);

  const LoginFromDataJson = {
    Name: un,
    password: ps,
  };
}

const loginFrom = document.getElementById("loginForm");

loginFrom.addEventListener("submit", (e) => {
  e.preventDefault();

  console.log("form submitted");

  const loginFromData = new FormData(loginFrom);

  const UN = loginFromData.get("userName");
  const PS = loginFromData.get("password");

  console.log(UN, PS);

  loginFromData.forEach((value, key) => console.log(key, ":", value));
});

const TestFrom = document.getElementById("testform");

const testFromDataJSON = {};
TestFrom.addEventListener("submit", (e) => {
  e.preventDefault();

  const testFromData = new FormData(TestFrom);

  testFromData.forEach((value, key) => console.log(key, ":", value));

  testFromData.forEach((value, key) => (testFromDataJSON[key] = value));
});

console.log(testFromDataJSON);

document.addEventListener("DOMContentLoaded", () => {
  const studentForm = document.getElementById("studentForm");

  studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const studentData = {
      studentName: document.getElementById("studentName").value,
      age: document.getElementById("age").value,
      dob: document.getElementById("dob").value,
      gender: document.getElementById("gender").value,
      schoolName: document.getElementById("schoolName").value,
      grade: document.getElementById("grade").value,
      marks: document.getElementById("marks").value,
    };

    if (studentData.marks < 0 || studentData.marks > 100) {
      alert("Please enter a valid percentage between 0 and 100.");
      return;
    }

    console.log("Student Data Submitted:", studentData);

    alert("Student form submitted successfully!");

    studentForm.reset();
  });
});