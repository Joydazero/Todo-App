import React from "react";

function Title( {titleName,setTitleName, titleNum, setCounter,counter, todoList }) {
    return(
     <>
    <h2 className="todo-title">{titleName}        
    의 To-do List<span class="todo-num">{todoList.length}</span></h2>
    </>
    )
}
export default Title;
