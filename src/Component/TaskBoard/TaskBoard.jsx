import { useState } from 'react';
import AddTask from './AddTask/AddTask';
import NoTaskFound from './NotaskFound/NoTaskFound';
import SearchTask from "./SearchTask/Searchtask";
import TaskAction from "./TaskAction/TaskAction";
import TaskList from "./TaskList/TaskList";

const TaskBoard = () => {
    // const defaultTasks = {
    //     id: crypto.randomUUID(),
    //     title: "Learn react",
    //     description: "i will learn react in learn with sumit and i want to be a react developer ",
    //     tags: ["web", "react", "js"],
    //     priority: "High",
    //     isFavorite: false
    // }


    const [tasks, setTasks] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [taskToUpdate, setToTaskUpdate] = useState(null)

    const handleAddEditTask = (newTask, isAdd) => {
        // console.log("adding a task", newTask);
        // console.log(newTask);
        if (isAdd) {
            setTasks([...tasks, newTask])
        } else {
            setTasks(
                tasks.map((task) => {
                    if (task.id === newTask.id) {
                        return newTask
                    } return task
                })
            )
        }

        setShowAddModal(false)
    };

    const handleEdit = (task) => {
        setToTaskUpdate(task)
        setShowAddModal(true)
    };
    const handleCloseClick = () => {

        setShowAddModal(false);
        setToTaskUpdate(null);
    };
    const handleDelete = (taskId) => {
        const taskAfterDelete = tasks.filter(task => task.id !== taskId);
        setTasks(taskAfterDelete)
    };

    const handleDeleteAll = () => {
        tasks.length = 0;
        setTasks([...tasks]);
    };
    const handleFavorite = (taskId) => {
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        const newTasks = [...tasks];
        newTasks[taskIndex].isFavorite = !newTasks[taskIndex].isFavorite;
        setTasks(newTasks)


    };
    const handleSearch = (searchTerm) => {
        const search = tasks.filter((task) => {
            task.title.toLowerCase().includes(searchTerm.toLowerCase())
        });
        setTasks([...search]);

    };




    return (
        <section className="mb-20" id="tasks">
            {
                showAddModal && <AddTask
                    onSave={handleAddEditTask}
                    taskToUpdate={taskToUpdate}
                    onCloseClick={handleCloseClick}
                ></AddTask>
            }
            <div className="container">
                <div className="p-2 flex justify-end">
                    <SearchTask onSearch={handleSearch}></SearchTask>
                </div>
                <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
                    <TaskAction
                        onAddTask={() => setShowAddModal(true)}
                        onDeleteAll={handleDeleteAll}
                    ></TaskAction>
                    {tasks.length > 0 ?
                        (<TaskList
                            tasks={tasks}
                            onDelete={handleDelete}
                            onEdit={handleEdit}
                            onFav={handleFavorite}
                        ></TaskList>) : (<NoTaskFound></NoTaskFound>)
                    }
                </div>
            </div>
        </section>
    );
};

export default TaskBoard;