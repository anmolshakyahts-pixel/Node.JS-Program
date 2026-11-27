function task(name, delay) {
    return new Promise((resolve) => {
  setTimeout(() => { resolve(name + " completed");}, delay);
    });
}
async function runTasks() {
    try {
        const results = await Promise.all([
            task("Task 1", 1000),
            task("Task 2", 2000),
            task("Task 3", 1500)
        ]);
        console.log(results);
    } catch (error) {
        console.log("Error:", error.message);
    }
}
runTasks();
