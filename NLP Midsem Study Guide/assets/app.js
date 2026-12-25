const search = document.querySelector('#search');
if (search) {
  const bank = search.closest('[data-question-bank]') ?? document;
  const questions = [...bank.querySelectorAll('details.qa')];
  const sections = [...bank.querySelectorAll('.topic')];
  const status = document.querySelector('#results');
  const openTarget = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('details.qa')) {
      if (target.hidden) {
        search.value = '';
        applyFilter();
      }
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  };
  function applyFilter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    for (const question of questions) {
      const words = question.textContent.toLowerCase() + ' ' + question.id.toLowerCase();
      question.hidden = !terms.every(term => words.includes(term));
    }
    for (const section of sections) {
      section.hidden = !section.querySelector('details.qa:not([hidden])');
    }
    const count = questions.filter(question => !question.hidden).length;
    status.textContent = count === 0 ? 'No matching questions.' : `${count} of ${questions.length} questions`;
  }
  search.addEventListener('input', applyFilter);
  for (const [id, open] of [['expand', true], ['collapse', false]]) {
    document.getElementById(id).addEventListener('click', () => {
      for (const question of questions) {
        if (!question.hidden) question.open = open;
      }
    });
  }
  applyFilter();
  openTarget();
  window.addEventListener('hashchange', openTarget);
  let printState = new Map();
  window.addEventListener('beforeprint', () => {
    printState = new Map(
      [...document.querySelectorAll('details')].map(detail => [detail, detail.open])
    );
    for (const detail of printState.keys()) detail.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const [detail, open] of printState) detail.open = open;
    printState.clear();
  });
}
