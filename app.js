const errorMsg = 'MISSINGNO';
const ansDisplay = document.getElementById('answer');
const expDisplay = document.getElementById('expression');
expDisplay.textContent = '';
ansDisplay.textContent = 0;


function evaluate(exp){
    let operators = exp.match(/[+\-*\/]/g) || [];
    let num = exp.split(/[+\-*/]/).map(Number);

    if(operators.length >= num.length){
        return errorMsg;
    }

    for(let i = 0; i < operators.length; i++){
        if(operators[i] === '/' || operators[i] === '*'){
            let a=num[i];
            let b=num[i + 1];
            let result = operators[i] === '*' ? a * b : a / b;
            operators.splice(i, 1);
            num.splice(i, 2, result);
            i--;
        }
    }

    let total = num[0];
    for(let i = 0; i < operators.length; i++){
        if(operators[i] === '+'){
            total += num[i+1];
        }
        else if(operators[i] === '-'){
            total -= num[i+1];
        }
    }

    return total;
}

document.getElementById('keypad').addEventListener('click', function(evt) {
    evt.preventDefault();

    let clicked = evt.target;
    if(clicked.tagName === 'path') clicked = clicked.parentNode;
    if(clicked.tagName === 'svg') clicked = clicked.parentNode;
    
    if(!clicked.className.includes('button')) return;

    const currentExp = expDisplay.textContent;
    switch(clicked.id) {
        case 'clear':
            expDisplay.textContent = '';
            ansDisplay.textContent = 0;
            break;
        case 'delete':
            expDisplay.textContent = currentExp.slice(0, -1);
            break;
        case 'equalto':
            try{
                ansDisplay.textContent = evaluate(currentExp);
            }
            catch(error) {
                console.error(error);
                ansDisplay.textContent = errorMsg;
            }
            break;
        default:
            expDisplay.textContent += clicked.textContent;
    }
});