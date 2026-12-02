const { simulate } = require('./dataService');

async function getCalender() {
    return simulate(["Winter Fair - 12/7", "No Club Activities - 12/8"], 800)
};

async function getConfirm() {
    return simulate(["Exam Approx. Friday - 12/4", "Exam confirmed - 12/4"], 1200)
};

async function getDues() {
    return simulate(["Deadline extended to 12AM - 12/4", "Deadline Today at 12AM - 12/1"], 1500)
};

async function attempt(fn) {
    try {
        return { ok: true, data: await fn() }
    } catch (err) {
        return { ok: false, error: err.message }
    }
}

async function runSeq() {
    const start = performance.now()
    const calender = await attempt(getCalender)
    const confirm = await attempt(getConfirm)
    const dues = await attempt(getDues)
    return { calender, confirm, dues, time: performance.now() - start}
}

async function runPara(){
    const start = performance.now()
    const [calender, confirm, dues] = await Promise.allSettled([
        attempt(getCalender), 
        attempt(getConfirm),
        attempt(getDues)])
    return { calender, confirm, dues, time: performance.now() - start}
};

module.exports = { getCalender, getConfirm, getDues, runSeq, runPara};