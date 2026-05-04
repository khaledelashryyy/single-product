// document.querySelector("#red").addEventListener("click", function(){

// document.querySelector("#demo").style.color = "red";
// });

// document.querySelector("#green").addEventListener("click", function(){

// document.querySelector("#demo").style.color = "green";
// });

// document.querySelector("#blue").addEventListener("click", function(){

// document.querySelector("#demo").style.color = "blue";
// });





document.querySelectorAll(".pen").forEach(function(item){
    item.onclick = function(){
        document.querySelector("#demo").style.color = item.dataset.color;
    }
})


// ==============================================================


document.querySelector("#valid").addEventListener("submit", function(event){

    if(document.querySelector("#tasks").value == ""){
        alert("Please enter your task");
        event.preventDefault();
    }
    else{
         var tasks = document.querySelector("#tasks").value;
    var result = document.querySelector("#result");
    var myLi = document.createElement("li");
    myLi.innerHTML = tasks;
    result.append(myLi);
    document.querySelector("#tasks").value = "";    
    event.preventDefault();
    }
   









})