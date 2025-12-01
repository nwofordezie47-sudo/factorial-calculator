function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    var result = 1;
    for (var i = 2; i <= n; i++) {
        result = result * i;
    }
    return result;
}

function calculateFactorial() {
    var num = parseInt(document.getElementById('number').value);
    
    if (isNaN(num) || num < 0) {
        alert('Please enter a valid positive number');
        return;
    }
    
    var result = factorial(num);
    
    var resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<p>' + num + '! = ' + result + '</p>';
    resultDiv.style.display = 'block';
}

function calculateSum() {
    var num = parseInt(document.getElementById('number').value);
    
    if (isNaN(num) || num < 0) {
        alert('Please enter a valid positive number');
        return;
    }
    
    var sum = 0;
    for (var i = 1; i <= num; i++) {
        sum += i;
    }
    
    var resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<p>Sum = ' + sum + '</p>';
    resultDiv.style.display = 'block';
}