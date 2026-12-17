let myinput=document.getElementById("myInput")
let myul=document.getElementById("myUl")
let btn=document.getElementById('btn')
let removebtn=document.getElementById("removebtn")


myul.innerText=localStorage.getItem('mydata')

removebtn.addEventListener('click',()=>{
myul.innerText=localStorage.removeItem('mydata')
myul.innerText=""
})

btn.addEventListener('click',()=>{
    localStorage.setItem('mydata',myinput.value)
    myul.innerText=myinput.value
})