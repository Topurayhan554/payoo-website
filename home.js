const validPin = 1234;
const validAccount = "12345678990";

const transactionData = [];

// add money
document.getElementById("addMoneyBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const bank = document.getElementById("bank").value;

  const amount = parseInt(document.getElementById("add-amount").value);

  const accountNum = document.getElementById("bank-number").value;
  const pin = parseInt(document.getElementById("addPin").value);

  const availableBalance = parseInt(
    document.getElementById("balance").innerText
  );

  if (accountNum.length !== 11 || accountNum !== validAccount) {
    alert("Please provide valid 11-digit account number");
    return;
  }
  if (pin !== validPin) {
    alert("please enter your correct pin");
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  const TotalBalance = amount + availableBalance;
  document.getElementById("balance").innerText = TotalBalance;

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };

  transactionData.push(data);
});

// cash out money
document.getElementById("withdrawBtn").addEventListener("click", function (e) {
  e.preventDefault();
  const pin = parseInt(document.getElementById("cashoutPin").value);
  const accountNum = document.getElementById("accountNum").value;

  const withdrawAmount = parseInt(
    document.getElementById("withdrawAmount").value
  );
  const availableBalance = parseInt(
    document.getElementById("balance").innerText
  );
  if (accountNum.length !== 11 || accountNum !== validAccount) {
    alert("Please provide valid 11-digit account number");
    return;
  }

  if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  if (withdrawAmount > availableBalance) {
    alert("Insufficient balance");
    return;
  }
  if (pin !== validPin) {
    alert("please enter your correct pin");
    return;
  }

  const totalNewBalance = availableBalance - withdrawAmount;
  document.getElementById("balance").innerText = totalNewBalance;

  const data = {
    name: "cash Out",
    date: new Date().toLocaleTimeString(),
  };

  transactionData.push(data);
});

// transaction function
document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    transactionContainer.innerText = " ";
    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = ` <div
            class="bg-white rounded-xl p-3 flex justify-between items-center mt-3"
          >
            <div class="flex items-center gap-3">
              <div class="bg-[#f4f5f7] p-3 rounded-full">
                <img src="assets/wallet1.png" class="mx-auto" alt="" />
              </div>

              <div>
                <h1>${data.name}</h1>
                <p>${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
          
        `;

      transactionContainer.appendChild(div);
    }
  });

// function to toggle buttons

function handleToggleButtons(id) {
  const formBtns = document.getElementsByClassName("form-btn");

  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874f2", "bg-[#0874f20d]");

    btn.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
}

// add money
document.getElementById("add-button").addEventListener("click", function (e) {
  handleToggle("add-money-parent");
  handleToggleButtons("add-button");
});

// cash out
document
  .getElementById("cashOut-button")
  .addEventListener("click", function () {
    handleToggle("cash-out-parent");
    handleToggleButtons("cashOut-button");
  });

// transfer money
document
  .getElementById("transfer-button")
  .addEventListener("click", function () {
    handleToggle("transfer-money-parent");

    handleToggleButtons("transfer-button");
  });
// get bonus

document.getElementById("bonus-button").addEventListener("click", function () {
  handleToggle("get-bonus-parent");

  handleToggleButtons("bonus-button");
});

// pay bill
document.getElementById("bill-button").addEventListener("click", function () {
  handleToggle("get-bill-parent");

  handleToggleButtons("bill-button");
});

// transaction
document
  .getElementById("transaction-button")
  .addEventListener("click", function () {
    handleToggle("get-transaction-parent");

    handleToggleButtons("transaction-button");
  });

// logOut
document.getElementById("logOut").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "./index.html";
});
