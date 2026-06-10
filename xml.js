document.addEventListener("DOMContentLoaded", function(){

fetch("data/trees.xml")
.then(response => response.text())
.then(data => {

let parser = new DOMParser();
let xml = parser.parseFromString(data, "text/xml");

let trees = xml.getElementsByTagName("tree");

let output = "";

for(let i = 0; i < trees.length; i++){

let name = trees[i].getElementsByTagName("name")[0].textContent;
let price = trees[i].getElementsByTagName("price")[0].textContent;
let category = trees[i].getElementsByTagName("category")[0].textContent;

output += `
<div style="background:#fff; padding:10px; margin:10px; border-radius:8px;">
<h3>${name}</h3>
<p>Price: $${price}</p>
<p>Category: ${category}</p>
</div>
`;
}

document.getElementById("xmlData").innerHTML = output;

})
.catch(error => {
document.getElementById("xmlData").innerHTML = "XML load failed";
});

});
//<!-- Made by: Tamanna Islam Tanni | ID 0222420005101253--> 