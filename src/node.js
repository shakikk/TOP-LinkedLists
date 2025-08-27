export default class Node{
    constructor(value, nextNode = null){
        this.value = value;
        this.nextNode = nextNode;
    }

    getValue(){
        return this.value;
    }

    setNextNode(nextNode){
        this.nextNode = nextNode;
    }

    getNextNode(){
        return this.nextNode;
    }
}