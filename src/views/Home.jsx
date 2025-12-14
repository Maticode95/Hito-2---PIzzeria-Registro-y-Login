import React from "react";
import { pizzas } from "../pizzas";
import CardPizza from "../components/CardPizza";
import Header from "../components/Header";

const Home = () => {
  return (
    <div>
      <Header />

      <div className="container mt-4">
        <div className="row">
          {pizzas.map((pizza) => (
            <div key={pizza.id} className="col-md-4 d-flex justify-content-center">
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                img={pizza.img}
                ingredients={pizza.ingredients}
                coupon={pizza.coupon}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
