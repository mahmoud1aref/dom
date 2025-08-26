

document.querySelector("#formList").addEventListener("submit", toDoList);

function toDoList(event) {

    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");   //ul

    if (works == "") {
        alert("Enter Value");
        event.preventDefault();
    } else {
        var myLi = document.createElement("li");     //<li></li>
        myLi.innerHTML = works;
        myLi.style.position = "relative";
        myLi.style.paddingRight = "25px";
       


        var delSpan = document.createElement("span");
        delSpan.innerHTML = "&times;";
        delSpan.style.color = "red";
        delSpan.style.cursor = "pointer";
        delSpan.style.position = "absolute";
        delSpan.style.right = "5px";

        delSpan.addEventListener("click", function () {
            myLi.remove();
        });

        myLi.appendChild(delSpan);

        result.appendChild(myLi);

        document.querySelector("#works").value = "";
        event.preventDefault();
    }
}
