import { useState } from "react";
function Form({onSubmitFunc}) {
    const [date, setDate] = useState("");
    const [distance,setDistance] = useState("");
    console.log(date,distance)
    return (
        <form className="my-form" onSubmit={onSubmitFunc}>
            <div className="my-form__element">
                <label>
                    Дата (ДД.ММ.ГГ)
                    <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)}/>
                </label>
            <div className="my-form__element">
                <label>
                    Пройдено км
                    <input type="text" id="distance" value={distance} onChange={(e) => setDistance(e.target.value)}/>
                </label>
            </div>
            <div className="my-form__element">
            <button className="form-submit-button" type="submit">Добавить</button>
                </div>
            </div>
        </form>
    )
}
export default Form;
