const expressionView = document.querySelector('.phep-tinh');
const resultView = document.querySelector('.ket-qua');

let expression = '';
let finished = false; // vừa bấm "=" xong

// Tính biểu thức bằng bộ phân tích riêng, không dùng eval()
function calculate(text) {
  const tokens = text.match(/\d+(\.\d*)?(e[+-]?\d+)?|\.\d+|\S/g) || [];
  let i = 0;

  function sum() { // + và −
    let value = product();
    while (tokens[i] === '+' || tokens[i] === '−') {
      const operator = tokens[i++];
      const next = product();
      value = operator === '+' ? value + next : value - next;
    }
    return value;
  }

  function product() { // × và ÷
    let value = factor();
    while (tokens[i] === '×' || tokens[i] === '÷') {
      const operator = tokens[i++];
      const next = factor();
      value = operator === '×' ? value * next : value / next;
    }
    return value;
  }

  function factor() { // số âm, ngoặc, %
    if (tokens[i] === '−') {
      i++;
      return -factor();
    }
    let value;
    if (tokens[i] === '(') {
      i++;
      value = sum();
      if (tokens[i] === ')') i++; // ngoặc thiếu ở cuối được tự đóng
    } else {
      value = Number(tokens[i++]);
    }
    while (tokens[i] === '%') {
      i++;
      value /= 100;
    }
    return value;
  }

  const value = sum();
  if (i < tokens.length || !Number.isFinite(value)) return null;
  return Number(value.toPrecision(12)); // tránh 0.1 + 0.2 = 0.30000000000000004
}

const format = (number) => String(number).replace(/^-/, '−');

function addKey(key) {
  if (key === 'C') {
    expression = '';
    resultView.textContent = '0';
    finished = false;
  } else if (key === '=') {
    if (!expression) return;
    const value = calculate(expression);
    expressionView.textContent = expression;
    resultView.textContent = value === null ? 'Lỗi' : format(value);
    expression = value === null ? '' : format(value);
    finished = true;
    return;
  } else {
    // Sau "=": bấm số thì tính mới, bấm phép tính thì tính tiếp
    if (finished && /^[\d.(]/.test(key)) expression = '';
    finished = false;
    append(key);
  }
  expressionView.textContent = expression.replace(/([\d.)%])([+−×÷])/g, '$1 $2 ');
}

function append(key) {
  const last = expression.slice(-1);
  const afterValue = /[\d.)%]/.test(last);

  if (/^\d$/.test(key)) {
    if (last === ')' || last === '%') expression += '×';
    expression = expression.replace(/(^|[^\d.])0$/, '$1'); // bỏ số 0 thừa ở đầu
    expression += key;
  } else if (key === '.') {
    const number = expression.match(/(\d+\.?\d*(e[+-]?\d*)?|\.\d*)$/);
    if (number) {
      if (!/[.e]/.test(number[0])) expression += '.';
    } else {
      expression += (last === ')' || last === '%' ? '×' : '') + '0.';
    }
  } else if (key === '()') {
    const open = expression.split('(').length - expression.split(')').length;
    if (open > 0 && afterValue) expression += ')';
    else expression += afterValue ? '×(' : '(';
  } else if (key === '%') {
    if (/[\d.)]/.test(last)) expression += '%';
  } else if (afterValue) {
    expression += key;
  } else if (key === '−') {
    if (last !== '−' && last !== '+') expression += key; // số âm: 5 × −2
    else expression = expression.slice(0, -1) + key;
  } else {
    // Đổi phép tính vừa bấm
    const trimmed = expression.replace(/[+−×÷]+$/, '');
    if (trimmed && !trimmed.endsWith('(')) expression = trimmed + key;
  }
}

document.querySelector('.keypad').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) addKey(button.dataset.key);
});

// Hỗ trợ bàn phím máy tính
const keyMap = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C', '(': '()', ')': '()', ',': '.' };

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = keyMap[event.key] || event.key;
  if (/^(\d|[+−×÷%.=C]|\(\))$/.test(key)) {
    event.preventDefault();
    addKey(key);
  }
});
