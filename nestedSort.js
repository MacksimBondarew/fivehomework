const buildNestedSet = (nodes) => {
    const childrenByParentId = new Map();

    for (const node of nodes) {
        if (!childrenByParentId.has(node.parentId)) {
            childrenByParentId.set(node.parentId, []);
        }
        childrenByParentId.get(node.parentId).push(node);
    }

    const nestedNodes = [];
    let position = 1;

    const visit = (node, depth) => {
        const nestedNode = { ...node, left: position++, depth };
        nestedNodes.push(nestedNode);

        const children = childrenByParentId.get(node.id) ?? [];
        for (const child of children) {
            visit(child, depth + 1);
        }

        nestedNode.right = position++;
    };

    const roots = childrenByParentId.get(null) ?? [];
    for (const root of roots) {
        visit(root, 0);
    }

    return nestedNodes;
};

const familyTree = [
    { id: 1, name: "Прадед Гриша", parentId: null },

    { id: 2, name: "Дед Вася", parentId: 1 },
    { id: 3, name: "Бабка Маша", parentId: 1 },
    { id: 4, name: "Дед Миша", parentId: 1 },

    { id: 5, name: "Тетя Таня", parentId: 2 },
    { id: 6, name: "Дядя Вадик", parentId: 2 },
    { id: 7, name: "Тетя Оля", parentId: 2 },
    { id: 8, name: "Тетя Валя", parentId: 2 },

    { id: 9, name: "Дядя Гарик", parentId: 3 },
    { id: 10, name: "Дядя Ваня", parentId: 3 },

    { id: 11, name: "Папа Сергей", parentId: 4 },
    { id: 12, name: "Тетя Ира", parentId: 4 },
    { id: 13, name: "Тетя Наташа", parentId: 4 },
    { id: 14, name: "Дядя Игорь", parentId: 4 },
    { id: 15, name: "Дядя Кирилл", parentId: 4 },

    // Дети Папы Сергея
    { id: 16, name: "Я (Вася)", parentId: 11 },
    { id: 17, name: "Сестра Аня", parentId: 11 },
    { id: 18, name: "Брат Коля", parentId: 11 },

    // Дети Тети Иры
    { id: 19, name: "Кузен Дима", parentId: 12 },
    { id: 20, name: "Кузина Лена", parentId: 12 },

    // Дети Тети Наташи
    { id: 21, name: "Кузина Света", parentId: 13 },
    { id: 22, name: "Кузен Саша", parentId: 13 },

    // Дети Дяди Игоря
    { id: 23, name: "Кузен Андрей", parentId: 14 },
    { id: 24, name: "Кузен Петр", parentId: 14 },

    // Дети Дяди Кирилла
    { id: 25, name: "Кузина Катя", parentId: 15 },
    { id: 26, name: "Кузен Женя", parentId: 15 },
    { id: 27, name: "Кузен Максим", parentId: 15 },

    // Дети Тети Тани
    { id: 28, name: "Кузен Рома", parentId: 5 },
    { id: 29, name: "Кузина Вика", parentId: 5 },

    // Дети Дяди Вадика
    { id: 30, name: "Кузен Тимур", parentId: 6 },
    { id: 31, name: "Кузен Олег", parentId: 6 },

    // Дети Тети Оли
    { id: 32, name: "Кузина Юля", parentId: 7 },

    // Дети Тети Вали
    { id: 33, name: "Кузина Алина", parentId: 8 },
    { id: 34, name: "Кузен Марк", parentId: 8 },

    // Дети Дяди Гарика
    { id: 35, name: "Кузен Артем", parentId: 9 },
    { id: 36, name: "Кузина Настя", parentId: 9 },

    // Дети Дяди Вани
    { id: 37, name: "Кузен Илья", parentId: 10 },

    // Дети "Я (Вася)"
    { id: 38, name: "Сын Даня", parentId: 16 },
    { id: 39, name: "Дочь София", parentId: 16 },

    // Дети Сестры Ани
    { id: 40, name: "Племянник Кирюша", parentId: 17 },

    // Дети Брата Коли
    { id: 41, name: "Племянница Мила", parentId: 18 },
];
const tree = buildNestedSet(familyTree);
const findById = (tree, id) => tree.find((node) => node.id === id);
const isInside = (container, node) => node.left > container.left && node.right < container.right;

function findAllChildren(tree, parentID) {
    const parent = findById(tree, parentID);
    return tree.filter(node => isInside(parent, node));
}

function findDirectChildren(tree, parentID) {
    const parent = findById(tree, parentID);
    return tree.filter(node => isInside(parent, node) && parent.depth + 1 === node.depth);
}

const findParent = (tree, userID) => {
    const user = findById(tree, userID);
    return tree.find((node) => isInside(node, user) && node.depth === user.depth - 1);
};

const findAllParent = (tree, userID) => {
    const user = findById(tree, userID);
    return tree
        .filter((node) => isInside(node, user))
};


function findSiblings(tree, userID) {
    const parent = findParent(tree, userID)
    return findDirectChildren(tree, parent.id);
}

const findDirectSiblings = (tree, userID) =>
    findSiblings(tree, userID).filter((node) => node.id !== userID);

const findLeaves = (tree, parentID) =>
    findAllChildren(tree, parentID).filter((node) => node.right - node.left === 1);

const findRoot = (tree) => tree.find((node) => node.left === 1)

const findDepthNodes = (tree, depth) => tree.filter((node) => node.depth === depth);

const findPath = (tree, userID) => {
    const user = findById(tree, userID);
    if (!user) return [];
    return [...findAllParent(tree, userID).reverse(), user];
};
const countDescendants = (tree, parentID) => {
    const parent = findById(tree, parentID);
    if (!parent) return 0;
    return (parent.right - parent.left - 1) / 2;
};
const countDirectChildren = (tree, parentID) => findDirectChildren(tree, parentID).length;
const isAncestor = (tree, ancestorID, nodeID) => {
    const ancestor = findById(tree, ancestorID);
    const node = findById(tree, nodeID);
    return Boolean(ancestor && node && isInside(ancestor, node));
};

const isDescendant = (tree, nodeID, ancestorID) => isAncestor(tree, ancestorID, nodeID);

const getAllNodesAtLevel = (tree, level) => findDepthNodes(tree, level);

const getSubtree = (tree, parentID) => {
    const parent = findById(tree, parentID);
    const nodes = [parent, ...findAllChildren(tree, parentID)];
    const root = { id: parent.id, name: parent.name, children: [] };
    const stack = [{ node: parent, output: root }];
    for (const node of nodes.slice(1)) {
        while (!isInside(stack.at(-1).node, node)) stack.pop();
        const output = { id: node.id, name: node.name, children: [] };
        stack.at(-1).output.children.push(output);
        stack.push({ node, output });
    }
    return root;
};
console.log(getSubtree(tree, 11))