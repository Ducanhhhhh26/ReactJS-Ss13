import React, { Component } from 'react';

type StateType = {
    userName?: string;
    email?: string;
    address?: string;
};

export default class ControlledForm extends Component<object, StateType> {
    constructor(props: object) {
        super(props);
        this.state = {
            userName: '',
            email: '',
            address: '',
        };
    }

    handlesubmit = () => {
        console.log("Form Submitted");
    };

    render() {
        return (
            <div>
                <form onSubmit={(e) => { e.preventDefault(); this.handlesubmit(); }}>
                    <input
                        onChange={(e) => this.setState({ userName: e.target.value })}
                        value={this.state.userName}
                        type="text"
                        placeholder="Enter Username"
                    />
                    <br />
                    <input
                        onChange={(e) => this.setState({ email: e.target.value })}
                        value={this.state.email}
                        type="text"
                        placeholder="Enter Email"
                    />
                    <br />
                    <input
                        onChange={(e) => this.setState({ address: e.target.value })}
                        value={this.state.address}
                        type="text"
                        placeholder="Enter Address"
                    />
                    <br />
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}