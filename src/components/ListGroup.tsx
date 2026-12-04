
function ListGroup() {
    const items = ["Newyork", "Sanfrancisco", "Chicago", "Los Angeles", "Seattle"];
    const Fruit = ["Apple", "Banana", "Mango"];
    const tasks = ["Read notes", "Practice map()", "Push to GitHub"];

    return (
        <>
            <h2>List Group Component</h2>

            {/* {items.length === 0 && (
                <p>No items to display.</p>
            )}

            {items.length > 0 && (
                <ul className="list-group">
                    {items.map((item) => (
                        <li className="list-group-item" key={item}>
                            {item}
                        </li>
                    ))}
                </ul>
            )} */}

            {Fruit.length === 0 && (
                <p>No fruit to display.</p>
            )}

            {Fruit.length > 0 && (
                <ul className="fruit-list">
                    {Fruit.map((fruit) => (
                        <li className="list-fruit-list" key={fruit}>
                            {fruit}
                        </li>
                    ))}
                </ul>
            )}

            {tasks.length === 0 && (
                <p>No tasks to display.</p>
            )}

            {tasks.length > 0 && (
                <ul className="task-list">
                    {tasks.map((task) => (
                        <li className="task-list-item" key={task}>
                            {task}
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

export default ListGroup;