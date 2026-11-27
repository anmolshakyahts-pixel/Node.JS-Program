function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received successfully!");
        }, 2000);
    });
}

async function displayData() {
    const message = await getData();
    console.log(message);
}

displayData();
