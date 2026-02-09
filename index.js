const input = document.getElementById('inputbox');
const buttons = document.querySelectorAll('button');

let string = '';

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const t = e.target.textContent.trim();

        if (t === '=') {
            try {
                const expr = string.replace(/X/g, '*');
                string = eval(expr).toString();
            } catch (err) {
                string = 'Error';
            }
            input.value = string;
        } else if (t === 'AC') {
            string = '';
            input.value = string;
        } else if (t === 'DE') {
            string = string.slice(0, -1);
            input.value = string;
        } else {
            string += t;
            input.value = string;
        }
    });
});