let inputs=document.getElementsByTagName("input")[0];
function lengths(){
console.log(inputs.value.length);
inputs.addEventListener("input",()=>{
  if(inputs.value=="mobiles"){
    let orderlist=document.createElement("ol")
    orderlist.innerHTML=`<li>Redmi</li>
    <li>Samsung</li> <li>Vivo</li> <li>Oppo</li> <li>Realme</li>`;             
    document.getElementsByTagName("body")[0].appendChild(orderlist);
}
})
}