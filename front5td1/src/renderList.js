/** renderList */

/**
 * 
 * @param {*} todos 
 * @param {*} container 
 */



function renderList(todos, container) {

    if (todos) {
        const ul = document.createElement('ul');
        container.appendChild(ul);

        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = 'textleft';
            const button = document.createElement('button');
            button.setAttribute('data-key', index);
            button.textContent = 'X';
            li.appendChild(button);
            li.innerHTML += `<b>Task:</b> ${todo.task} | <b>Starting Date:</b> ${todo.date}`;
            ul.appendChild(li);
        });
} else {
    const p = document.createElement('p');
    p.textContent = 'Failed to load todos.';
    container.appendChild(p);
}

container.addEventListener('click', (event) => {
    console.log(event.target.dataset.key);
    const index = event.target.dataset.key;
});
}



export default renderList;