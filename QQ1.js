(function () {

  const radios = document.querySelectorAll('input[name="_QPageQQQ_QQ1_C"]');

  const gridNo = document.querySelector('table[TableName="_QPageQQQ_QGrid__Q2"]');
  const gridDK = document.querySelector('table[TableName="_QPageQQQ_QGrid__Q3"]');

  function findTextByContent(text) {
    const nodes = document.querySelectorAll('.mrQuestionText');
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].innerText.trim() === text) {
        return nodes[i];
      }
    }
    return null;
  }

  const textNo = findTextByContent('if selected No then it will appear');
  const textDK = findTextByContent("if selected Don'tknow then it will appear");

  if (!gridNo || !gridDK || !textNo || !textDK) {
    console.log('Still failing. Check text mismatch.');
    return;
  }

  function hideAll() {
    gridNo.style.display = 'none';
    gridDK.style.display = 'none';
    textNo.style.display = 'none';
    textDK.style.display = 'none';
  }

  function toggle() {
    hideAll();

    const selected = document.querySelector('input[name="_QPageQQQ_QQ1_C"]:checked');
    if (!selected) return;

    if (selected.value === 'No') {
      textNo.style.display = 'block';
      gridNo.style.display = 'inline-block';
    }

    if (selected.value === 'Dontknow') {
      textDK.style.display = 'block';
      gridDK.style.display = 'inline-block';
    }
  }

  radios.forEach(r => r.addEventListener('change', toggle));
  hideAll();

})();
