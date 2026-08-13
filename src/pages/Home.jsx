import React, { useState, useEffect } from "react";
import Categories from "../components/Categories";
import Sort from "../components/Sort";
import Skeleton from "../components/PizzaBlock/Sceleton";
import PizzaBlock from "../components/PizzaBlock";
import pizza1 from "../assets/photo/image 2.png";
import pizza2 from "../assets/photo/image 5(2).png";
import pizza3 from "../assets/photo/image 6 (1).png";
import pizza4 from "../assets/photo/image 7 (1).png";
import pizza5 from "../assets/photo/image 2 (1).png";
import pizza6 from "../assets/photo/image 7.png";

export const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const pizzas = [
      {
        id: 1,
        title: "Маргарита",
        price: 450,
        imageUrl: pizza1,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
      {
        id: 2,
        title: "Пепперони",
        price: 550,
        imageUrl: pizza2,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
      {
        id: 3,
        title: "Гавайская",
        price: 500,
        imageUrl: pizza3,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
      {
        id: 4,
        title: "Мясная",
        price: 600,
        imageUrl: pizza4,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
      {
        id: 5,
        title: "Сырная",
        price: 480,
        imageUrl: pizza5,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
      {
        id: 6,
        title: "Вегетарианская",
        price: 520,
        imageUrl: pizza6,
        sizes: [26, 30, 40],
        types: [0, 1],
      },
    ];

    setTimeout(() => {
      setItems(pizzas);
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <>
      <div className="content__top">
        <Categories />
        <Sort />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {isLoading
          ? [...new Array(6)].map((_, index) => <Skeleton key={index} />)
          : items.map((obj) => <PizzaBlock key={obj.id} {...obj} />)}
      </div>
    </>
  );
};
