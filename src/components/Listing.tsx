import React from 'react';

export interface ListingItem {
    listing_id: number;
    url?: string;
    MainImage?: {
        url_570xN: string;
    };
    title?: string;
    currency_code?: string;
    price?: string;
    quantity?: number;
    state?: string;
}

interface ListingProps {
    items?: ListingItem[];
}

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
    // Функция для форматирования цены
    const formatPrice = (price: string | undefined, currency: string | undefined) => {
        if (!price || !currency) return '';

        switch (currency) {
            case 'USD':
                return `$${price}`;
            case 'EUR':
                return `€${price}`;
            case 'GBP':
                return `£${price}`;
            default:
                return `${currency} ${price}`;
        }
    };

    // Функция для определения класса остатка
    const getStockClass = (quantity: number | undefined) => {
        if (quantity === undefined) return 'stock-low';
        if (quantity <= 10) return 'stock-low';
        if (quantity <= 20) return 'stock-medium';
        return 'stock-high';
    };

    // Функция для обрезки заголовка
    const formatTitle = (title: string | undefined) => {
        if (!title) return '';
        return title.length > 50 ? `${title.substring(0, 50)}...` : title;
    };

    return (
        <div className="product-grid">
            {items.map((item) => {
                if (item.state !== 'active' && !item.MainImage) return null;

                return (
                    <div className="product-card" key={item.listing_id}>
                        <a href={item.url}>
                            <img
                                src={item.MainImage?.url_570xN}
                                alt={item.title}
                                className="product-image"
                            />
                        </a>
                        <div className="product-info">
                            <h3 className="product-title">{formatTitle(item.title)}</h3>
                            <div className="price-container">
                                <div className="product-price">
                                    {formatPrice(item.price, item.currency_code)}
                                </div>
                                <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                                    {item.quantity} left
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Listing;