                
                //ASSIGNMENT 7
//Q1. Find the Smaller Angle.
//Answers...
function first(h, m) {
    let diff =(30 * h + 0.5 *m)-(6 * m);
    if (diff < 0) diff = -diff;
    return diff > 180 ? 360 -diff:diff;
}
console.log(first(5, 30));
console.log(first(6, 0));


//Q.2 Check whether the year is Leap year or not.
//Answers...
function Leap(N) {
    if ((N % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Non Leap Year";
    }
}
console.log(Leap(1900)); 

//Q3. Perfect Number Check.
//Answers...
function PerfectNo(N) {
    let sum;
    for (let i = 1; i < N; i++) { 
        if (N % i === 0){ 
            sum =sum+i; 
        }
    }
    if (sum===N) {
        return "YES"; 
    } else {
        return "NO";
    }
}
console.log(PerfectNo(10)); 

//Q.4 Reverse a Number.
function Rever(N) {
    let rev = 0;
    while (N>0){
        let digit = N % 10;  
        rev = rev * 10 + digit; 
        N = (N - digit)/10; 
    }
    return rev;
}
console.log(Rever(1900)); 

// Q5. Substring Check.
//Answers...
function substr(S1,S2){
    if (S2.includes(S1)) {
        return "YES";
    } else {
        return "NO";
    }
}
console.log(substr("Akash","AKash is power")); 

