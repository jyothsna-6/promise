let goToGoa=(success,failure)=>{
    let acc_bal=75000;
    acc_bal>=20000?success("go & enjoy!"):failure("try next month")
}
goToGoa((resp)=>{console.log(resp)},(err)=>{console.log(err)})