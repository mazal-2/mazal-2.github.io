const quiz = document.querySelector('#quiz');
const feedback = document.querySelector('#feedback');
const explain = document.querySelector('#explain');
quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(quiz);
  const correct = ['yes', 'no', 'no'].filter((answer, index) => answers.get('q' + index) === answer).length;
  feedback.textContent = correct === 3 ? '本关完成，三条都判断正确。' : '答对 ' + correct + ' / 3 条。可以查看解释后重做。';
  explain.hidden = false;
  explain.open = true;
});
quiz.addEventListener('reset', () => {
  feedback.textContent = '';
  explain.open = false;
  explain.hidden = true;
});
