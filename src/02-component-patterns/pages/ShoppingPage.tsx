import {
  ProductButtons,
  ProductCard,
  ProductImage,
  ProductTitle
} from "../components";

import '../styles/custom-styles.css'

const product = {
  id: "1",
  title: "Coffe mug",
  img: "/coffee-mug.png",
};

export const ShoppingPage = () => {
  return (
    <div >
      <h1>Sopping Page</h1>
      <hr />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        <ProductCard product={product}>
          <ProductCard.Image className="custom-image text-white bg-dark"/>
          <ProductCard.Title className="custom-image text-white bg-dark"/>
          <ProductCard.Buttons className="custom-image text-white bg-dark"/>
        </ProductCard>

        <ProductCard 
            product={product}
            className="bg-dark text-white"
          >
          <ProductImage  className="custom-image"/>
          <ProductTitle title={"Cafeeecito"}/>
          <ProductButtons className="custom-buttons"/>
        </ProductCard>

        <ProductCard 
            product={product}
            style={{
              backgroundColor: '#70D1F8'
            }}
          >
          <ProductImage style={{
            boxShadow:"10px 10px 10px rgba(0,0,0,0.2)"
          }}/>
          <ProductTitle style={{
            fontWeight:'bold'
          }}/>
          <ProductButtons style={{ 
              display:'flex',
              justifyContent:'end'
           }}/>
        </ProductCard>
      </div>
    </div>
  );
};
