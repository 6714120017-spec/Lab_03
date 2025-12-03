function convertTemperature(temp, scale) {
    let result;

    if (scale === "C") {
        result = (temp * 9/5) + 32;
    }
    else if (scale === "F") {
        result = (temp - 32) * 5/9;
    }
    return result;
}

//test 1: Convert 0 Celsius to Fahrenheit (Expected: 32)
console.log ("0 is C is:", convertTemperature(0, "C"), "F");

//test 2: Convert 212 Fahrenheit to Celsius (Expected: 100)
console.log ("212 F is:", convertTemperature(212, "F"), "C");

//test 3: Convert 10 Celsius (a warm day) to Fahrenheit (Expected: 50)
console.log ("10 C is:", convertTemperature(10, "C"), "F");