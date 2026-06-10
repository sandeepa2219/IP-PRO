$(document).ready(function(){

  $("#loadTrees").click(function(){

    $("#treeData").html("Loading...");

    $.ajax({
      url: "trees.json",
      method: "GET",
      dataType: "json",

      success: function(data){

        let output = "";

        data.forEach(function(tree){
          output += `
            <div style="margin:10px 0; padding:10px; background:#f5f5f5; border-radius:8px;">
              <h3>${tree.name}</h3>
              <p>Price: $${tree.price}</p>
            </div>
          `;
        });

        $("#treeData").html(output);

      },

      error: function(){
        $("#treeData").html("<p style='color:red;'>❌ Data load failed</p>");
      }

    });

  });

});

//<-- Made by: Tamanna Islam Tanni | ID 0222420005101253--> 
