// 1. Pobranie przycisku z dokumentu po jego ID
const przycisk = document.getElementById('calculate');
    
// 2. Dodanie nasłuchiwania na zdarzenie kliknięcia
przycisk.addEventListener('click', function() {
    const matrix11 = parseFloat(document.getElementById('matrix11').value) || 0;
    const matrix12 = parseFloat(document.getElementById('matrix12').value) || 0;
    const matrix13 = parseFloat(document.getElementById('matrix13').value) || 0;
    const matrix14 = parseFloat(document.getElementById('matrix14').value) || 0;
    const matrix15 = parseFloat(document.getElementById('matrix15').value) || 0;
    const matrix16 = parseFloat(document.getElementById('matrix16').value) || 0;
    const matrix17 = parseFloat(document.getElementById('matrix17').value) || 0;
    const matrix18 = parseFloat(document.getElementById('matrix18').value) || 0;
    const matrix19 = parseFloat(document.getElementById('matrix19').value) || 0;
    const matrix21 = parseFloat(document.getElementById('matrix21').value) || 0;
    const matrix22 = parseFloat(document.getElementById('matrix22').value) || 0;
    const matrix23 = parseFloat(document.getElementById('matrix23').value) || 0;
    const matrix24 = parseFloat(document.getElementById('matrix24').value) || 0;
    const matrix25 = parseFloat(document.getElementById('matrix25').value) || 0;
    const matrix26 = parseFloat(document.getElementById('matrix26').value) || 0;
    const matrix27 = parseFloat(document.getElementById('matrix27').value) || 0;
    const matrix28 = parseFloat(document.getElementById('matrix28').value) || 0;
    const matrix29 = parseFloat(document.getElementById('matrix29').value) || 0;
    const matrixA = [
        [matrix11, matrix12, matrix13],
        [matrix14, matrix15, matrix16],
        [matrix17, matrix18, matrix19]
    ];
    const matrixB = [
        [matrix21, matrix22, matrix23],
        [matrix24, matrix25, matrix26],
        [matrix27, matrix28, matrix29]
    ];
    function multiplyMatrices(matrixA, matrixB){
        const rowsA = matrixA.length;
        const colsA = matrixA[0].length;
        const colsB = matrixB[0].length;
        const result = [];
        for (let i = 0; i < rowsA; i++) {
            result[i] = [];
            for (let j = 0; j < colsB; j++) {
                result[i][j] = 0;
                for (let k = 0; k < colsA; k++) {
                    result[i][j] += matrixA[i][k] * matrixB[k][j];
                }
            }
        }
        return result;


    }
    const resultMatrix = multiplyMatrices(matrixA, matrixB);
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<h3>Wynik:</h3>';
    for (let i = 0; i < resultMatrix.length; i++) {
        resultDiv.innerHTML += `<p>${resultMatrix[i].join(' ')}</p>`;
    }
}); 