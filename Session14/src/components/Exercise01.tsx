import React, { Component } from 'react';

interface State {
    name: string;
}

export default class Exercise01 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            name: "Rikkei Academy"
        };
    }

    // Sự kiện để thay đổi state
    handleChangeName = () => {
        if (this.state.name === "Rikkei Academy") {
            this.setState({
                name: "RikkeiSoft"
            });
        } else {
            this.setState({
                name: "Rikkei Academy"
            });
        }
    }
    render() {
        console.log("Component đã được render!");
        return (
            <div>
                <h2>Bài 1</h2>
                <h3>Tên công ty: {this.state.name}</h3>
                <button onClick={this.handleChangeName}>Change State</button>
            </div>
        );
    }
}
