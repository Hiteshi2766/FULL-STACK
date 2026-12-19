import StudentDetails from "../components/StudentDetails";

const students = [
  { id: 1, Name: "John Doe", Age: 20, Major: "Computer Science" },
  { id: 2, Name: "Jane Smith", Age: 22, Major: "Mathematics" },
  { id: 3, Name: "Michael Johnson", Age: 21, Major: "Physics" },
];

const Home = () => {
  return (
    <div>
      <div>Student Details</div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Major</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <StudentDetails
                Name={student.Name}
                Age={student.Age}
                Major={student.Major}
              />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
