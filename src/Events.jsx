import React from "react";
import style from './event.module.css'

const Events = () => {
  const approve = () => {
    console.log("your click is approved");
  };
  return (
    <div>
      <button onClick={approve} className={style.btn}>Click</button>
      <ConditionalComp isLoading={false} />
    </div>
  );
};

export default Events;

const ConditionalComp = ({ isLoading }) => {
  //   if (isLoading) {
  //     return <div> Loading ...</div>;
  //   } else {
  //     return <div> Footer</div>;
  //   }

  // return( isLoading ? <div>Loading...</div> : <div>Footer</div>)
  return (
    <>
      {isLoading && <div>Loading...</div>}
      {!isLoading && <div>Footer</div>}
    </>
  );
};
