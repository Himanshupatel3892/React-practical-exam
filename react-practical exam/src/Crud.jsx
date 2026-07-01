import React, { useState } from "react";
import "./App.css";
function Crud() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [record, setRecord] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (
        input.name.trim() === "" ||
        input.email.trim() === "" ||
        input.phone.trim() === ""
      ) {
        alert("Please fill all fields!");
        return;
      }
    
      if (editIndex === null) {
        setRecord([...record, input]);
      } else {
        const update = [...record];
        update[editIndex] = input;
        setRecord(update);
        setEditIndex(null);
      }

    setInput({
      name: "",
      email: "",
      phone: "",
    });
  };

  const handleDelete = (index) => {
    setRecord(record.filter((item, i) => i !== index));
  };

  const handleEdit = (index) => {
    setInput(record[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1> STUDENTS DATA</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={input.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={input.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={input.phone}
          onChange={handleChange}
        />

        <button type="submit">
          {editIndex === null ? "Add" : "Update"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Operation</th>
          </tr>
        </thead>

        <tbody>
          {record.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>

              <td>
                <button
                  className="edit"
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Crud;