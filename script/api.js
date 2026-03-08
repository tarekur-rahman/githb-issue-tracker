let allIssues = []

const container = document.getElementById("issues-container")
const issueCount = document.getElementById("issue-count")

const allBtn = document.getElementById("all-btn")
const openBtn = document.getElementById("open-btn")
const closedBtn = document.getElementById("closed-btn")

const searchInput = document.getElementById("search-input")
const newIssueBtn = document.getElementById("new-issue-btn")

let currentFilter = "all"

const loadIssues = () => {
fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
.then(res => res.json())
.then(data => {
allIssues = data.data
showAll()
})
}

const displayIssues = (issues) => {

container.innerHTML = ""
issueCount.innerText = issues.length

issues.forEach(issue => {

let labelsHTML = ""

issue.labels.forEach(label => {
labelsHTML += `
<span class="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
${label}
</span>
`
})

let priorityColor = ""

if(issue.priority === "high"){
priorityColor = "text-red-500 bg-red-100"
}
else if(issue.priority === "medium"){
priorityColor = "text-yellow-600 bg-yellow-100"
}
else{
priorityColor = "text-gray-600 bg-gray-200"
}

let statusColor = issue.status === "open"
? "text-green-600 bg-green-100"
: "text-gray-500 bg-gray-200"

const div = document.createElement("div")

div.innerHTML = `
<div class="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">

<div class="flex justify-between items-center mb-3">

<span class="text-xs font-semibold px-2 py-1 rounded ${priorityColor}">
${issue.priority.toUpperCase()}
</span>

<span class="text-xs font-semibold px-2 py-1 rounded ${statusColor}">
${issue.status}
</span>

</div>

<h2 class="text-lg font-bold text-gray-800">
${issue.title}
</h2>

<p class="text-gray-500 text-sm mt-2">
${issue.description}
</p>

<div class="flex gap-2 mt-4 flex-wrap">
${labelsHTML}
</div>

<div class="border-t mt-4 pt-3 text-sm text-gray-400 flex justify-between">
<p>#${issue.id} by ${issue.author}</p>
<p>${new Date(issue.createdAt).toLocaleDateString()}</p>
</div>

</div>
`

container.appendChild(div)

})

}

const setActiveButton = (btn) => {

allBtn.classList.remove("bg-purple-600","text-white")
openBtn.classList.remove("bg-purple-600","text-white")
closedBtn.classList.remove("bg-purple-600","text-white")

btn.classList.add("bg-purple-600","text-white")

}

const showAll = () => {
currentFilter = "all"
setActiveButton(allBtn)
applyFilters()
}

const showOpen = () => {
currentFilter = "open"
setActiveButton(openBtn)
applyFilters()
}

const showClosed = () => {
currentFilter = "closed"
setActiveButton(closedBtn)
applyFilters()
}

const applyFilters = () => {

let filtered = allIssues

if(currentFilter === "open"){
filtered = filtered.filter(issue => issue.status === "open")
}

if(currentFilter === "closed"){
filtered = filtered.filter(issue => issue.status === "closed")
}

const searchText = searchInput.value.toLowerCase()

if(searchText){
filtered = filtered.filter(issue =>
issue.title.toLowerCase().includes(searchText)
)
}

displayIssues(filtered)

}

allBtn.addEventListener("click", showAll)
openBtn.addEventListener("click", showOpen)
closedBtn.addEventListener("click", showClosed)

searchInput.addEventListener("input", applyFilters)
newIssueBtn.addEventListener("click", applyFilters)

loadIssues()