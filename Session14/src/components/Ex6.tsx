import React, { Component } from 'react';

type StateType = {
    gender: string;
};

export default class GenderForm extends Component<object, StateType> {
    constructor(props: object) {
        super(props);
        this.state = {
            gender: ''
        };
    }

    handleSubmit = () => {
        console.log('Giới tính được chọn at', ':', this.state.gender);
    };

    render() {
        return (
            <div>
                <h2>Chọn Giới Tính</h2>
                <form onSubmit={(e) => { e.preventDefault(); this.handleSubmit(); }}>
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nam"
                            checked={this.state.gender === 'Nam'}
                            onChange={(e) => this.setState({ gender: e.target.value })}
                        /> Nam
                    </label>
                    <br />
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Nữ"
                            checked={this.state.gender === 'Nữ'}
                            onChange={(e) => this.setState({ gender: e.target.value })}
                        /> Nữ
                    </label>
                    <br />
                    <label>
                        <input
                            type="radio"
                            name="gender"
                            value="Khác"
                            checked={this.state.gender === 'Khác'}
                            onChange={(e) => this.setState({ gender: e.target.value })}
                        /> Khác
                    </label>
                    <br />
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}