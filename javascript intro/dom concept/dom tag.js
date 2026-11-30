function changebg(){
    let btn=document.getElementsByTagName("button")[0];
    if(btn.textcontent=="Click"){
      btn.textcontent="Here"
    btn.style.background="white"
    btn.style.color="black"
}
else{
     btn.textcontent="Click"
    btn.style.background="black"
    btn.style.color="white"
}
}