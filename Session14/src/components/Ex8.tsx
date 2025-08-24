import React, { Component } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

type StateType = {
    email: string;
    password: string;
    message: string;
    messageColor: 'green' | 'red';
};

type UserAccount = {
    userName: string;
    email: string;
    address: string;
    password: string;
};

export default class Ex8 extends Component<object, StateType> {
    constructor(props: object) {
        super(props);
        this.state = {
            email: '',
            password: '',
            message: '',
            messageColor: 'red',
        };
    }

    handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            ...prevState,
            [name]: value,
            message: '',
        }));
    };

    handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const { email, password } = this.state;

        if (!email || !password) {
            this.setState({
                message: 'Email và Mật khẩu không được để trống.',
                messageColor: 'red',
            });
            return;
        }

        const storedUsersRaw = localStorage.getItem('registeredUsers');

        if (!storedUsersRaw) {
            this.setState({
                message: 'Đăng nhập thất bại. Vui lòng đăng ký tài khoản trước.',
                messageColor: 'red',
            });
            return;
        }

        try {
            const storedUsers: UserAccount[] = JSON.parse(storedUsersRaw);

            const foundUser = storedUsers.find(
                (user) => user.email === email && user.password === password
            );

            if (foundUser) {
                this.setState({
                    message: `Đăng nhập thành công, ${foundUser.userName}!`,
                    messageColor: 'green',
                    email: '',
                    password: '',
                });
            } else {
                this.setState({
                    message: 'Email hoặc mật khẩu không đúng.',
                    messageColor: 'red',
                });
            }
        } catch (error) {
            console.error(error);
            this.setState({
                message: 'Đã có lỗi xảy ra. Vui lòng thử lại.',
                messageColor: 'red',
            });
        }
    };

    render() {
        const { email, password, message, messageColor } = this.state;

        return (
            <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
                <h2>Form Đăng Nhập</h2>
                {message && <p style={{ color: messageColor, fontWeight: 'bold' }}>{message}</p>}
                <form onSubmit={this.handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label htmlFor="email" style={{ display: 'block' }}>Email:</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={this.handleChange}
                            placeholder="Nhập email"
                            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label htmlFor="password" style={{ display: 'block' }}>Mật khẩu:</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={this.handleChange}
                            placeholder="Nhập mật khẩu"
                            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                        />
                    </div>
                    <button
                        type="submit"
                        style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                        Đăng Nhập
                    </button>
                </form>
            </div>
        );
    }
}