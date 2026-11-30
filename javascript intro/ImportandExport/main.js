import { add, age, alertbg, bg, clg, name } from "./export.js";

console.log(add(70,40));
console.log(name,age,clg);

window.bg=bg;

let call= document.getElementsByTagName("p")[0];
call.addEventListener("load",alertbg());