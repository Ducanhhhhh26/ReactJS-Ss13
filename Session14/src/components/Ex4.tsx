import React, { Component } from 'react';

interface State {
    slogan: string;
}

export default class NoRenderToggle extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            slogan: "Học code để đi làm"
        };
        this.handleChangeMessage = this.handleChangeMessage.bind(this);
    }

    handleChangeMessage() {
        this.setState({
            slogan: this.state.slogan === "Học code để đi làm"
                ? "Học code để thành công! Cố lên!"
                : "Học code để đi làm"
        });
    }

    shouldComponentUpdate(nextProps: object, nextState: State): boolean {
        if (this.state.slogan !== nextState.slogan) {
            console.log("Ngăn chặn re-render: State đã thay đổi nhưng giao diện không cập nhật!");
            return false; // Ngăn re-render khi slogan thay đổi
        }
        return true; // Cho phép re-render trong các trường hợp khác
    }

    render() {
        console.log("Component đã được render!");
        return (
            <div>
                <h2>No Render Toggle Component</h2>
                <h3>Slogan: {this.state.slogan}</h3>
                <button onClick={this.handleChangeMessage}>Change State</button>
            </div>
        );
    }
}