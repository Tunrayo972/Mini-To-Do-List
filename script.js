function showToast(text,bgColor="#000",colour="#fff", grav='bottom'){
    Toastify({
        text: text,
        duration: 3000,
        newWindow: true,
        close: true,
        gravity: grav, 
        position: "right", 
        stopOnFocus: true, 
        style: {
        background: bgColor,
        color: colour
        },
        onClick: function(){} 
        }).showToast();
}
var allItems = []
var EditIndex;


function addItem(){
    if(Item.value != ""){
        allItems.push(Item.value)
        showToast(`${Item.value} added sucessfully!`,'green',"#fff")
        document.getElementById('Item').value = ''
        console.log(allItems);
        displayitems()
    } else{
        showToast("Input cannot be empty","red","#fff",'top')
    }
}
function displayitems() {
    showItems.innerHTML = ''
   /* for(i=0; i<allItems.length;i++){
        var data = allItems[i]
        showItems.innerHTML += `<p>${i+1}. ${data}</p>`
}*/
allItems.map((data, index) =>{
    showItems.innerHTML += `<p>${index + 1}.${data}</p>
    <button onclick="Del(${index})" class="btn btn-danger">Delete </button>
    <button onclick="editItems(${index})" data-bs-toggle="modal" data-bs-target="#exampleModal" class="btn btn-success">Edit</button>`
    
})
}

function Del(i) {
    console.log(i);
    var sure = confirm("Are you sure you want to delete")
    console.log(sure);
    if(sure == true) {
        allItems.splice(i,1)
        displayitems()
        showToast(`Deleted successfully!`, 'green', '#fff', "top")
    } else {
        displayItems()
    }
}
// function editItems(){
    
// }

// function editGangan(){

// }



/*var food = ["rice","beans","garri","fish"]
for (i=0;i<food.length;i++){
    showItems.innerHTML += `<p>${i+1}.${food[i]}</p>`
}*/
//food.map(()==>{})