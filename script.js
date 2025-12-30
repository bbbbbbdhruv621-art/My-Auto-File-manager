let pdfFiles = [];

const pdfList = document.getElementById('pdfList');
const search = document.getElementById('search');

async function selectFolder(){
  pdfFiles = [];
  pdfList.innerHTML = '';

  const dirHandle = await window.showDirectoryPicker();

  for await (const entry of dirHandle.values()) {
    if(entry.kind === 'file' && entry.name.toLowerCase().endsWith('.pdf')){
      pdfFiles.push(entry);
    }
  }
  render(pdfFiles);
}

function render(list){
  pdfList.innerHTML = '';
  list.forEach(fileHandle=>{
    const li = document.createElement('li');
    li.textContent = fileHandle.name;

    li.onclick = async ()=>{
      const file = await fileHandle.getFile();
      const url = URL.createObjectURL(file);
      window.open(url, '_blank');
    };

    pdfList.appendChild(li);
  });
}

search.addEventListener('input', ()=>{
  const v = search.value.toLowerCase();
  const filtered = pdfFiles.filter(f =>
    f.name.toLowerCase().includes(v)
  );
  render(filtered);
});
