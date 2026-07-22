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

export default function App() {
  return (
    <>
      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />
      <UserMenu name="Наталя" />
    </>
  );
}
