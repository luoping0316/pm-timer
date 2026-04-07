// variables

let workTitle = document.getElementById('work');
let breakTitle = document.getElementById('break');

let workTime = 25; // 默认讨论时长 25 分钟
let breakTime = 5; // 默认休息时长 5 分钟

let seconds = "00";
let intervalId = null;
let isWorking = true;

// 格式化数字补零
const formatTime = (time) => time < 10 && time !== "00" ? `0${time}` : time;

// display
window.onload = () => {
    document.getElementById('minutes').innerHTML = formatTime(workTime);
    document.getElementById('seconds').innerHTML = seconds;

    workTitle.classList.add('active');
}

// start timer
function start() {
    let taskName = document.getElementById('task-name').value.trim();
    if (!taskName) {
        alert('请先输入当前正在讨论的需求名称！');
        document.getElementById('task-name').focus();
        return;
    }

    // change button
    document.getElementById('start').style.display = "none";
    document.getElementById('reset').style.display = "flex";
    document.getElementById('task-name').disabled = true;
    document.getElementById('result-container').style.display = "none";

    // change the time
    seconds = 59;

    let workMinutes = workTime - 1;
    let breakMinutes = breakTime - 1;
    isWorking = true;

    // countdown
    let timerFunction = () => {
        //change the display
        document.getElementById('minutes').innerHTML = formatTime(workMinutes);
        document.getElementById('seconds').innerHTML = formatTime(seconds);

        // start
        seconds = seconds - 1;

        if (seconds < 0) {
            workMinutes = workMinutes - 1;
            
            if (workMinutes < 0) {
                if (isWorking) {
                    // 讨论结束，生成记录文本
                    generateResult(taskName, workTime);
                    
                    // 进入休息阶段
                    workMinutes = breakMinutes;
                    isWorking = false;
                    workTitle.classList.remove('active');
                    breakTitle.classList.add('active');
                } else {
                    // 休息结束，继续下一轮讨论
                    workMinutes = workTime - 1;
                    isWorking = true;
                    breakTitle.classList.remove('active');
                    workTitle.classList.add('active');
                }
            }
            seconds = 59;
        }
    }

    // start countdown
    if(intervalId) clearInterval(intervalId);
    intervalId = setInterval(timerFunction, 1000); // 1000 = 1s
}

// reset and stop timer
function resetTimer() {
    if(intervalId) clearInterval(intervalId);
    
    document.getElementById('start').style.display = "flex";
    document.getElementById('reset').style.display = "none";
    document.getElementById('task-name').disabled = false;
    
    workTitle.classList.add('active');
    breakTitle.classList.remove('active');
    
    document.getElementById('minutes').innerHTML = formatTime(workTime);
    document.getElementById('seconds').innerHTML = "00";
    seconds = "00";
    isWorking = true;
}

// generate the discussion text
function generateResult(taskName, minutes) {
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    
    resultText.innerText = `【${taskName}】讨论耗时${minutes}分钟`;
    resultContainer.style.display = "flex";
}

// copy the text to clipboard
function copyResult() {
    const textToCopy = document.getElementById('result-text').innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
        const copyBtn = document.getElementById('copy-btn');
        const originalText = copyBtn.innerText;
        copyBtn.innerText = "已复制！";
        setTimeout(() => {
            copyBtn.innerText = originalText;
        }, 2000);
    }).catch(err => {
        console.error('复制失败:', err);
        alert('复制失败，请手动复制。');
    });
}