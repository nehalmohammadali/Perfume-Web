// toggle menu js
let menutoggle=document.getElementById("menutoggle");
let navitems=document.getElementById("navItems");

menutoggle.addEventListener('click',()=>{
    navitems.classList.toggle('active');
})