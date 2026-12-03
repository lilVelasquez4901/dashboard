const { simulate } = require('./dataService');
const CRITICAL = ['calender']
const EXTRAS = ['confirm', 'dues']

async function getCalender() {
    return simulate(["Winter Fair - 12/7", "No Club Activities - 12/8"], 800)
};

async function getConfirm() {
    return simulate(["Exam Approx. Friday - 12/4", "Exam confirmed - 12/4"], 1200)
};

async function getDues() {
    return simulate(["Deadline extended to 12AM - 12/4", "Deadline Today at 12AM - 12/1"], 1500)
};

async function attempt(fn) { //If the attempt is successful, return the try attempt, if not, catch the error and return false, doesn't function without trycatch
    try {
        return { ok: true, data: await fn() }
    } catch (err) {
        return { ok: false, error: err.message }
    }
}

function checkCrit(results) {
    const failed = CRITICAL.filter(name => !results[name].ok)
    if(failed.length){
        throw new Error(`Critical error detected. Service ${failed.join(', ')} failed.`)
    }
}

async function runSeq() {
    const start = performance.now()
    const calender = await attempt(getCalender)
    if (!calender.ok) throw new Error(`Critical Service failed: Calender`)
    const confirm = await attempt(getConfirm)
    const dues = await attempt(getDues)
    const results = { calender, confirm, dues }
    checkCrit(results)
    return { ...results, time: performance.now() - start}
}

async function runPara(){
    const start = performance.now()
    const [calender, confirm, dues] = await Promise.all([
        attempt(getCalender), attempt(getConfirm), attempt(getDues)
    ])
    const results = { calender, confirm, dues }
    checkCrit(results)
    return { ...results, time: performance.now() - start}
};

module.exports = { getCalender, getConfirm, getDues, runSeq, runPara};