
    import { useState, useEffect } from "react";
    import API from "../components/api";

    function Tasks() {

        const [tasks, setTasks] = useState([]);

        const [formData, setFormData] = useState({
            title: "",
            description: ""
        });

        const [editId, setEditId] = useState(null);
        const [error, setError] = useState("");
        const [deletingId, setDeletingId] = useState(null);

        const token = localStorage.getItem("token");

        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };

        // GET TASKS
        const getTasks = async () => {
            try {
                const response = await API.get(
                    "/api/tasks",
                    config
                );

                setTasks(response.data.data);

            } catch (error) {
                console.log(error.response?.data);
                setError("Unable to fetch tasks");
            }
        };

        useEffect(() => {
            getTasks();
        }, []);

        // HANDLE INPUT
        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value
            });
        };

        // CREATE / UPDATE TASK
        const handleSubmit = async (e) => {
            e.preventDefault();

            try {

                if (editId) {

                    await API.put(
                        `/api/tasks/${editId}`,
                        formData,
                        config
                    );

                    setEditId(null);

                } else {

                    await API.post(
                        "/api/tasks",
                        formData,
                        config
                    );

                }

                setFormData({
                    title: "",
                    description: ""
                });

                setError("");
                getTasks();

            } catch (error) {
                console.log(error.response?.data);
                setError("Unable to save task");
            }
        };

        // EDIT TASK
        const handleEdit = (task) => {

            setEditId(task._id);

            setFormData({
                title: task.title,
                description: task.description || ""
            });

        };

        // UPDATE STATUS
        const handleComplete = async (task) => {

            try {

                await API.put(
                    `/api/tasks/${task._id}`,
                    {
                        title: task.title,
                        description: task.description,
                        status: "Completed"
                    },
                    config
                );

                getTasks();

            } catch (error) {
                console.log(error.response?.data);
                setError("Unable to update task");
            }

        };

        // DELETE TASK
        const handleDelete = async (taskId) => {

            if (deletingId !== null) return;

            try {

                setDeletingId(taskId);

                await API.delete(
                    `/api/tasks/${taskId}`,
                    config
                );

                getTasks();

            } catch (error) {
                console.log(error.response?.data);
                setError("Unable to delete task");
            } finally {
                setDeletingId(null);
            }

        };

        return (

            <div className="task-page">

                <h2>My Tasks</h2>

                {error && <p className="task-error">{error}</p>}

                <form className="task-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Enter task title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="description"
                        placeholder="Enter description"
                        value={formData.description}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        {editId ? "Update Task" : "Create Task"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditId(null);
                                setFormData({
                                    title: "",
                                    description: ""
                                });
                            }}
                        >
                            Cancel
                        </button>
                    )}

                </form>

                <div className="task-list">

                    <h3>My Task List</h3>

                    {tasks.length === 0 ? (

                        <p>No tasks available</p>

                    ) : (

                        tasks.map((task) => (

                            <div className="task-card" key={task._id}>

                                <h4>{task.title}</h4>

                                <p>{task.description}</p>

                                <span className="task-status">
                                    {task.status}
                                </span>

                                <div className="task-buttons">

                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(task)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="complete-btn"
                                        onClick={() => handleComplete(task)}
                                        disabled={task.status === "Completed"}
                                    >
                                        Complete
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(task._id)}
                                        disabled={deletingId !== null}
                                    >
                                        {deletingId === task._id ? "Deleting..." : "Delete"}
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        );

    }

    export default Tasks;
