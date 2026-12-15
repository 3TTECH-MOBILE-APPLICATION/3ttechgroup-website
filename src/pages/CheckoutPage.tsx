import { Navigate } from "react-router-dom";
import { useBasket } from "../context/BasketContext";
import ContactPage from "./ContactPage";

export default function CheckoutPage() {
  const { items } = useBasket();
  return items.length ? <ContactPage quote /> : <Navigate replace to="/basket" />;
}
