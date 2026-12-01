const { simulate } = require('./dataservice')
const dueBar = document.getElementById("dues")
const confirmBar = document.getElementById("confirm")
const calendarBar = document.getElementById("calendar")

const app = express()

async function getCalender() {
    return simulate(["Winter Fair 12/7", "No Club Activities 12/8"], 800)
}

async function getConfirm() {
    return simulate(["Exam Approx. Friday 12/4", "Exam confirmed 12/4"], 1200)
}

async function getDues() {
    return simulate(["Deadline extended to 12AM 12/4", "Deadline Today at 12AM 12/1"], 1500)
}

function barTracker(completed, total, label) {
    

}
module.exports = { getCalender, getConfirm, getDues}