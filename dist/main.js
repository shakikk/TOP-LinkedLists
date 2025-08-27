/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ (() => {

eval("{class LinkedList{\n    constructor(){\n        this.size = 0;\n        this.list = [];\n    }\n\n    append(value){\n        this.list[this.size] = new Node(value);\n        if(this.size>0){\n            this.list[this.size-1].setNextNode(this.list[this.size]);\n        }\n        this.size = this.list.length++;\n    }\n\n    prepend(value){\n        //\n    }\n\n    head(){\n        return this.list[0];\n    }\n\n    tail(){\n        return this.list[this.size];\n    }\n\n    at(index){\n    if(index>this.size){\n            return this.list[index];\n        }\n    }\n\n    pop(){\n        //\n    }\n\n    contains(value){\n        return this.list.find(value);\n    }\n\n    find(value){\n        return this.list.findIndex(value);\n    }\n\n    toString(){\n        let nodeList = ``;\n        for(let i = 0; i<this.size; i++){\n            nodeList += `${this.list[i].getValue()} -> `;\n        }\n        nodeList += `null`;\n        return nodeList;\n    }\n}\n\nclass Node{\n    constructor(value, nextNode = null){\n        this.value = value;\n        this.nextNode = nextNode;\n    }\n\n    getValue(){\n        return this.value;\n    }\n\n    setNextNode(nextNode){\n        this.nextNode = nextNode;\n    }\n\n    getNextNode(){\n        return this.nextNode;\n    }\n\n    value = null;\n    nextNode = null;\n}\n\nconst list = new LinkedList();\n\nlist.append(\"dog\");\nlist.append(\"cat\");\nlist.append(\"parrot\");\nlist.append(\"hamster\");\nlist.append(\"snake\");\nlist.append(\"turtle\");\n\nconsole.log(list.toString());\n\n//# sourceURL=webpack://top-linkedlists/./src/index.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/index.js"]();
/******/ 	
/******/ })()
;