$(document).ready(function() {
    const $taskInput = $("#task-input"); 
    const $taskList = $("#task-list");

    $("#add-btn").click(function() {
        const taskText = $taskInput.val().trim(); 
        if (taskText === "") return; 

        const $newTask = $("<li></li>").text(taskText); 
        const $removeBtn = $("<span>X</span>"); 
        $newTask.append($removeBtn); 
        $taskList.append($newTask); 

        $taskInput.val(""); 
    });

    $taskList.on("click", "li", function(e) {
        if ($(e.target).is("span")) return; 
        $(this).toggleClass("completed"); 
    });

    $taskList.on("click", "span", function() {
        $(this).parent().remove(); 
    });

    $taskInput.keypress(function(e) {
        if (e.which === 13) { 
            $("#add-btn").click(); 
        }
    });
});
