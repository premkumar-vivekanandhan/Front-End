function display(){
    fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
    .then(function(response){
        return response.json();
    }).then(function(data){
        console.log(data);
        let result=document.getElementById("result");
        console.log(result);
        for(let datas of data){

            let info=`<tr>
            <td>${datas.postId}</td>
            <td>${datas.id}
            <td>${datas.name}
            <td>${datas.email}
            <td>${datas.body}</td>
            <tr>`
            result.innerHTML+=info;
        }
    })
    .catch(function(response){
        console.log("error"+response)
    })
}