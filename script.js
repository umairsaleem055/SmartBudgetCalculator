// part 1   connects JavaScript to your HTML elements.
const totalBudgetInput = document.querySelector('.budget-input');



const spentDisplay = document.getElementById('spent-amount');
const remainingDisplay = document.getElementById('remaining-amount');

const customNameInput = document.getElementById('custom-name');
const customAmountInput = document.getElementById('custom-amount');
const addExpenseBtn = document.getElementById('add-expense');
const expenseSection = document.querySelector('.expense-section');

const allExpenseInputs = document.querySelectorAll('.expense-input');


// Part 2 - calculate using all .expense-input elements and attach listeners

function calculateBudget() {
  const total = parseFloat(totalBudgetInput.value) || 0;

  // select all expense inputs (this will include newly created ones)
  const allExpenseInputs = document.querySelectorAll('.expense-input');

  // sum from index 1 onward if index 0 is the budget input
  let spent = 0;
  for (let i = 1; i < allExpenseInputs.length; i++) {
    spent += parseFloat(allExpenseInputs[i].value) || 0;

  }

  const remaining = total - spent;

  // update UI, formatted to 2 decimals
  spentDisplay.textContent = spent.toFixed(2);
  remainingDisplay.textContent = remaining.toFixed(2);

  if(remaining<0)      //    to make remaining red
  {
    remainingDisplay.classList.add("negative");
  }
  else{
    remainingDisplay.classList.remove("negative");
  }
}

// attach input listeners to every existing expense input
function attachListenersToExpenseInputs() {
  const allExpenseInputs = document.querySelectorAll('.expense-input');
  allExpenseInputs.forEach((inp) => {
    // avoid adding duplicate listeners by removing first (optional)
    inp.removeEventListener('input', calculateBudget);
    inp.addEventListener('input', calculateBudget);
  });
}



// Part 3 - Add Custom Expense 

addExpenseBtn.addEventListener('click', function () {
  const name = customNameInput.value.trim();
  const amount = parseFloat(customAmountInput.value) || 0;

  if (!name) {
    alert('Please enter an expense name.');
    return;
  }

  // create container for new expense
  const newItem = document.createElement('div');
  newItem.classList.add('expense-item');

  // create label
  const label = document.createElement('label');
  label.textContent = name + ':';

  // create input
  const input = document.createElement('input');
  input.type = 'number';
  input.classList.add('expense-input');
  input.value = amount;

  // create remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.classList.add('remove-btn');

  // remove on click
  removeBtn.addEventListener('click', () => {
    newItem.remove();
    calculateBudget(); // update totals after removal
  });

  // assemble item
  newItem.appendChild(label);
  newItem.appendChild(input);
  newItem.appendChild(removeBtn);

  // insert above Add Expense button
  expenseSection.insertBefore(newItem, customNameInput);

  // make new input interactive
  input.addEventListener('input', calculateBudget);

  // clear fields
  customNameInput.value = '';
  customAmountInput.value = '';

  // recalculate totals
  calculateBudget();
});



// run at load to wire up initial inputs
attachListenersToExpenseInputs();
calculateBudget();