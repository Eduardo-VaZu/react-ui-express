import { redirect, type ActionFunctionArgs } from "react-router-dom";
import { availabilityProduct, deleteProduct } from "../service/ProductService";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const actionType = formData.get("_action");
  const id = formData.get("id");

  switch (actionType) {
    case "state":
      await availabilityProduct(Number(id));
      return redirect('/')

    case "delete":
      await deleteProduct(Number(id));
      return redirect('/')

    default:
      return null;
  }
}