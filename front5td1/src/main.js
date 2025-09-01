import './style.css'
import {
  getData
} from './fetchData.js';
import renderList from './renderList.js';

const todos = await getData();

console.log(todos);

const container = document.querySelector('#app');


renderList(todos, container);

//ul.innerHTML = data.map(todo => `<li class= textleft><button>X</button><b>Task:</b> ${todo.task} | <b>Starting Date:</b> ${todo.date}</li>`).join("");