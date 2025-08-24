import React, { Component } from 'react'

export default class Notification extends Component {
    componentDidMount(): void {
        console.log("componentDidMount");
    }
    render() {
        return (
            <div>
                <h2>Notification</h2>
                <p>Bạn có thông báo mới</p>

            </div>
        )
    }
}
