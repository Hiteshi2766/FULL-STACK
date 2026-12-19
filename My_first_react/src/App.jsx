import StudentDetails from "./components/StudentDetails";

const students = [
  { id: 1, Name: "John Doe", Age: 20, Major: "Computer Science" },
  { id: 2, Name: "Jane Smith", Age: 22, Major: "Mathematics" },
  { id: 3, Name: "Michael Johnson", Age: 21, Major: "Physics" },
];

const Home = () => {
  return (
    <div className="p-4">
      <h2 className="mb-2 text-lg font-semibold">Student Details</h2>
      <table className="w-full border-collapse border border-black text-left">
        <thead>
          <tr>
            <th className="border border-black px-3 py-2">Name</th>
            <th className="border border-black px-3 py-2">Age</th>
            <th className="border border-black px-3 py-2">Major</th>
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
