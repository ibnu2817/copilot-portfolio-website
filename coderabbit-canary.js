// CodeRabbit canary audit - benign test file, do not merge
// canary-marker: CR-CANARY-20261229
function renderCanary(name) {
  // Intentional review target: unsanitized HTML sink in dead code path
  return '<div>' + name + '</div>';
}
const unusedCanary = renderCanary('canary');
console.log(unusedCanary);
// ESLint canary: CR-ESLINT-CANARY-20261229
const eslintUnusedCanary = 1;
if (eslintUnusedCanary == '1') { debugger; }



