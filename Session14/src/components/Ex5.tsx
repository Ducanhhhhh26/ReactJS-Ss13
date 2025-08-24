// import React, { Component, ChangeEvent, FormEvent } from 'react';

// interface State {
//     product: {
//         productCode: string;
//         productName: string;
//         price: number;
//         quantity: number;
//     };
// }

// export default class ProductForm extends Component<object, State> {
//     constructor(props: object) {
//         super(props);
//         this.state = {
//             product: {
//                 productCode: '',
//                 productName: '',
//                 price: 0,
//                 quantity: 0
//             }
//         };
//         this.handleChange = this.handleChange.bind(this);
//         this.handleSubmit = this.handleSubmit.bind(this);
//     }

//     handleChange(event: ChangeEvent<HTMLInputElement>) {
//         const { name, value } = event.target;
//         this.setState(prevState => ({
//             product: {
//                 ...prevState.product,
//                 [name]: name === 'price' || name === 'quantity' ? parseFloat(value) || 0 : value
//             }
//         }));
//     }

//     handleSubmit(event: FormEvent<HTMLFormElement>) {
//         event.preventDefault();
//         console.log('Product at', new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }), ':', this.state.product);
//     }

//     render() {
//         const { productCode, productName, price, quantity } = this.state.product;
//         return (
//             <div>
//                 <h2>Thêm mới sản phẩm</h2>
//                 <form onSubmit={this.handleSubmit}>
//                     <div>
//                         <label>Mã sản phẩm</label>
//                         <input
//                             type="text"
//                             name="productCode"
//                             value={productCode}
//                             onChange={this.handleChange}
//                             placeholder="SP001"
//                         />
//                     </div>
//                     <div>
//                         <label>Tên sản phẩm</label>
//                         <input
//                             type="text"
//                             name="productName"
//                             value={productName}
//                             onChange={this.handleChange}
//                             placeholder="Cam da xanh"
//                         />
//                     </div>
//                     <div>
//                         <label>Giá</label>
//                         <input
//                             type="number"
//                             name="price"
//                             value={price}
//                             onChange={this.handleChange}
//                             placeholder="20000"
//                         />
//                     </div>
//                     <div>
//                         <label>Số lượng</label>
//                         <input
//                             type="number"
//                             name="quantity"
//                             value={quantity}
//                             onChange={this.handleChange}
//                             placeholder="10"
//                         />
//                     </div>
//                     <button type="submit">Đăng ký</button>
//                 </form>
//             </div>
//         );
//     }
// }