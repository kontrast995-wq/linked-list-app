// Класс узла связного списка
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

// Класс связного списка
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    // Добавление узла в конец
    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        return this;
    }

    // Удаление последнего узла
    pop() {
        if (this.head === null) {
            return null;
        }

        let removedValue;

        if (this.head.next === null) {
            removedValue = this.head.value;
            this.head = null;
        } else {
            let current = this.head;
            while (current.next.next !== null) {
                current = current.next;
            }
            removedValue = current.next.value;
            current.next = null;
        }
        this.size--;
        return removedValue;
    }

    // Очистка списка
    clear() {
        this.head = null;
        this.size = 0;
    }

    // Получение всех значений в виде массива
    toArray() {
        const result = [];
        let current = this.head;
        while (current !== null) {
            result.push(current.value);
            current = current.next;
        }
        return result;
    }
}

// ===== Инициализация =====
const list = new LinkedList();
const visualization = document.getElementById('listVisualization');
const nodeCountSpan = document.getElementById('nodeCount');

// ===== Функция отрисовки списка =====
function render() {
    const values = list.toArray();
    visualization.innerHTML = '';

    if (values.length === 0) {
        visualization.innerHTML = '<div class="empty-message">📭 Список пуст. Добавьте первый узел!</div>';
        nodeCountSpan.textContent = '0';
        return;
    }

    values.forEach((value, index) => {
        // Создаём узел
        const nodeDiv = document.createElement('div');
        nodeDiv.className = 'node';
        nodeDiv.textContent = value;

        // Добавляем номер узла для наглядности
        const label = document.createElement('span');
        label.style.fontSize = '10px';
        label.style.opacity = '0.7';
        label.style.display = 'block';
        label.style.marginTop = '2px';
        label.textContent = `#${index + 1}`;
        nodeDiv.appendChild(label);

        visualization.appendChild(nodeDiv);

        // Стрелка между узлами (кроме последнего)
        if (index < values.length - 1) {
            const arrowSpan = document.createElement('span');
            arrowSpan.className = 'arrow';
            arrowSpan.textContent = '→';
            visualization.appendChild(arrowSpan);
        }
    });

    nodeCountSpan.textContent = values.length;
}

// ===== Обработчики событий =====

// Добавление узла
document.getElementById('addButton').addEventListener('click', () => {
    const input = document.getElementById('nodeValue');
    const value = input.value.trim();

    if (value === '') {
        alert('Пожалуйста, введите значение для узла!');
        return;
    }

    list.append(value);
    input.value = '';
    input.focus();
    render();
});

// Добавление по Enter
document.getElementById('nodeValue').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('addButton').click();
    }
});

// Удаление последнего узла
document.getElementById('removeButton').addEventListener('click', () => {
    if (list.size === 0) {
        alert('Список уже пуст!');
        return;
    }
    list.pop();
    render();
});

// Очистка списка
document.getElementById('clearButton').addEventListener('click', () => {
    if (list.size === 0) {
        alert('Список уже пуст!');
        return;
    }
    if (confirm('Вы уверены, что хотите очистить весь список?')) {
        list.clear();
        render();
    }
});

// ===== Начальная отрисовка =====
render();

// Добавляем примеры для демонстрации (можно закомментировать)
// list.append('Первый');
// list.append('Второй');
// list.append('Третий');
// render();