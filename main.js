// This some elements we want.
const button = document.querySelector("button");
const form = document.querySelector("form");
const list = document.getElementById("list");
const taskname = document.getElementById("taskName");


list.addEventListener("click", (eo) => {

// The actions on teh task card.
switch (eo.target.className) {

    // to delete task card.
    case "icon-trash icon":
        eo.target.parentElement.parentElement.remove();
        break;

    // to finish the task and make it the last in the list and make line through.
    case "icon-angry2 icon":
        eo.target.classList.add("dn");
        eo.target.parentElement.parentElement
            .getElementsByClassName("task-text")[0]
            .classList.add("finish");

        eo.target.parentElement
            .getElementsByClassName("icon-heart icon")[0]
            .classList.remove("dn");

        list.append(eo.target.parentElement.parentElement);
        break;

    // to restore the task.
    case "icon-heart icon":
        eo.target.classList.add("dn");
        eo.target.parentElement
            .getElementsByClassName("icon-angry2 icon")[0]
            .classList.remove("dn");

        eo.target.parentElement.parentElement
            .getElementsByClassName("task-text")[0]
            .classList.remove("finish");
        break;

    // to make the task the first in the list.
    case "icon-star icon":
        eo.target.classList.add("orange");
        list.prepend(eo.target.parentElement);
        break;

    // to remove the priority of the task. 
    case "icon-star icon orange":
        eo.target.classList.remove("orange");
        list.prepend(eo.target.parentElement);
        break;
}
});

// to submit the words in the textbox.
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (taskName.value.trim() === "") {
        alert("You should give the name to the task!");
        return;
    }

    // Create elements safely
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    const star = document.createElement("span");
    star.className = "icon-star icon";

    const text = document.createElement("p");
    text.className = "task-text";
    text.textContent = taskName.value;

    const iconsDiv = document.createElement("div");

    const trash = document.createElement("span");
    trash.className = "icon-trash icon";

    const angry = document.createElement("span");
    angry.className = "icon-angry2 icon";

    const heart = document.createElement("span");
    heart.className = "icon-heart icon dn";

    // Append elements
    iconsDiv.append(trash, angry, heart);
    taskDiv.append(star, text, iconsDiv);
    list.append(taskDiv);

    taskName.value = "";
});