const controls = document.querySelector('.study-switch');
const choices = controls.querySelectorAll('button');

function selectExample(selected) {
  choices.forEach((choice) => {
    const active = choice === selected;
    choice.setAttribute('aria-pressed', String(active));
    document.getElementById(choice.getAttribute('aria-controls')).hidden = !active;
  });
}

choices.forEach((choice) => choice.addEventListener('click', () => selectExample(choice)));
selectExample(choices[0]);
controls.hidden = false;
