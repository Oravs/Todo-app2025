const inputBox= document.getElementById("add-input")
const itemList=document.getElementById("itemList")
const num=document.getElementById("count")

function addItem(){
    //alert if input is empty
    if (inputBox.value === '') {
        document.getElementById("theForm").style.border = '3px solid red';
        alert("Write something!");
    } else {
        inputBox.style.border = '';
        //create and append the li element with input value
        let li=document.createElement("li");
        li.textContent = inputBox.value;
        itemList.appendChild(li);
        //create and append the span 
        let span=document.createElement("span");
        li.appendChild(span);
    }
    //empty the input field after use and store data to local storage
    inputBox.value="";
    storeData();
}
//add eventlistner for completing/deleting items from list
itemList.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        storeData()
    }else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        storeData();
    }
},false)

//storing and calling the list from localstorage
function storeData(){
    localStorage.setItem("item",itemList.innerHTML);
}
function showPrevious(){
    itemList.innerHTML=localStorage.getItem("item")
}
showPrevious()

//shows all the list items
function showAll(){
    const items = itemList.getElementsByTagName('li');
    for (let i = 0; i < items.length; i++) {
        items[i].style.display = '';
    }
}
//shows unfinished listi items
function showUnclicked(){
    const items = itemList.getElementsByTagName('li');
    for (let i = 0; i < items.length; i++) {
        items[i].style.display = items[i].classList.contains('checked') ? 'none' : '';
    }
}
//shows clicked list items
function showClicked(){
    const items = itemList.getElementsByTagName('li');
    for (let i = 0; i < items.length; i++) {
        items[i].style.display = items[i].classList.contains('checked') ? '' : 'none';
    }
}
// clear the list and localstorage
function clearAll(){
    itemList.innerHTML = '';
    localStorage.removeItem('item');
    if (num) num.textContent = '0';
    updateCounter();
}
//updates the counter, displaying the amount of shown li items
function updateCounter(){
    if (!num) return;
    const visible = [...itemList.querySelectorAll('li')]
        .filter(li => getComputedStyle(li).display !== 'none').length;
    num.innerHTML = `Total: ${visible}`;
}
//updates the counter when the elements get added, removed or changed
new MutationObserver(updateCounter).observe(itemList, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class']
});

updateCounter();
