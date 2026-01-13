import { useState } from "react";

function App() {
  const [list, setList] = useState([]);
  const [input, setInput] = useState("");
  const [input2, setInput2] = useState("");

  const handleInput = (e) => {
    setInput(e.target.value);
  };
  const handleInput2 = (e) => {
    setInput2(e.target.value);
  };
  const handleClick = () => {
    const arr = [...list];
    arr.push({
      input: input,
      input2: input2,
    });

    console.log(list);

    setList(arr);
    setInput("");
    setInput2("");
  };
  const handleDelete = (id) => {
    console.log(id);
    const arr = [...list];
    arr.splice(id, 1);
    setList(arr);
  };

  // const handleEdit = (id) => {

  // }
  return (
    <>
      <input onChange={handleInput} type="text"  value={input}/>
      <input onChange={handleInput2} type="text" value={input2} />
      <button onClick={handleClick}>Submit</button>
      {list.map((item, index) => (
        <div>
          <p>
            {item.input} ======= {item.input2}
          </p>
          <button onClick={() => handleDelete(index)}>Delete</button>
          {/* <button onClick={() => handleEdit(index)}>Edit</button> */}
        </div>
      ))}
    </>
  );
}

export default App;
