//全局变量
const valueInput = document.getElementById('value-input');
const btnsGroup = document.getElementById('btns-group');
const tipEl=document.getElementById('tip');
let currentType = 'linkedlist';
//选项卡切换逻辑
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;
        document.getElementById(`${currentType}-view`).classList.add('active');
        renderButtons();
        renderCurrentStructure();
        tipsEl.textContent = '';
    });
});
//单链表实现
class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
    //尾插
    append(val) {
        const newNode = new ListNode(val);
        if (!this.head) {
            this.head = newNode;
        } else {
            let cur = this.head;
            while (cur.next) {
                cur = cur.next;
            }
            cur.next = newNode;
        }
        this.size++;
    }
    //头插
    prepend(val) {
        const newNode = new ListNode(val);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }
    //删除第一个值为val的节点
    remove(val) {
        if (!this.head) return false;
        if (this.head.val === val) {
            this.head = this.head.next;
            this.size--;
            return true;
        }
        let cur = this.head;
        while (cur.next && cur.next.val !== val) {
            cur = cur.next;
        }
        if (cur.next) {
            cur.next = cur.next.next;
            this.size--;
            return true;
        }
        return false;
    }
}
const linkedList = new LinkedList();
function renderLinkedList() {
    const view = document.getElementById('linkedlist-view');
    view.innerHTML = '';
    let cur = linkedList.head;
    let index = 0;
    const gap = 90; // 每个节点之间的间距
    while (cur) {
        const nodeWrap = document.createElement('div');
        nodeWrap.className = 'linked-node';
        nodeWrap.style.left = `${index * gap}px`;
        nodeWrap.style.top = '0';
        const node = document.createElement('div');
        node.className = 'node';
        node.textContent = cur.val;
        nodeWrap.appendChild(node);
        if (cur.next) {
            const arrow = document.createElement('span');
            arrow.className = 'arrow';
            arrow.textContent = '→';
            nodeWrap.appendChild(arrow);
        }   
        view.appendChild(nodeWrap);
        cur = cur.next;
        index++;
    }
}
//栈实现