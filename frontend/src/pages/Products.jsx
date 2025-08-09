import './products.css';
import HeadTitle from '../components/HeadTitle';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
const Products = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:5000/api/products").then((response) => {
            setProducts(response.data)
        }).catch((err) => {
            console.error(err)
        })
    }, [])
  return (
    <div>
        <HeadTitle title="Products" />
           <div className="products-list">
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map(product => (
            <div key={product._id} className="product-card">
              {product.image && <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.name} />}
              <h3>{product.name}</h3>
              <div className="under">
                <p><span> ${product.price}</span></p>
                <Link to={`/products/${product._id}`}>
                  <button>See more</button>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Products