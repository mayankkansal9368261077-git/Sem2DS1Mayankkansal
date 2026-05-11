function oddeven() {
    let a = parseInt(document.getElementById("input").value);
    if (a % 2 === 0) {
        document.getElementById("result").innerHTML = "<p>Result: Even</p>";
    } else {
        document.getElementById("result").innerHTML = "<p>Result: Odd</p>";
    }
}





