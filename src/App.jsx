import { useState, useEffect } from "react";
import "./App.css";
import Title from "./Title";

function App() {
  const [todoList, setTodoList] = useState([
    { id: 0, content: "123" },
    { id: 1, content: "코딩 공부하기" },
    { id: 2, content: "잠 자기" },
  ]);
  const [ titleName , setTitleName ] = useState("조다영");
  const [ titleNum ,  setTitleNum ] = useState(0);
  const [ counter, setCounter ] = useState(0);
useEffect(() => {
  setCounter(todoList.length);
}, [todoList]);
  return (
    <>
      <div className="todo-wrap">
        <Title titleName={titleName} titleNum={titleNum} setTitleName={setTitleName} counter={counter} setCounter={setCounter} todoList={todoList} setTodoList={setTodoList}/>
        <TodoList todoList={todoList} setTodoList={setTodoList} />
        <hr />
        <TodoInput todoList={todoList} setTodoList={setTodoList} />
      </div>
    </>
  );
}

function TodoInput({ todoList, setTodoList }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <>
      <div className="todo-add-con">
          <input
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <button className="add-btn" id="addBtn"
            onClick={() => {
              const newTodo = { id: Number(new Date()), content: inputValue };
              const newTodoList = [...todoList, newTodo];
              setTodoList(newTodoList);
              setInputValue("");
            }}
          >
            추가하기
          </button>
      </div>
    </>
  );
}

function TodoList({ todoList, setTodoList }) {
  return (
    <ul className="todo-list">
      {todoList.map((todo) => (
        <Todo key={todo.id} todo={todo} setTodoList={setTodoList} />
      ))}
    </ul>
  );
}

function Todo({ todo, setTodoList }) {
  const [editingId, setEditingId] = useState(null); 
  const [inputValue, setInputValue] = useState("");
  const [inputCked, setInputCked] = useState(false); 
  return (
    <li>
      <input type="checkbox" className="todo-ck" id="todoInpCheck" onClick={() => {    setInputCked((ev) => !ev); }}/>      
          {editingId === todo.id ?
            (
              <>
              <span className="todo-con">
              <input
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
              />
              </span>
              </>
            )
            :( 
                <>
              <span className="todo-con">
              - &nbsp;{todo.content}</span></>
            )
          }
      
      <div class="btns">
        <button className="btn btn-edit"
          onClick={() => {
            if ( editingId === todo.id ){
              setTodoList((prev) =>
                prev.map((el) =>
                  el.id === todo.id ? { ...el, content: inputValue } : el
                )
              );
              setEditingId(null)
            }else{

              setEditingId(todo.id);
              setInputValue(todo.content);
            }
            
          }}
        >
          {editingId === todo.id ? "저장" : "수정"}
        </button>
        <button className="btn btn-del"
          onClick={() => {
            if (inputCked) {
              setTodoList((prev) => prev.filter((el) => el.id !== todo.id));
            } else {
              alert("삭제하려면 먼저 체크하세요!");
            }
          }}
        >
          삭제
        </button>
        {inputCked ? <span className="todo-ok">완료</span> : <></>}
      </div>
    </li>
  );
}

export default App;
