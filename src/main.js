import { PREP_TIME } from './js/menu.js';

const formEl = document.querySelector('.form');
const orderEl = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === true) {
        resolve(delay);
      }
      if (shouldResolve === false) {
        reject(delay);
      }
    }, delay);
  });
};

const addOrderRow = drinkName => {
  const itemEl = document.createElement('li');
  itemEl.classList.add('row-pending');
  itemEl.textContent = `⏳ ${drinkName} · у роботі…`;
  orderEl.append(itemEl);
  return itemEl;
};

formEl.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(formEl);

  const drink = form.get('drink');
  const state = form.get('state');

  const delay = PREP_TIME[drink];
  const shouldResolve = state === 'fulfilled';

  const row = addOrderRow(drink);

  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.className = 'row-ok';
      row.textContent = `✅ ${drink} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.className = 'row-err';
      row.textContent = `❌ ${drink} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      const time = new Date().toLocaleTimeString('uk-UA');
      row.textContent += ` · ${time}`;
    });
});
