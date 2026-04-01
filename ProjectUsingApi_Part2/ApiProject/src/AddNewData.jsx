import { useState } from "react";

function AddNewData() {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const AddStudent = async (event) => {
    event.preventDefault(); 

    console.log(id, name, email);

    const url = "http://localhost:3000/student";

    let response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: Number(id),
        name,
        email
      }),
    });

    response = await response.json();

    if (response) {
      alert("New Student Added..");
    }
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
            display: flex;
            justify-content: center;
            align-items: center;
            height: 80vh;
          }

          .form-box {
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            width: 350px;
            text-align: center;
          }

          .form-box h2 {
            margin-bottom: 20px;
            color: #007bff;
          }

          .form-control {
            width: 100%;
            padding: 10px;
            margin-bottom: 15px;
            border: 1px solid #ccc;
            border-radius: 6px;
            outline: none;
            transition: 0.3s;
          }

          .form-control:focus {
            border-color: #007bff;
            box-shadow: 0 0 5px rgba(0,123,255,0.5);
          }

          .btn {
            width: 100%;
            padding: 10px;
            border: none;
            border-radius: 6px;
            background-color: #007bff;
            color: white;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
          }

          .btn:hover {
            background-color: #0056b3;
          }
        `}
      </style>

      <div className="container">
        <div className="form-box">
          <h2>Add New Data</h2>

          <form onSubmit={AddStudent}>
            <input
              type="text"
              className="form-control"
              value={id}
              placeholder="Type Your ID"
              onChange={(event) => setId(Number(event.target.value))}
            />

            <input
              type="text"
              className="form-control"
              value={name}
              placeholder="Type Your Name"
              onChange={(event) => setName(event.target.value)}
            />

            <input
              type="text"
              className="form-control"
              value={email}
              placeholder="Type Your Email"
              onChange={(event) => setEmail(event.target.value)}
            />

            <button className="btn" type="submit">
              Add New Data
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddNewData;