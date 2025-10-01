document.addEventListener('DOMContentLoaded', () => {
    // variables
    const taskInput = document.querySelector('#task-input');
    const addTaskBtn = document.querySelector('.add-task-btn');
    const taskList = document.querySelector('.task-list')
    const emptyImage = document.querySelector('.empty-image')
    const todosContainer = document.querySelector('.todos-container')
    const form = document.querySelector('.input-area'); // получаем форму

    // Предотвращаем отправку формы
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // это остановит перезагрузку страницы
        addTask();
    });


    // functions
    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
        todosContainer.style.width = taskList.children.length > 0 ? '100%' : '50%';
    }

    const addTask = (text, completed = false) => {
        const taskText = text || taskInput.value.trim();
        if (!taskText) { 
            return;
        }

        const li = document.createElement('li')
        li.innerHTML = `
        <input type='checkbox' class='checkbox' ${completed ? 'checked' : ''}>
        <span>${taskText}</span>
        <div class='task-buttons'>
        <button class='edit-btn'><i class='fa-solid fa-pen'></i></button>
        <button class='delete-btn'><i class='fa-solid fa-trash'></i></button>
        </div>
        `;
        
        const editBtn = li.querySelector('.edit-btn');
        const checkbox = li.querySelector('.checkbox');

        if (completed) {
            li.classList.add('completed');
            editBtn.disabled = true;
            editBtn.style.opacity = '0.5';
            editBtn.style.pointerEvents = 'none';
        }

        checkbox.addEventListener('change', () => {
            const isChecked = checkbox.checked;
            li.classList.toggle('completed', isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? '0.5' : '1';
            editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';
        })

        editBtn.addEventListener('click', () => {
            if (!checkbox.checked) {
                taskInput.value = li.querySelector('span').textContent;
                li.remove();
                toggleEmptyState();
            };
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            toggleEmptyState();
        });

        taskList.appendChild(li)
        taskInput.value = ''
        toggleEmptyState()
    };

    addTaskBtn.addEventListener('click', () => {
        addTask()
});
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            addTask();
        }
    });


})