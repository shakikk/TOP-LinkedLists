import Node from "./node.js";

class LinkedList{
    constructor(){
        this.listHead = null;
    }

    append(value){
        let temp = this.listHead;
        if(temp === null){
            this.listHead = new Node(value);
        }
        else{
            while(temp.getNextNode() !== null){
                temp = temp.getNextNode();
            }
            temp.setNextNode(new Node(value));
        }
    }

    prepend(value){
        let temp = this.listHead;
        this.listHead = new Node(value);
        this.listHead.setNextNode(temp);
    }

    head(){
        return this.listHead;
    }

    tail(){
        if (this.listHead === null) return null;
        let temp = this.listHead;
        while(temp.getNextNode() !== null){
            temp = temp.getNextNode();
        }
        return temp;
    }

    size(){
        let size = 0;
        let temp = this.listHead;
        while(temp !== null){
            temp = temp.getNextNode();
            size++;
        }
        return size; 
    }

    at(index){
        let temp = this.listHead;
        if(index<this.size()){
            for(let i=0; i<index; i++){
                temp = temp.getNextNode();
            }
        }
        else{
            return null;
        }
        return temp.getValue();
    }

    pop(){
        let node;
        let temp = this.listHead;
        if (temp === null) return null;
        if (temp.getNextNode() === null){
            node = temp;
            this.listHead = null;
            return node;
        }
        while(temp.getNextNode() !== null){
            node = temp;
            temp = temp.getNextNode();
        }
        node.setNextNode(null);
        return temp;
    }

    contains(value){
        let temp = this.listHead;
        while(temp !== null){
            if (temp.getValue() == value){
                return true;
            }
            temp = temp.getNextNode();
        }
        return false;
    }

    find(value){
        let temp = this.listHead;
        let count = 0;
        while(temp !== null){
            if (temp.getValue() == value){
                return count;
            }
            temp = temp.getNextNode();
            count++;
        }
        return null;
    }

    toString(){
        if (this.listHead === null) return "null";
        let result = ``;
        let temp = this.listHead;
        result += `${temp.getValue()} -> `;
        while(temp.getNextNode() !== null){
            temp = temp.getNextNode();
            result += `${temp.getValue()} -> `;
        }
        result += `null`;
        return result;
    }
}

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
console.log(list.pop());
list.append("turtle");

console.log(list.toString());