const StudentDetails = ({ Name, Age, Major }) => {
  return (
    <>
      <td className="border border-black px-3 py-2">{Name}</td>
      <td className="border border-black px-3 py-2">{Age}</td>
      <td className="border border-black px-3 py-2">{Major}</td>
    </>
  );
};

export default StudentDetails;
