let todoList = [], size = 0

document.getElementById("btn").addEventListener("click", () => {
    let input = document.getElementById("task").value
    // if (input.trim() === "") return  // stop empty tasks
    createTask(input)
})

function objCreation(id, text) {
    this.id = id
    this.text = text
    this.date = time()
    this.isComplete = false
}

function createTask(text) {
    let id = "t" + (todoList.length + 1)  // fix brackets
    todoList[size] = new objCreation(id, text)
    display(id, text, todoList[size].date)
    ++size
}

function completeTask(id) {

    let foundTodo = null

    for (let i = 0; i < todoList.length; i++) {

        if (todoList[i].id === id) {
            foundTodo = todoList[i]
            break
        }
    }

    foundTodo.isComplete = true
    console.log(foundTodo.text + " is complete!")
}

function display(id, text, date) {
    let list = document.querySelector(".list")
    let li = document.createElement("li")
    let checkbox = document.createElement("input")
    let divText = document.createElement("div")
    let divDate = document.createElement("div")

    checkbox.setAttribute("type", "checkbox")
    checkbox.setAttribute("data-id", id)       // link checkbox to todo
    checkbox.addEventListener("change", function() {
        if (this.checked) {
            completeTask(this.getAttribute("data-id"))
        }
    })

    divText.textContent = text
    divDate.textContent = date

    li.appendChild(checkbox)
    li.appendChild(divText)
    li.appendChild(divDate)
    list.appendChild(li)
}

function time() {
    let now = new Date()
    let hours = now.getHours()
    let minutes = now.getMinutes()
    if (minutes < 10) minutes = "0" + minutes
    return hours + ":" + minutes
}