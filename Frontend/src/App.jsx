// import { useState, useEffect } from 'react'
// import axios from 'axios'

// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";

// // const API = 'https://jsonplaceholder.typicode.com/users'
// const API = 'http://localhost:8081/books'

// function App() {
//   const [books, setBooks] = useState([])
//   const [name, setName] = useState("")
//   const [author, setAuthor] = useState("")
//   const [price, setPrice] = useState("")
//   const [editId, setEditId] = useState(null)

//   const fetchBooks = async () => {
//     const response = await axios.get(API)
//     setBooks(response.data)
//   }

//   const resetForm = () => {
//     setName("")
//     setAuthor("")
//     setPrice("")
//     setEditId(null)
//   }

//   useEffect(() => {
//     fetchBooks()
//   }, [])

//   // Create or Update
//   const saveBooks = async (e) => {
//         e.preventDefault();

//         const book = {
//             // id : editId ? editId : books.length + 1,      // key prop
//             id : editId,
//             name : name,
//             author : author,
//             price : Number(price)
//         };

//         if(editId == null) {
//           // Send POST request to SpringBoot
//           await axios.post(`${API}/addBook`, book)
//         }
//         else {
//           // Send PUT request to SpringBoot
//           await axios.put(`${API}/updateBook/${editId}`, book)
//           setEditId(null)   // Reset editId after adding student
//         }

//         fetchBooks() ;

//         // Make input fields empty after adding student
//         setName("");
//         setAuthor("");
//         setPrice("");
//     }


//     const editBook = (book) => {

//         // Fill form with existing data of the book to be edited
//         setEditId(book.id)
//         setName(book.name);
//         setAuthor(book.author);
//         setPrice(book.price);
//         // alert("Do you want to edit this book?")
//     }

//     const deleteBook = async(id) => {
//         // Keep all books except the one to be deleted
//         const confirmDelete = window.confirm("Are you sure you want to delete this book?")
//         if(!confirmDelete) return;
//         await axios.delete(`${API}/deleteBook/${id}`)
//         fetchBooks() ;
//         // setBooks(books.filter((book) => book.id !== id))
//         // alert("Do you want to delete this book?")
//     }

//   return (
//     <>
//     <h1>Library Management System</h1>
//       <form>
//           <input type="text" placeholder='Enter Book' 
//           value={name} onChange={(e) => setName(e.target.value)} required/>
//           <input type="text" placeholder='Enter Author' 
//           value={author} onChange={(e) => setAuthor(e.target.value)} required/>
//           <input type="number" placeholder='Enter Price' 
//           value={price} onChange={(e) => setPrice(e.target.value)} required/>
//           <button onClick={saveBooks}>{editId === null ? "Add Book" : "Update Book"}</button>
//           {editId !== null && (
//             <button type="button" onClick={resetForm}>Cancel</button>
//           )}
//       </form>

//     <hr />

//     <h1>My Final Task</h1>

//     <div className="container mt-5">
  
//   <h1 className="text-center text-primary fw-bold mb-4">
//     📚 Book Management System
//   </h1>

//   <div className="table-responsive shadow-lg rounded">
//     <table className="table table-hover table-bordered align-middle text-center">
      
//       <thead className="table-primary">
//         <tr>
//           <th>ID</th>
//           <th>Book Name</th>
//           <th>Author</th>
//           <th>Price</th>
//           <th>Action</th>
//         </tr>
//       </thead>

//       <tbody>
//         {books.map((item) => {
//           return (
//             <tr key={item.id}>
              
//               <td className="fw-bold text-secondary">
//                 {item.id}
//               </td>

//               <td className="fw-semibold text-dark">
//                 {item.name}
//               </td>

//               <td className="text-success">
//                 {item.author}
//               </td>

//               <td className="text-danger fw-bold">
//                 ₹ {item.price}
//               </td>

//               <td>
//                 <button onClick={() => editBook(item)}>Edit</button> <button onClick={() => deleteBook(item.id)}>Delete</button>
//               </td>

//             </tr>
//           )
//         })}
//       </tbody>

//     </table>
//   </div>
// </div>

//     </>
//   )
// }
// export default App

// // // import Header from "./component/Header";
// // // import Footer from "./component/Footer";
// // // import Cards from "./component/Cards";
// // // import virat from "./assets/18.png";
// // // import dhoni from "./assets/7.png";
// // // import rohit from "./assets/45.png";
// // // import StateEffect from "./component/stateEffect";

// // import "./App.css";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import axios from "axios";
// // import { useEffect, useState } from "react";
// // import Student from "./components/Student";

// // const App = () => {
// //   // const hello = "Hello";

// //   const API = "https://jsonplaceholder.typicode.com/users";

// //   const [users, setUsers] = useState([]);

// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   const fetchUsers = async () => {
// //     const response = await axios.get(API);
// //     setUsers(response.data);
// //   };

// //   return (
// //     // <div className="container mt-4">
// //     //   <div className="row">
// //     //     {/* <Cards pic={virat} title='Virat Kohli' describtion='Virat Kohli is an Indian international cricketer and the former all-format captain of the Indian national cricket team. He is a right-handed batter and occasional right-arm medium pace bowler.'/>
// //     //     <Cards pic={dhoni} title='MS Dhoni' describtion='Mahendra Singh Dhoni is an Indian professional cricketer who plays as a right-handed batter and a wicket-keeper.'/>
// //     //     <Cards pic={rohit} title='Rohit Sharma' describtion='Rohit Gurunath Sharma is an Indian international cricketer and the former captain of the India national cricket team in all formats of the game. He is a right-handed top-order batter'/>
// //     //     <Cards pic={virat} title='Virat Kohli' describtion='Virat Kohli is an Indian international cricketer and the former all-format captain of the Indian national cricket team. He is a right-handed batter and occasional right-arm medium pace bowler.'/>
// //     //     <Cards pic={dhoni} title='MS Dhoni' describtion='Mahendra Singh Dhoni is an Indian professional cricketer who plays as a right-handed batter and a wicket-keeper.'/>
// //     //     <Cards pic={rohit} title='Rohit Sharma' describtion='Rohit Gurunath Sharma is an Indian international cricketer and the former captain of the India national cricket team in all formats of the game. He is a right-handed top-order batter'/>
// //     //     <Cards pic={virat} title='Virat Kohli' describtion='Virat Kohli is an Indian international cricketer and the former all-format captain of the Indian national cricket team. He is a right-handed batter and occasional right-arm medium pace bowler.'/>
// //     //     <Cards pic={dhoni} title='MS Dhoni' describtion='Mahendra Singh Dhoni is an Indian professional cricketer who plays as a right-handed batter and a wicket-keeper.'/>
// //     //     <Cards pic={rohit} title='Rohit Sharma' describtion='Rohit Gurunath Sharma is an Indian international cricketer and the former captain of the India national cricket team in all formats of the game. He is a right-handed top-order batter'/> */}
// //     //     {/* <StateEffect /> */}

// //     //     <h1 className="text-center text-primary mb-4">Employee Information</h1>

// //     //     <table className="table table-bordered table-hover table-striped shadow">
// //     //       <thead className="table-dark">
// //     //         <tr>
// //     //           <th>ID</th>
// //     //           <th>Name</th>
// //     //           <th>Email</th>
// //     //         </tr>
// //     //       </thead>

// //     //       <tbody>
// //     //         {users.map((user) => {
// //     //           return (
// //     //             <tr key={user.id}>
// //     //               <td className="text-danger fw-bold">{user.id}</td>
// //     //               <td className="text-success">{user.name}</td>
// //     //               <td className="text-primary">{user.email}</td>
// //     //             </tr>
// //     //           );
// //     //         })}
// //     //       </tbody>
// //     //     </table>
// //     //   </div>
// //     // </div>
// //     <Student/>
// //   );
// // };

// // export default App;




import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const API = "http://localhost:8081/books";

function App() {
  const [books, setBooks] = useState([]);
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch Books
  const fetchBooks = async () => {
    try {
      const response = await axios.get(API);
      setBooks(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Reset Form
  const resetForm = () => {
    setName("");
    setAuthor("");
    setPrice("");
    setEditId(null);
  };

  // Add or Update Book
  const saveBooks = async (e) => {
    e.preventDefault();

    const book = {
      id: editId,
      name: name,
      author: author,
      price: Number(price),
    };

    try {
      if (editId === null) {
        // Add Book
        await axios.post(`${API}/addBook`, book);
      } else {
        // Update Book
        await axios.put(`${API}/updateBook/${editId}`, book);
      }

      fetchBooks();
      resetForm();

    } catch (error) {
      console.error(error);
    }
  };

  // Edit Book
  const editBook = (book) => {
    setEditId(book.id);
    setName(book.name);
    setAuthor(book.author);
    setPrice(book.price);
  };

  // Delete Book
  const deleteBook = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/deleteBook/${id}`);
      fetchBooks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">

      <h1 className="app-header">Library Management System</h1>

      {/* Form */}
      <form onSubmit={saveBooks} className="form-card">

        <div className="row g-3">

          <div className="col-md-4">
            <input
              type="text"
              placeholder="Enter Book Name"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="text"
              placeholder="Enter Author"
              className="input-field"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="number"
              placeholder="Enter Price"
              className="input-field"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

            <div className="col-12 text-center mt-3">

            <button type="submit" className="btn-accent px-4">
              {editId === null ? "Add Book" : "Update Book"}
            </button>

            {editId !== null && (
              <button type="button" onClick={resetForm} className="btn-ghost ms-2">
                Cancel
              </button>
            )}

          </div>

        </div>
      </form>

      {/* Table */}
      <div className="table-responsive">

        <table className="table-minimal">

          <thead>
            <tr>
              <th>ID</th>
              <th>Book Name</th>
              <th>Author</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {books.length > 0 ? (
              books.map((item) => (
                <tr key={item.id}>

                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.author}</td>
                  <td>₹ {item.price}</td>

                  <td>

                    <button className="action-btn" onClick={() => editBook(item)}>
                      Edit
                    </button>

                    <button className="action-btn danger" onClick={() => deleteBook(item.id)}>
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Books Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;