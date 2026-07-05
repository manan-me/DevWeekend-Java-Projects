const completebtn=document.querySelector(".complete-btn")
const deletebtn=document.querySelector(".delete-btn")
const brekfast=document.querySelector("#breakfast")





completebtn.addEventListener('click',()=>{
   brekfast.style.textDecoration="line-through"
   brekfast.style.opacity="0.5"
})
deletebtn.addEventListener('click',()=>{
   deletebtn.closest("li").remove()
})




const input=document.querySelector("#task-input")
const addbtn=document.querySelector("#add-btn")
const tasksli=document.querySelector("#task-list")

addbtn.addEventListener('click',(e)=>{
   e.preventDefault()
   
   const newli=document.createElement("li")
   const span=document.createElement("span")
   span.innerHTML=input.value 
   
   newli.appendChild(span)
   
   compbtn=document.createElement("button")
   compbtn.innerText = "✔ Complete"
   compbtn.classList.add("complete-btn")
   compbtn.addEventListener("click",(e)=>{
    span.style.textDecoration="line-through"
    span.style.opacity="0.5"

   })
   delbtn=document.createElement("button")
   delbtn.innerText = "🗑 Delete"
   delbtn.classList.add("delete-btn")
   delbtn.addEventListener("click",(e)=>{
    newli.remove()

   })
   const btngroup=document.createElement("div")
   btngroup.classList.add("btn-group")

   btngroup.appendChild(compbtn)
   btngroup.appendChild(delbtn)

   newli.appendChild(btngroup)


   tasksli.appendChild(newli)
   input.value=''

})