import Form,{Field} from "../Form";
export default function Page(){return <Form action="redeem" title="Hand over a pack" button="Redeem code">
<Field label="Staff password" name="password" type="password"/><Field label="Customer code" name="code"/></Form>}
