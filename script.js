var ov=document.querySelector(".popup-overlay");
var box=document.querySelector(".popup-box");
var add=document.getElementById("add-popup-button");
add.addEventListener("click",function(){
    ov.style.display="block"
    box.style.display="block"
});
    
    var cance =document.getElementById("cance-popup")
    cance. addEventListener("click",function(event){
        event.defaultPrevented()
        ov.style.display="none"
    box.style.display="none"

    });
    //select container,add-book,book-title-input,book-author-input,book-description-book
    var container=document.querySelector(".container") ;
     var addbook=document.getElementById("add-book");//class
    var booktitle=document.getElementById("book-title-input");
    var bookauthor=document.getElementById("book-author-input");
    var bookdes=document.getElementById("book-description-input");
 addbook.addEventListener("click",function(event){//avoid refresh while click button
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
    <h5>${bookauthor.value}</h5>
    <p>${bookdes.value}</p>
<button onclick="deletebook(event)">Delete</button> `;
container.append(div)
 ov.style.display="none"
    box.style.display="none"

 });
 function deletebook(event){
    event.target.parentElement.remove();
 }