/**@module fetchData */

/**
 * 
 * @returns 
 */

async function getData() {
    const url = "http://localhost:7000/todos"
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json()
        return json
    } catch (error) {
        console.error(error.message);
        return null;
    }
}


/**
 * 
 * @param {*} id
 * @returns 
 */
async function deleteData() {
    const url = `http://localhost:7000/todos/${id}`;
    try {
        const response = await fetch(url)
            method: 'DELETE',
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json()
        return json
    } catch (error) {
        console.error(error.message);
        return null;
    }
}



export {
    getData
};