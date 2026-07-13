
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import { useState } from "react";

// isso aqui é um componente
// Ele é feito em JSX, uma mistura de javaScript com html
// function App(){
//   // const messagem = " Olá,  Walisson! Você vai conseguir desenvolver o seu porfólio! ";
//   // State é uma variável que quando alterado atualiza a tela
//   // Usado pra fazer uma reação diante de uma ação do usuário
//   const [messagem, setMessagem] = useState("Ninguém me clicou!");
//   return (
//     <div>
//       <h1> {messagem}</h1>
//       <button onClick={
//         () =>
//           { if(messagem == "Ninguém me clicou!"){
//             setMessagem("Fui clicado!");
//           } else {
//             setMessagem("Ninguém me clicou!");
//           }

//             }
//       }>
//         Mudar a menssagem!
//       </button>
//     </div>
//   );
// }

function App() {

  const [tasks, setTasks] = useState([
    {
      id:1,
      title: "Estudar história",
      description: 
        "Estudar história para se tornar especialista em história da ditadura no Brasil.",
      isCompleted: false,
    },

    {
      id:2,
      title: "Estudar Matemática",
      description: 
        "Estudar Matemática para se tornar especialista em Cálculo",
      isCompleted: false,
    },

    {
      id:3,
      title: "Estudar Programação",
      description: 
        "Estudar programação para se tornar um cientista de dados.",
      isCompleted: false,
    },
  ])

function onAddTaskSubmmit (title, description){
  const newTask ={
    id: tasks.length +1,
    title: title,
    description: description,
    isCompleted: false,
  };

  setTasks([...tasks, newTask]);

}  

function onTaskClick(taskId){
  const newTasks = tasks.map((task)=> {
    if (task.id == taskId){
      return {...task, isCompleted: !task.isCompleted}
    }
    return task
  });
  setTasks(newTasks);
  }

  

  function onDeleteTaskClick(taskId){
    const newTasks = tasks.filter(task => task.id !== taskId);

    setTasks(newTasks);
  }

  
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6 ">
      <div className=" w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center"> Gerenciador de Tarefas</h1>
        <AddTask onAddTaskSubmmit = {onAddTaskSubmmit} />
        <Tasks tasks = {tasks} onTaskClick = {onTaskClick} onDeleteTaskClick = {onDeleteTaskClick} />
      </div>
    </div>
  );
}

export default App;
