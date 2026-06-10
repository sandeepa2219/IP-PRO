
if(localStorage.getItem("isAdminLoggedIn") !== "true"){
window.location.href = "admin-login.html";
}
function logout(){
    localStorage.removeItem("isAdminLoggedIn");
    window.location.href = "admin-login.html";
}
let trees = JSON.parse(localStorage.getItem("trees")) || [];

const form = document.getElementById("treeForm");
const table = document.getElementById("treeTable");

function renderTrees(){

table.innerHTML = "";

trees.forEach((tree, index)=>{

table.innerHTML += `
<tr>
<td>${tree.name}</td>
<td>$${tree.price}</td>
<td>
<button class="btn btn-danger btn-sm" onclick="deleteTree(${index})">Delete</button>
</td>
</tr>
`;

});

}

form.addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let price = document.getElementById("price").value;
let image = document.getElementById("image").value;

trees.push({
name: name,
price: price,
image: image
});

localStorage.setItem("trees", JSON.stringify(trees));

form.reset();

renderTrees();
});

function deleteTree(index){

trees.splice(index,1);

localStorage.setItem("trees", JSON.stringify(trees));

renderTrees();
}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

renderTrees();