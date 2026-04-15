const sidebar = document.getElementById('sidebar');
const menu = document.getElementById('menu');

menu.addEventListener('click',()=>{
    sidebar.classList.toggle('menu-toggle')
})