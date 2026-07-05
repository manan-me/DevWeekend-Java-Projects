const count=document.querySelector(".count")
const countminus=document.querySelector("#countminus")
const countplus=document.querySelector("#countplus")


countminus.addEventListener('click', (e)=>{
   e.preventDefault()
   let current = parseInt(count.innerHTML)
    if(current > 0){                          
        count.innerHTML = current - 1
}})
countplus.addEventListener('click', (e)=>{
   e.preventDefault()
   count.innerHTML=parseInt(count.innerHTML)+1
})