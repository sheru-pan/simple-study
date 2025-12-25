const showAndHide = document.getElementById('show-and-hide');
const clearRepeat = document.getElementById('clear-repeat');
const suggestionWord = document.getElementById('suggestion-word');
const clearSetRandom = document.getElementById('clear-set-random');
const setTime = document.getElementById('set-time');
const userTextArea = document.getElementById('userTextArea');
const answerTextHide = document.getElementById('answer-text-hide');
let myText = '';   // <-- must be let
let userTextCount = 0;

userTextArea.addEventListener('keyup', function (event) {

    // ignore control keys
    if (event.key.length > 1 && event.key !== "Enter" && event.key !== "Backspace") {
        return;
    }


    myText = userTextArea.innerHTML
        .replace(/<span id="hits"[^>]*>.*?<\/span>/, "")
        .replace(/&nbsp;|\u00A0/g, "");

    var get_sugget_val = SuggestFun(
        answerTextHide.textContent,
        set_id = userTextCount,
        stap = 2,
        textOrder = 'suggest',
    )
    // console.log(get_sugget_val)

    var get_user_val = SuggestFun(
        myText,
        set_id = userTextCount,
        stap = 2,
        textOrder = 'user',
    )

    userTextCount = get_user_val['tCount'] - 1
    // console.log(get_user_val, '===', get_sugget_val, '====', userTextCount)

    if (myText.length == 0 && event.key == 'Backspace') {
        userTextCount = 0
        userTextArea.querySelectorAll("span").forEach(e => e.remove());
    }
    if (myText.length == 1) {
        // userTextArea.querySelectorAll("#hits").forEach(e => e.remove());
        userTextArea.querySelectorAll("span").forEach(e => e.remove());
        if (suggestionWord.checked) {
            userTextArea.insertAdjacentHTML("beforeend", `<span id="hits" style="color:#aaa"> ${get_sugget_val['text']}</span>`);
        }
        bgColor(attrB = userTextArea)
    }
    if (userTextArea.innerHTML.includes("&nbsp;") && get_sugget_val['tCount'] !== userTextCount) {
        // console.log('set value')
        // userTextArea.querySelectorAll("#hits").forEach(e => e.remove());
        userTextArea.querySelectorAll("span").forEach(e => e.remove());
        if (suggestionWord.checked) {
            userTextArea.insertAdjacentHTML("beforeend", `<span id="hits" style="color:#aaa"> ${get_sugget_val['nextText']}</span>`);
        }
        bgColor(attrB = userTextArea)
    }
    if (answerTextHide.textContent.slice(0, myText.length).toLocaleLowerCase() != myText.toLocaleLowerCase()) {
        bgColor(attrB = userTextArea, order = "danger")
    }
    if (answerTextHide.textContent.slice(0, myText.length).toLocaleLowerCase() == myText.toLocaleLowerCase()) {
        bgColor(attrB = userTextArea)
    }
    if (answerTextHide.textContent.toLocaleLowerCase() == myText.toLocaleLowerCase()) {
        bgColor(attrB = userTextArea, order = "success")
        // userTextArea.querySelectorAll("#hits").forEach(e => e.remove());
        userTextArea.querySelectorAll("span").forEach(e => e.remove());
        if (clearRepeat.checked) {
            setTimeout(ClearTextArea, setTime.value);
        }
        if (clearSetRandom.checked) {
            setTimeout(ClearTextArea, setTime.value);
            setTimeout(randomClick, 500);
        }
    }
})

function bgColor(attrB, order = NaN) {
    if (order == "success") {
        attrB.classList.remove("bg-white", "bg-danger");
        attrB.classList.add("bg-success");
    } else if (order == "danger") {
        attrB.classList.remove("bg-white", "bg-success");
        attrB.classList.add("bg-danger");
    } else {
        attrB.classList.remove("bg-danger", "bg-success");
        attrB.classList.add("bg-white");
    }
}

function SuggestFun(text, set_id = 0, stap = 2, textOrder = 'suggest') {
    // text = text.trim().split(' ').slice(0, 3).join(' ')
    var textList = text.trim().split(' ')
    if (textOrder == 'suggest') {
        // console.log(textList.length)
        return {
            'text': textList[set_id],
            'tCount': (textList.length) ? textList.length - 1 : 0,
            // 'nextText': textList.slice(set_id, set_id + stap).join(' '),
            'nextText': textList[set_id + 1] || "",
            'status': (textList[set_id] === textList[-1]) ? "stop" : "running"
        }
    } else {
        return {
            'text': (textList[set_id]) ? textList[set_id] : "",
            'tCount': textList.length || 0,
            'lText': (textList[set_id]) ? textList[set_id].length : 0
        }
    }
}

function ClearTextArea() {
    myText = '';
    userTextCount = 0;
    userTextArea.textContent = '';
    bgColor(attrB = userTextArea)
}

// Add an event listener to the checkbox to toggle visibility
showAndHide.addEventListener('change', function () {
    if (showAndHide.checked) {
        answerTextHide.hidden = false;  // Show the text
    } else {
        answerTextHide.hidden = true;   // Hide the text
    }
});

clearSetRandom.addEventListener('change', function () {
    if (clearSetRandom.checked){
        document.getElementById('set-time').disabled = false;
    } else {
        document.getElementById('set-time').disabled = true;
    }
});