import { useState } from "react";

import "../App.css";
import { ToastContainer, toast } from 'react-toastify';

const Home = () => {
  const [todo, settodo] = useState({ title: "", dis: ""});

  const [todos, settodos] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  

  const nahid = (e) => {
    settodo({ ...todo, title: e.target.value });
  };
  const nahid1 = (e) => {
    settodo({ ...todo, dis: e.target.value });
  };
  

  const AddTodo = () => {
    settodos([...todos, todo]);
    settodo({
      title: "",
      dis: "",
    });
  };

  const onSubmit = (e) => {
    e.perventDefault();
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    settodos(newTodos);
  };

  const editTodo = (index) => {
    setEditIndex(index);

    settodo({
      title: todos[index].title,
      dis: todos[index].dis,
    });
  };

  const updateTodo = () => {
    const newTodos = [...todos];

    newTodos[editIndex] = todo;

    settodos(newTodos);

    setEditIndex(null);

    settodo({
      title: "",
      dis: "",
    });
  };

  const handle=()=>{
    toast("Add Successfully");
  }
  const handle1=()=>{
    toast('Delete Successfully')
  }

  

  return (
    <div>
      <h1 style={{textAlign:'center'}}>User Management App</h1>
      <form action="" onSubmit={onSubmit} className="nahid">
        <label>Username:</label>
        <input
          type="text"
          name="title"
          id="title"
          value={todo.title}
          onChange={nahid}
          placeholder="you name" 
      
        />
        <br /> <br />
        <label>Email:</label>
        <input
          type="email"
          name="dis"
          id="dis"
          value={todo.dis}
          onChange={nahid1} required
          placeholder="you email"
         
        /> <br /> <br />
       <div>
         {
        editIndex === null ? (
        <button className="add-user" type="button" onClick={()=>{AddTodo();handle();}}>
          Add User
        </button>
        ) 
        :(
        <button className="add-user" type="button" onClick={()=>{updateTodo();handle();}}>
          Update User
        </button>
        )
      }
       <ToastContainer />
       </div>
      </form>

      <div className="flex">
        {todos.map((item, index) => (
          <article key={index}>
            <div className="mona">
              
              <div>
            <p>{item.title}</p>
            <p>{item.dis}</p>
            </div>

          <div className="margin">
            <button className="edit" onClick={() => editTodo(index)}>Edit</button>

            <button type="button" className="edit" onClick={() =>{deleteTodo(index);handle1();}}>
              Delete
            </button>

          </div>

            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Home;
