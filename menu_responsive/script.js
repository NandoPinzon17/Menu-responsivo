const btn_close = document.getElementById('close_menu')
const nav_menu = document.getElementById('nav_menu')

btn_close.addEventListener('click', ()=>{
    nav_menu.classList.toggle('active_menu')
})