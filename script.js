function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result;
  const resultElement = document.getElementById("result");

  if (isNaN(num1) || isNaN(num2)) {
    resultElement.textContent =
      "Input tidak valid. Harap masukan angka yang benar";
    resultElement.style.color = "red"; // Mengubah warna teks menjadi merah
    return;
  }

  switch (operation) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        resultElement.textContent = "Tidak bisa dibagi 0";
        resultElement.style.color = "red"; // Mengubah warna teks menjadi merah
        return;
      }
      result = num1 / num2;
      break;
    default:
      result = 0;
  }

  resultElement.textContent = result;
  resultElement.style.color = ""; // Mengembalikan warna teks ke default
}
