let show = document.getElementById('screen')
function correctAns() {
    document.getElementById('correct').style.backgroundColor = 'green'
    show.innerHTML = `<a href="../quiz2/2.html"><button>Next</button></a>`
}
function wrongAns(index) {
    if (index === 1) {
     document.getElementById('w1').style.backgroundColor = 'red'
    }else if (index === 2) {
     document.getElementById('w2').style.backgroundColor = 'red'
    }else if (index === 3) {
     document.getElementById('w3').style.backgroundColor = 'red'
    }
}