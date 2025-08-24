// import React, { Component, createRef } from 'react';
// import type { ChangeEvent, FormEvent, RefObject } from 'react';

// // Định nghĩa kiểu dữ liệu cho state của component
// type StateType = {
//     userName: string;
//     email: string;
//     address: string;
//     successMessage: string;
// };

// export default class ControlledForm extends Component<object, StateType> {
//     // Sử dụng RefObject<HTMLInputElement> để khai báo ref đúng kiểu
//     private userNameRef: RefObject<HTMLInputElement>;

//     constructor(props: object) {
//         super(props);
//         // Khởi tạo state với các giá trị ban đầu
//         this.state = {
//             userName: '',
//             email: '',
//             address: '',
//             successMessage: ''
//         };
//         this.userNameRef = createRef<HTMLInputElement>();
//     }

//     componentDidMount() {
//         if (this.userNameRef.current) {
//             this.userNameRef.current.focus();
//         }
//     }

//     // Sử dụng ChangeEvent<HTMLInputElement> để có kiểu an toàn
//     handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//         const { name, value } = e.target;
//         this.setState((prevState) => ({
//             ...prevState,
//             [name]: value,
//             successMessage: ''
//         }));
//     };

//     // Sử dụng FormEvent để có kiểu an toàn
//     handleSubmit = (e: FormEvent) => {
//         e.preventDefault();

//         // Dữ liệu đã được lấy từ state, không cần khai báo lại
//         console.log("Dữ liệu đã đăng ký:", this.state);

//         // Reset form về trạng thái ban đầu và hiển thị thông báo thành công
//         this.setState({
//             userName: '',
//             email: '',
//             address: '',
//             successMessage: 'Đăng ký tài khoản thành công'
//         });

//         // Focus lại vào ô Username sau khi submit thành công
//         if (this.userNameRef.current) {
//             this.userNameRef.current.focus();
//         }
//     };

//     render() {
//         const { userName, email, address, successMessage } = this.state;
//         return (
//             <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto' }}>
//                 <h2>Form Đăng Ký Tài Khoản</h2>
//                 {successMessage && <p style={{ color: 'green', fontWeight: 'bold' }}>{successMessage}</p>}

//                 <form onSubmit={this.handleSubmit}>
//                     <div style={{ marginBottom: '15px' }}>
//                         <label htmlFor="userName" style={{ display: 'block' }}>Tên người dùng:</label>
//                         <input
//                             id="userName"
//                             name="userName"
//                             type="text"
//                             value={userName}
//                             onChange={this.handleChange}
//                             ref={this.userNameRef}
//                             placeholder="Nhập tên người dùng"
//                             style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
//                         />
//                     </div>

//                     <div style={{ marginBottom: '15px' }}>
//                         <label htmlFor="email" style={{ display: 'block' }}>Email:</label>
//                         <input
//                             id="email"
//                             name="email"
//                             type="text"
//                             value={email}
//                             onChange={this.handleChange}
//                             placeholder="Nhập email"
//                             style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
//                         />
//                     </div>

//                     <div style={{ marginBottom: '15px' }}>
//                         <label htmlFor="address" style={{ display: 'block' }}>Địa chỉ:</label>
//                         <input
//                             id="address"
//                             name="address"
//                             type="text"
//                             value={address}
//                             onChange={this.handleChange}
//                             placeholder="Nhập địa chỉ"
//                             style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
//                     >
//                         Đăng Ký
//                     </button>
//                 </form>
//             </div>
//         );
//     }
// }