let secretNum = Math.trunc(Math.random() * 20) + 1;
let scoreNum = 20;
let highScore = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);
  // When there is no input
  if (!guess) {
    document.querySelector('.message').textContent = '⛔ No Number! ';
  }
  // When player wins
  else if (guess === secretNum) {
    document.querySelector('.message').textContent = '🎉 Correct Number! ';
    scoreNum++;
    document.querySelector('.score').textContent = scoreNum;

    document.querySelector('.number').textContent = secretNum;

    document.querySelector('body').style.backgroundColor = '#60b347';

    document.querySelector('.number').style.width = '30rem';

    if (scoreNum > highScore) {
      highScore = scoreNum;
      document.querySelector('.highscore').textContent = highScore;
    }
  }

  // when guess is wrong
  else if (guess !== secretNum) {
    if (scoreNum > 1) {
      document.querySelector('.message').textContent =
        guess > secretNum ? '🤔 Too high!' : '🤔 Too low! ';
        scoreNum--;
        document.querySelector('.score').textContent = scoreNum;
      } else {
        document.querySelector('.message').textContent = '😕 You lost the game! ';
        document.querySelector('.score').textContent = 0;
      }
    }
  }
  // // When guess is higher than secret number
  // else if (guess > secretNum) {
  //   if (scoreNum > 1) {
  //     document.querySelector('.message').textContent = '🤔 Too high! ';
  //     scoreNum--;
  //     document.querySelector('.score').textContent = scoreNum;
  //   } else {
  //     document.querySelector('.message').textContent = '😕 You lost the game! ';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // } else {
  //   // When guess is lower than secret number
  //   if (scoreNum > 1) {
  //     document.querySelector('.message').textContent = '🤔 Too low! ';
  //     scoreNum--;
  //     document.querySelector('.score').textContent = scoreNum;
  //   } else {
  //     document.querySelector('.message').textContent = '😕 You lost the game! ';
  //     document.querySelector('.score').textContent = 0;
  //   }
  // }
// }
);

// reset game
document.querySelector('.again').addEventListener('click', function () {
  scoreNum = 20;
  secretNum = Math.trunc(Math.random() * 20) + 1;

  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.score').textContent = scoreNum;
  document.querySelector('.number').textContent = '?';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
});
