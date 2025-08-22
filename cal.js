function calculate(){
        const num1 = parseFloat(document.getElementById("num1").value);
        const num2 = parseFloat(document.getElementById("num2").value);
        const operator = document.getElementById("operator").value;
        const out =  document.getElementById("result").value;
        if(Number.isNaN(num1) || Number.isNaN(num2)){
            out.textContent = "Please enter both number.";
            return;
        }
        let result;
        switch (operator){
            case "+": result = num1 + num2; break;
            case "-": result = num1 + num2; break;
            case "*": result = num1 + num2; break;
            case "/": 
            result = (num2 === 0) ? "Error: Division by zero" : num1 / num2;
            break;
            default: result = "Invalid operator";


        }
out.textContent = result;

}