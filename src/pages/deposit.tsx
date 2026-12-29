// Deposit knowledge requirements for the day based on the preset 
// Deposit required: Topic, Subject Area, Understanding Base, Practical/Real world application, Related Subjects


export function Depo(){
    return(
        <>
        <h1>Welcome to the Bank</h1>
        <h2>Deposit your knowledge here</h2>

        <div>
            <h3>Deposit Form</h3>
            <form>
                <input type="text" placeholder="Topic"></input>
                <input type="text" placeholder="Subject Area"></input>
                <input type="text" placeholder="Understanding"></input>
                <input type="text" placeholder="Use Case"></input>
                <input type="text" placeholder="Related Subjects"></input>
                <input type="submit"></input>
            </form>
        </div>
        </>
    )
}