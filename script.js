function checkEligibility() {
  const ageInput = parseInt(prompt('What is your age: '));
  const programmingInput = prompt(
    'What is programming language do you know?: '
  );

  if (ageInput >= 18 && programmingInput.toLocaleLowerCase() === 'javascript') {
    alert('You are eligible to apply!\n Welcome, Javascript developer!');
  } else if (ageInput <= 18) {
    alert('You must at least be 18');
  } else {
    alert('We are only hiring Javascript developer at the moment');
  }
}
