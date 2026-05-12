const startDepositNode = document.querySelector("#start-deposit");
const incomeNode = document.querySelector("#income");
const percentNode = document.querySelector("#percent");
const monthsNode = document.querySelector("#months");
const submitNode = document.querySelector("#submit");
const calculationTable = document.querySelector("#calculation-table");

let startDeposit = 0;
let income = 0;
let percent = 0;
let monthsCount = 0;

startDepositNode.addEventListener("change", (e) => {
  startDeposit = Number(e.target.value);
});

incomeNode.addEventListener("change", (e) => {
  income = Number(e.target.value);
});

percentNode.addEventListener("change", (e) => {
  percent = Number(e.target.value);
});

monthsNode.addEventListener("change", (e) => {
  monthsCount = Number(e.target.value);
});

const buildData = () => {
  const data = [];
  for (let i = 0; i < monthsCount; i++) {
    const cleanCapitalization =
      (data[i - 1]?.cleanCapitalization || 0) + (i > 0 ? income : startDeposit);

    const percentage = 1 + percent / 12 / 100;

    const capitalizationWithPercent =
      ((data[i - 1]?.capitalizationWithPercent || 0) + income) * percentage;

    console.log({
      percentage,
      prevwith: data[i - 1]?.capitalizationWithPercent,
    });

    const currentIncomeWithPercent = 0;
    data.push({
      month: i + 1,
      income,
      cleanCapitalization,
      capitalizationWithPercent: Number(capitalizationWithPercent),
      diff: Number(capitalizationWithPercent) - cleanCapitalization,
    });
  }

  return data;
};

const createRow = (data) => {
  const {
    month,
    income,
    cleanCapitalization,
    capitalizationWithPercent,
    diff,
  } = data;

  console.log({ data });

  const node = document.createElement("tr");

  node.innerHTML = `<td>${month}</td><td>${cleanCapitalization}</td><td>${income}</td><td>${capitalizationWithPercent.toFixed(2)}</td><td>${diff.toFixed(2)}</td>`;
  return node;
};

const buildTable = () => {
  const data = buildData();

  console.log(data);
  calculationTable.innerHTML = "";
  data.forEach((el, index) => {
    const node = createRow(el);
    calculationTable.append(node);
  });
};

submitNode.addEventListener("click", () => {
  console.log({ startDeposit, income, percent, monthsCount });
  buildTable();
});
