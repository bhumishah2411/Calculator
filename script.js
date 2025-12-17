let display = document.getElementById('display');
let expr = '';

function show() {
  display.value = expr || '0';
}

function clearAll() {
  expr = '';
  show();
}

function back() {
  expr = expr.slice(0, -1);
  show();
}

function square() {
  let n = Number(expr);
  if (isNaN(n)) return error();
  expr = String(n * n);
  show();
}

function root() {
  let n = Number(expr);
  if (n < 0 || isNaN(n)) return error();
  expr = String(Math.sqrt(n));
  show();
}

function percent() {
  let n = Number(expr);
  if (isNaN(n)) return error();
  expr = String(n / 100);
  show();
}

function error() {
  display.value = 'Error';
  expr = '';
}

function prec(op) {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/' || op === '%') return 2;
  return 0;
}

function apply(a, b, op) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') {
    if (b === 0) throw '';
    return a / b;
  }
  if (op === '%') return a % b;
}

function calc() {
  try {
    let nums = [];
    let ops = [];
    let i = 0;

    while (i < expr.length) {
      if (!isNaN(expr[i]) || expr[i] === '.') {
        let n = '';
        while (i < expr.length && (!isNaN(expr[i]) || expr[i] === '.'))
          n += expr[i++];
        nums.push(parseFloat(n));
        continue;
      }

      while (ops.length && prec(ops[ops.length - 1]) >= prec(expr[i])) {
        let b = nums.pop();
        let a = nums.pop();
        let o = ops.pop();
        nums.push(apply(a, b, o));
      }
      ops.push(expr[i++]);
    }

    while (ops.length) {
      let b = nums.pop();
      let a = nums.pop();
      let o = ops.pop();
      nums.push(apply(a, b, o));
    }

    expr = String(nums.pop());
    show();
  } catch {
    error();
  }
}

document.querySelectorAll('.btn[data-val]').forEach(b => {
  b.onclick = () => {
    if (b.dataset.val === '%') percent();
    else {
      expr += b.dataset.val;
      show();
    }
  };
});

document.getElementById('clear').onclick = clearAll;
document.getElementById('cancel').onclick = back;
document.getElementById('equals').onclick = calc;
document.getElementById('x2').onclick = square;
document.getElementById('root').onclick = root;

document.addEventListener('keydown', e => {
  if ('0123456789.+-*/%'.includes(e.key)) {
    expr += e.key;
    show();
  }
  if (e.key === 'Enter') calc();
  if (e.key === 'Backspace') back();
  if (e.key === 'Escape') clearAll();
});
