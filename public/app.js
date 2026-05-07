document.addEventListener('click', event => {
  if (event.target.dataset.type === 'remove') {
    const id = event.target.dataset.id

    remove(id).then(() => {
      event.target.closest('li').remove()
    })
  }

  if (event.target.dataset.type === 'edit') {
    const btn = event.target
    const id = btn.dataset.id
    const li = btn.closest('li')
    const currentTitle = li.childNodes[0].textContent.trim()

    const newTitle = prompt('Введите новое название:', currentTitle)

    if (newTitle !== null && newTitle.trim() !== '') {
      updateNote(id, newTitle.trim()).then(() => {
        li.childNodes[0].textContent = ' ' + newTitle.trim() + ' '
      })
    }
  }
})


async function remove(id) {
  await fetch(`/${id}`, {method: 'DELETE'})
}

async function updateNote(id, title) {
  await fetch(`/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({title})
  })
}