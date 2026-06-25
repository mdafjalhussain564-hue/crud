import { useEffect, useState } from "react";
import axios from 'axios';
const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setproduct] = useState([]);

  const [selectedId, setSelectedId] = useState(null);
  const [name, setName] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  useEffect(() => {
    axios
      .get("https://fake-json-api.mock.beeceptor.com/users")
      .then((res) => {
        setproduct(res.data);
      })
      .catch((err) => {
        console.log(err);

      })
  }, []);


  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://fake-json-api.mock.beeceptor.com/users/${id}`
      );

      setproduct(product.filter((item) => item.id !== id));
      setIsOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  const addUser = async () => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        name: name,
      }
    );

    setproduct([...product, res.data]);
    setName("");
  };

  //   const addUser = () => {
  //   const newUser = {
  //     id: Date.now(),
  //     name: name,
  //   };

  //   setproduct([...product, newUser]);
  //   setName("");
  // };


  const handleUpdate = () => {
    setproduct(
      product.map((item) =>
        item.id === editUser.id
          ? { ...item, 
             name: editName, 
             email: editEmail, }
          : item
      )
    );

    setIsEditOpen(false);
  };

  console.log(product);
  return (
    <>

      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />
      {/* <button onClick={addUser}>
        Add User
      </button> */}
      <button className="bg-black text-white" onClick={addUser}>Add User</button>
      <div className="bg-black/50 flex justify-center items-center">
        <table className="bg-white border">
          <thead>
            <tr style={{ backgroundColor: 'yellow' }}>
              <th  >ID</th>
              <th>Name</th>
              <th>Company</th>
              <th>Username</th>
              <th>Email</th>
              <th>Address</th>
              <th>Zip</th>
              <th>State</th>
              <th>Country</th>
              <th>Phone</th>
              <th>Photo</th>
            </tr>
          </thead>

          <tbody>
            {product.map((post) => (
              <tr key={post.id}>
                <td>{post.id}</td>
                <td>{post.name}</td>
                <td>{post.company}</td>
                <td>{post.username}</td>
                <td>{post.email}</td>
                <td>{post.address}</td>
                <td>{post.zip}</td>
                <td>{post.state}</td>
                <td>{post.country}</td>
                <td>{post.phone}</td>
                <td>
                  <img
                    src={post.photo}
                    alt={post.name}
                    width="50"
                  />
                </td>

                <td>
                  <button
                    onClick={() => {
                      setSelectedId(post.id);
                      setIsOpen(true);
                    }}
                    className="px-4 py-2 bg-blue-500 cursor-pointer text-white"
                  >
                    delete
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => {
                      setEditUser(post);
                      setEditName(post.name);
                      setEditEmail(post.email);
                      setIsEditOpen(true);
                    }}

                    className="bg-amber-600 "
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div >


      <div className="flex justify-center items-center h-screen">
        {/* Open Button */}
        {/* Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
              <h2 className="text-2xl font-bold mb-4">view data</h2>
              <p className="text-gray-600 mb-4">
                This is a simple modal using React and Tailwind CSS.
              </p>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-green-500 cursor-pointer text-white rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={() => handleDelete(selectedId)}
                  className="px-4 py-2 bg-black text-white cursor-pointer rounded"
                >
                  delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {isEditOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded">
            <h2>Edit User</h2>

            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border p-2 w-full"
            />
            <input
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
            />


            <div className="mt-4 flex gap-2">
              <button onClick={() => setIsEditOpen(false)}>
                Cancel
              </button>

              <button onClick={handleUpdate}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;


