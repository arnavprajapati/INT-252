import React, { Component } from "react";
import styles from './App.module.css'
class Animal {
    name(name) {
        return <h2 className={styles.heading}>Animal name is {name}</h2>;
    }
}

class Cat extends Component {
    render() {
        const animal = new Animal();
        return animal.name("cat");
    }
}

export default Cat;