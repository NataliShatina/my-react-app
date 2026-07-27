// import Alert from './Alert';

// export default function App() {
//   return (
//     <>
//       <Alert message="Would you like to browse our recommended products?" />
//       <Alert
//         type="success"
//         message="Payment received, thank you for your purchase"
//       />
//       <Alert
//         type="error"
//         message="Payment received, thank you for your purchase"
//       />
//     </>
//   );
// }
import Button from './Button';
import UserMenu from './UserMenu';
import ClickCounter from './ClickCounter';
import { useState } from 'react';
import OrderForm from './components/OrderForm/OrderForm';

export default function App() {
  // const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   console.log('Cliked!', event);
  //   console.log('Target:', event.target);
  //   console.log("I'm a button!");
  // };
  const [clicks, setClicks] = useState(0);
  const handleClick = () => {
    setClicks(clicks + 1);
  };
  // const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
  //   event.preventDefault();
  //   const form = event.currentTarget;
  //   const formData = new FormData(form);
  //   const userName = formData.get('username');
  //   console.log('Username:', userName);
  //   form.reset();
  // };
  const handleOrder = (data: string) => {
    console.log('Order received from:', data);
  };
  return (
    <>
      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />
      <UserMenu name="Наталя" />
      <button onClick={handleClick}>Click me!</button>
      <ClickCounter value={clicks} onUpdate={handleClick} />
      <ClickCounter value={clicks} onUpdate={handleClick} />
      <h1>Place your order</h1>
      <OrderForm onSubmit={handleOrder} />
    </>
  );
}
