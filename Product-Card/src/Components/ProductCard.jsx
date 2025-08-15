const ProductCard = ({image, name, price, description}) => {
    const clickBuy = () => {
        console.log(`Buying ${name} for $${price}`)
    };

    return(
        <div className="cmp-products">
            <img src={image} alt={name} className="cmp-img" />
            <h2 className="cmp-name">{name}</h2>
            <p className="cmp-price">${price}</p>
            <p className="cmp-desc">{description}</p>
            <button className="cmp-btn" onClick={clickBuy}>Buy</button>
        </div>
    )
}

export default ProductCard;