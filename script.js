const G = 6.674e-11;

function calculate() {
    const radius = parseFloat(document.getElementById('inp-radius').value);
    const mass = parseFloat(document.getElementById('inp-mass').value);
    
    const period = Math.sqrt((4 * Math.PI * Math.PI / (G * mass)) * (radius * radius * radius));
    const days = period / (24 * 3600);
    
    document.getElementById('result').textContent = `Period: ${period.toFixed(0)} seconds or ${days.toFixed(0)} days`;
}