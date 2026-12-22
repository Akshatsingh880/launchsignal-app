import Form,{Field} from "../Form";
export default function Page(){return <Form action="list" title="List your product" button="Send for review">
<Field label="Product name" name="name" maxLength={60}/><Field label="Planned price (₹)" name="price" type="number" min="1"/><Field label="Samples available" name="stock" type="number" min="1"/></Form>}
