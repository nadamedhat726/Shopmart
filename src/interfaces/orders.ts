export interface Product {
    _id: string;
    title: string;
    imageCover: string;
    brand: {
        name: string;
    };
}

export interface CartItem {
    _id: string;
    count: number;
    price: number;
    product: Product;
}

export interface Order {
    _id: string;
    id: number;
    paymentMethodType: string;
    totalOrderPrice: number;
    isPaid: boolean;
    isDelivered: boolean;
    cartItems: CartItem[];
    createdAt: string;
}

export interface VerifyResponse {
    message: string;
    decoded: {
        id: string;
        name: string;
        role: string;
    };
}