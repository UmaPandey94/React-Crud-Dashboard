import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function DisplayData() {
  const [studentData, setStudentData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    renderData();
  }, []);

  // Fetch data
  const renderData = async () => {
    const url = "http://localhost:3000/student";
    let response = await fetch(url);
    response = await response.json();
    setStudentData(response);
  };

  // Delete data
  const deleteData = async (id) => {
    const url = "http://localhost:3000/student/" + id;

    let response = await fetch(url, {
      method: "DELETE",
    });

    if (response) {
      alert("Record deleted..");
      renderData(); // refresh data
    }
  };

  // Navigate to edit page
  const editStudentData = (id) => {
    navigate("/edit/" + id);
  };

  return (
    <>
      <style>
        {`
          body {
            background-color: #f5f7fa;
            font-family: Arial, sans-serif;
          }

          .container {
            width: 80%;
            margin: 40px auto;
            background: #ffffff;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }

          h2 {
            margin-bottom: 20px;
            color: #007bff;
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th {
            background-color: #007bff;
            color: white;
            padding: 10px;
            text-align: center;
          }

          td {
            padding: 10px;
            text-align: center;
            border-bottom: 1px solid #ddd;
          }

          tr:hover {
            background-color: #f1f1f1;
          }

          .btn {
            padding: 6px 12px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: 0.3s;
          }

          .btn-danger {
            background-color: #dc3545;
            color: white;
          }

          .btn-danger:hover {
            background-color: #b02a37;
          }

          .btn-warning {
            background-color: #ffc107;
            color: black;
          }

          .btn-warning:hover {
            background-color: #e0a800;
          }
        `}
      </style>

      <div className="container">
        <h2 className="text-center">Display Data</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th colSpan="2">Action</th>
            </tr>
          </thead>

          <tbody>
            {studentData.map((students) => (
              <tr key={students.id}>
                <td>{students.id}</td>
                <td>{students.name}</td>
                <td>{students.email}</td>

                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteData(students.id)}
                  >
                    Delete
                  </button>
                </td>

                <td>
                  <button
                    className="btn btn-warning"
                    onClick={() => editStudentData(students.id)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default DisplayData;