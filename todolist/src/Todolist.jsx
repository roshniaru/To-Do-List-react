import React from 'react'
import {useState} from 'react'
function Todolist() {

const [tasks,setTask] =useState([]);
const [newTask,setNewTask] =useState("");
function handleInputChange(event){
    setNewTask(event.target.value);

}
function addTask()
{
    if(newTask.trim() !=="")
    {
setTask(t =>[...t,newTask]);
setNewTask("")
    }
}
  return (
  <div className='todolist'>
    <h1>To-Do-List</h1>
    <div>
        <input type='text'
        placeholder="Enter a task..."
        value={newTask}
        onChange={handleInputChange}></input>
        <button 
        className='addbutton' onClick={addTask}>Add Task</button>
    </div>
    <ol>
        {tasks.map((task,index) =>
        <li key={index}>
            <span className='text'>{task}</span>
        </li>
        )}
    </ol>

  </div>
  )
}

export default Todolist