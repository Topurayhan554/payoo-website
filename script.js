// login button

document.getElementById("loginBtn").addEventListener("click", function (e) {
  e.preventDefault();
  const accountNumber = 12345678990;
  const pinNumber = 1234;

  const accountNumberVal = document.getElementById("accountNumber").value;

  const accountNumberValConverted = parseInt(accountNumberVal);

  const pinNumberValue = document.getElementById("pinNumber").value;

  const pinNumberValueConverted = parseInt(pinNumberValue);

  if (
    accountNumberValConverted === accountNumber &&
    pinNumberValueConverted === pinNumber
  ) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid");
  }
});
