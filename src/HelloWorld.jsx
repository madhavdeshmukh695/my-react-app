function HelloWorld() {
    return(
        <div>
            <h1>Hello World !</h1>
        </div>
    )

    const promise = new Promise((resolve, reject) => {
        let success =true;
        if(success) {
            resolve("Operation successful !");
        } else{
            reject("Operation Failed !");
        }
    });
}

export default HelloWorld