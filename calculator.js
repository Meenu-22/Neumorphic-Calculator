function openGate() {
      document.getElementById('gateContainer').classList.add('opened');
      setTimeout(() => {
        document.getElementById('calculatorApp').classList.add('show');
      }, 200);
    }

    function appendValue(value) {
      document.getElementById('display').value += value;
    }

    function clearDisplay() {
      document.getElementById('display').value = '';
    }

    function backspace() {
      const display = document.getElementById('display');
      display.value = display.value.slice(0, -1);
    }

    function calculate() {
      const display = document.getElementById('display');
      try {
        display.value = eval(display.value);
      } catch (e) {
        display.value = 'Error';
      }
    }