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
    
}