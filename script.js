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
class Stack {
    constructor() {
        this.items = [];
    }
    push(val) {
        this.items.push(val);
    }
    pop() {
        return this.items.pop();
    }
    peek() {
        return this.items[this.items.length - 1];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
const stack = new Stack();
function renderStack() {
    const view = document.getElementById('stack-view');
    view.innerHTML = '';
    stack.items.forEach(val => {
        const node = document.createElement('div');
        node.className = 'node stack-node';
        node.textContent = val;
        view.appendChild(node);
    });
}
//队列实现
class Queue {
    constructor() {
        this.items = [];
    }
    enqueue(val) {
        this.items.push(val);
    }
    dequeue() {
        return this.items.shift();
    }
    front() {
        return this.items[0];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
const queue = new Queue();
function renderQueue() {
    const view = document.getElementById('queue-view');
    view.innerHTML = '';
    queue.items.forEach(val => {
        const node = document.createElement('div');
        node.className = 'node queue-node';
        node.textContent = val;
        view.appendChild(node);
    });
}
//二叉搜索树实现
class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.x = 0; // 节点的x坐标
        this.y = 0; // 节点的y坐标
    }
}
class BinarySearchTree {
    constructor() {
        this.root = null;
        this.levelGap = 80; // 每层之间的垂直间距
        this.nodeGap = 60; // 节点之间的水平间距
    }
    insert(val) {
        const newNode = new TreeNode(val);
        if (!this.root) {
            this.root = newNode;
            return
        }
        this.insertNode(this.root, newNode);
    }
    insertNode(node, newNode) {
        if (newNode.val < node.val) {
            if (!node.left) {
                node.left = newNode;
            } else {
                this.insertNode(node.left, newNode);
            }
        } else {
            if (!node.right) {
                node.right = newNode;
            } else {
                this.insertNode(node.right, newNode);
            }
        }
    }
    //计算每个节点的坐标
    calculateNodePositions() {
        if(!this.root) return;
        const width = document.getElementById('tree-view').offsetWidth;
        this.root.x = width / 2;
        this.root.y = 30;
        this.calcChildPos(this.root, 1, width / 2);
    }
    calcChildPos(node, level, offset) {
        const gap = Math.max(40, offset / 2);
        if (node.left) {
            node.left.x = node.x - gap;
            node.left.y = node.y + this.levelGap;
            this.calcChildPos(node.left, level + 1, gap);
        }
        if (node.right) {
            node.right.x = node.x + gap;
            node.right.y = node.y + this.levelGap;
            this.calcChildPos(node.right, level + 1, gap);
        }
    }
    //中序遍历
    inOrderTraversal(callback) {
        this.inOrder(this.root, callback);
    }
    inOrder(node, callback) {
        if (node) {
            this.inOrder(node.left, callback);
            callback(node);
            this.inOrder(node.right, callback);
        }
    }
}
const bst = new BinarySearchTree();
function renderTree() {
    const nodesContainer = document.getElementById('tree-nodes');
    const svg = document.getElementById('tree-svg');
    nodesContainer.innerHTML = '';
    svg.innerHTML = '';
    if(!bst.root) return;
    bst.calculateNodePositions();
    //先画连线
    function drawLines(node) {
        if (node.left) {
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute('x1', node.x + 25);
            line.setAttribute('y1', node.y + 25);
            line.setAttribute('x2', node.left.x + 25);
            line.setAttribute('y2', node.left.y + 25);
            line.setAttribute('stroke', '#999');
            line.setAttribute('stroke-width', '2');
            svg.appendChild(line);
            drawLines(node.left);
        }
        if (node.right) {
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute('x1', node.x + 25);
            line.setAttribute('y1', node.y + 25);
            line.setAttribute('x2', node.right.x + 25);
            line.setAttribute('y2', node.right.y + 25);
            line.setAttribute('stroke', '#999');
            line.setAttribute('stroke-width', '2');
            svg.appendChild(line);
            drawLines(node.right);
        }
    }
    drawLines(bst.root);
    //再画节点
    function drawNodes(node) {
        const nodeEl = document.createElement('div');
        nodeEl.className = 'node tree-node';
        nodeEl.textContent = node.val;
        nodeEl.style.left = `${node.x}px`;
        nodeEl.style.top = `${node.y}px`;
        nodeEl.dataset.val = node.val;
        nodesContainer.appendChild(nodeEl);
        if (node.left) drawNodes(node.left);
        if (node.right) drawNodes(node.right);
    }
    drawNodes(bst.root);
}
//遍历高亮动画
async function highlightTraverse() {
    const nodes = [];
    bst.inOrderTraversal(node => nodes.push(node.val));
    for (const val of nodes) {
        const nodeEl = document.querySelector(`.tree-node[data-val="${val}"]`);
        if (nodeEl) {
            nodeEl.classList.add('highlight');
            await sleep(500); // 等待500毫秒
            nodeEl.classList.remove('highlight');
        }   
    }
}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
//动态渲染操作按钮
function renderButtons() {
    btnsGroup.innerHTML = '';
    const buttons = {
        linkedlist: [
            { text: '尾插', action: LinkedListAppend },
            { text: '头插', action: LinkedListPrepend },
            { text: '删除', action: LinkedListRemove, type: 'danger' },
            { text: '清空', action: LinkedListClear, type: 'danger' }
        ],
        stack: [
            { text: '入栈', action: StackPush },
            { text: '出栈', action: StackPop, type: 'danger' },
            { text: '查看栈顶', action: StackPeek, type: 'warning' }
        ],
        queue: [
            { text: '入队', action: queueEnqueue },
            { text: '出队', action: queueDequeue, type: 'danger' },
            { text: '查看队头', action: queueFront, type: 'warning' }   
        ],
        tree: [
            { text: '插入节点', action: treeInsert },
            { text: '中序遍历高亮', action: highlightTraverse, type: 'warning' },
            { text: '清空树', action: treeClear, type: 'danger' }
        ]
    };
    
}