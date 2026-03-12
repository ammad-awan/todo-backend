import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [listItems, setListItems] = useState([]);
  const [postId, setPostId] = useState("")


  useEffect(() => {
    fetch("http://localhost:5000/getListItems")
      .then(res => res.json())
      .then(result => {
      const returnedList = result.data[0] ?.listItems ? result.data[0].listItems : []
      const returnedId = result.data[0] ?._id ? result.data[0]._id  : ""

      setListItems(returnedList)
      setPostId(returnedId)
      })
  }, [])




  function addToList(e) {
    e.preventDefault();

    if (input.trim() === "") return;
    const currentInput = input;
    setInput("");
    setListItems(prev => [...prev, currentInput]);

    if (!postId) {
      fetch("http://localhost:5000/addFirstItem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item: currentInput,  }),
      })
        .then(res => res.json())
        .then(result => {
          setPostId(result.data.insertedId); 
        });
    } else {
      fetch(`http://localhost:5000/addNewItems/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item: currentInput }),
      });
    }
  }


  function editItem(i) {
    const newValue = prompt("Edit Text");
    if (!newValue || newValue.trim() === "") return;
    setListItems((prevItems) =>
      prevItems.map((item, index) => (index === i ? newValue : item))
    );

    if (listItems.length === 0) return
    fetch(`http://localhost:5000/editListItems/${postId}/${i}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value : newValue }),
    });
  }

  function deleteItem(i) {
      fetch(`http://localhost:5000/deleteListItem/${postId}/${i}`,{
        method: "DELETE",
      }).then(res=> res.json())
        .then(result => {
          if(result.status) {setListItems(result.data)}
        })
  }
  return (
    <div>
      <div>
        <h1>Todo List With Backend</h1>
      </div>
      <div>
        <form onSubmit={addToList}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your text..."
          />
          <button>Add Text</button>
        </form>
      </div>
      <div>
        <ul>
          {listItems.map((item, i) => (
            <li key={i}>
              {item}
              <button onClick={() => editItem(i)}>Edit</button>
              <button onClick={() => deleteItem(i)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
