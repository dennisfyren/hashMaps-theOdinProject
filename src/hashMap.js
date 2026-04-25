import { LinkedList } from "./linkedList.js";

export class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity)
      .fill(null)
      .map(() => new LinkedList());
    this.size = 0;
  }
  hash(key, id = null) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      if (id == null) {
        hashCode %= this.capacity;
      }
    }
    return hashCode;
  }
  set(key, value) {
    this.expand();
    const index = this.hash(key);
    const id = this.hash(key, 1);
    const bucket = this.buckets[index];
    if (bucket.contains(id)) {
      bucket.head.value = value;
    } else {
      bucket.append(id, value);
      this.size++;
    }
  }
  expand() {
    if (this.size > this.capacity * this.loadFactor) {
      const newArr = new Array(this.capacity)
        .fill(null)
        .map(() => new LinkedList());
      this.buckets = this.buckets.concat(newArr);
      this.capacity *= 2;
    }
  }
  get(key) {
    const index = this.hash(key);
    const id = this.hash(key, 1);
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of range");
    }
    const bucket = this.buckets[index];
    return bucket.contains(id);
  }
  has(key) {
    const index = this.hash(key);
    const id = this.hash(key, 1);
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of range");
    }
    const bucket = this.buckets[index];
    const response = bucket.contains(id);
    return response !== false ? true : false;
  }
  remove(key) {
    const index = this.hash(key);
    const id = this.hash(key, 1);
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of range");
    }
    const bucket = this.buckets[index];
    const response = bucket.contains(id);
    if (response == null) return false;
    if (response !== false) {
      bucket.pop();
      this.size--;
      return true;
    } else {
      return false;
    }
  }
  length() {
    return this.size;
  }
  clear() {
    this.capacity = 16;
    this.size = 0;
    this.buckets = new Array(this.capacity)
      .fill(null)
      .map(() => new LinkedList());
  }
  keys() {
    const array = [];
    this.buckets.forEach((bucket) => {
      if (bucket.head !== null) {
        array.push(bucket.head.key);
        while (bucket.head.next !== null) {
          bucket.head = bucket.head.next;
          array.push(bucket.head.key);
        }
      }
    });
    if (array.length === 0) return false;
    return array;
  }
  values() {
    const array = [];
    this.buckets.forEach((bucket) => {
      if (bucket.head !== null) {
        array.push(bucket.head.value);
        while (bucket.head.next !== null) {
          bucket.head = bucket.head.next;
          array.push(bucket.head.value);
        }
      }
    });
    if (array.length === 0) return false;
    return array;
  }
  entries() {
    const array = [];
    this.buckets.forEach((bucket) => {
      if (bucket.head !== null) {
        const newArr = [bucket.head.key, bucket.head.value];
        array.push(newArr);
        while (bucket.head.next !== null) {
          bucket.head = bucket.head.next;
          const newArr = [bucket.head.key, bucket.head.value];
          array.push(newArr);
        }
      }
    });
    if (array.length === 0) return false;
    return array;
  }
}
