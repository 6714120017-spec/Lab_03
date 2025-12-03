function isEvenorOdd(num) {
    if (num %2 === 0){
        return "Even";
    }
    else if (num % 2 === 1){
        return "odd";
    }
}

console.log(isEvenorOdd(7));