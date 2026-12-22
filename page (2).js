import Form,{Field} from "../Form";
export default function Page(){return <Form action="feedback" title="Tried it? Tell us" button="Send feedback">
<Field label="Your code" name="code"/><Field label="Taste, 1 to 5" name="taste" type="number" min="1" max="5"/>
<label>Buy it at full price?<select name="buy"><option>Yes</option><option>Maybe</option><option>No</option></select></label>
<label>What would you change?<textarea name="change" maxLength={300}/></label></Form>}
