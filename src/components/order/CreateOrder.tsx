import {useForm} from "react-hook-form";

type OrderFormData = {
    items: {
        productId: number;
        count: number;
    }[];
};

const CreateOrder()=> {
    useForm()
}
export default CreateOrder;