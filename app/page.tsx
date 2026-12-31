"use client"; // this page runs in the browser (needed for useState and clicks)

import { useEffect, useState } from "react"; // React tools for data and loading

// the shape of one user
type User = { id: string; name: string; dob: string };

export default function Home() {
  const [users, setUsers] = useState<User[]>([]); // list of users shown in the table
  const [name, setName] = useState(""); // value of the Names input
  const [dob, setDob] = useState(""); // value of the DoB input
  const [editId, setEditId] = useState(""); // id of the user being edited ("" = adding new)

  // GET: load all users from the API
  const getUsers = async () => {
    const res = await fetch("/api/users"); // call the API
    setUsers(await res.json()); // put the users in the table
  };

  // run getUsers once when the page opens
  useEffect(() => {
    getUsers(); // load users
  }, []);

  // SAVE: create a new user, or update one if we are editing
  const save = async () => {
    const method = editId ? "PUT" : "POST"; // PUT = update, POST = create
    await fetch("/api/users", { method, body: JSON.stringify({ id: editId, name, dob }) }); // send data
    setName(""); // clear Names input
    setDob(""); // clear DoB input
    setEditId(""); // go back to "add" mode
    getUsers(); // refresh the table
  };

  // EDIT: put a user's values in the inputs so we can change them
  const edit = (user: User) => {
    setName(user.name); // fill Names input
    setDob(user.dob); // fill DoB input
    setEditId(user.id); // remember which user we are editing
  };

  // DELETE: remove a user
  const remove = async (id: string) => {
    await fetch("/api/users", { method: "DELETE", body: JSON.stringify({ id }) }); // ask API to delete
    getUsers(); // refresh the table
  };

  return (
    <div>
      <h1>Users Registration</h1>
      <div className="p-4 border-2 border-gray-300 rounded-lg">
        {/* Names input: shows `name` and updates it when you type */}
        Names : <input className="border px-2 m-1" type="text" value={name} onChange={(e) => setName(e.target.value)} /> <br />
        {/* DoB input: shows `dob` and updates it when you pick a date */}
        DoB : <input className="border px-2 m-1" type="date" value={dob} onChange={(e) => setDob(e.target.value)} /> <br />
        {/* button text changes when editing */}
        <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={save}>{editId ? "update" : "save"}</button>
      </div>

      {/* table of saved users */}
      <table className="mt-4 border-collapse">
        <thead>
          <tr>
            <th className="border px-3 py-1">Names</th>
            <th className="border px-3 py-1">DoB</th>
            <th className="border px-3 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* one row for each user */}
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-3 py-1">{user.name}</td>
              <td className="border px-3 py-1">{user.dob}</td>
              <td className="border px-3 py-1">
                {/* edit and delete buttons for this user */}
                <button className="bg-green-500 text-white px-2 rounded" onClick={() => edit(user)}>edit</button>{" "}
                <button className="bg-red-500 text-white px-2 rounded" onClick={() => remove(user.id)}>delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
