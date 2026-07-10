import { useRef, useState } from "react";

const ERegistration = () => {
  const [data, setData] = useState({
    userName: "",
    userEmail: "",
    userDepartment: "",
  });

  const [sdata, setSdata] = useState([]);

  const nameRef = useRef(null);

  const HandleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const HandleClick = (e) => {
    e.preventDefault();

    if (
      data.userName === "" ||
      data.userEmail === "" ||
      data.userDepartment === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    setSdata([...sdata, data]);

    setData({
      userName: "",
      userEmail: "",
      userDepartment: "",
    });

    nameRef.current.focus();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Employee Registration
        </h1>

        <div className="space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Employee Name
            </label>
            <input
              ref={nameRef}
              type="text"
              name="userName"
              value={data.userName}
              onChange={HandleChange}
              placeholder="Enter Employee Name"
              className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Employee Email
            </label>
            <input
              type="email"
              name="userEmail"
              value={data.userEmail}
              onChange={HandleChange}
              placeholder="Enter Employee Email"
              className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Employee Department
            </label>
            <input
              type="text"
              name="userDepartment"
              value={data.userDepartment}
              onChange={HandleChange}
              placeholder="Enter Employee Department"
              className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={HandleClick}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>

        <hr className="my-8" />

        <h2 className="text-2xl font-semibold mb-4">
          Employee Information
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-4 py-2">Employee Name</th>
                <th className="border px-4 py-2">Employee Email</th>
                <th className="border px-4 py-2">Department</th>
              </tr>
            </thead>

            <tbody>
              {sdata.map((e, i) => (
                <tr key={i} className="text-center">
                  <td className="border px-4 py-2">{e.userName}</td>
                  <td className="border px-4 py-2">{e.userEmail}</td>
                  <td className="border px-4 py-2">{e.userDepartment}</td>
                </tr>
              ))}

              {sdata.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="border px-4 py-4 text-center text-gray-500"
                  >
                    No Employees Added
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ERegistration;