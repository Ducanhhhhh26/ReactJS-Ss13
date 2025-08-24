import React, { Component } from 'react';

interface State {
    message: string;
}

export default class Toggle extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            message: "Rikkei Education"
        };
        this.handleChangeMessage = this.handleChangeMessage.bind(this);
    }

    handleChangeMessage() {
        this.setState({
            message: this.state.message === "Rikkei Education" ? "RikkeiSoft" : "Rikkei Education"
        });
    }

    render() {
        return (
            <div>
                <h2>Toggle Message</h2>
                <h3>Company: {this.state.message}</h3>
                <button onClick={this.handleChangeMessage}>Change state</button>
            </div>
        );
    }
}