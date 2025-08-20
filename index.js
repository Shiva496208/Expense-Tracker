let income=0;
let expense=0;
let rembalance=0;
function additem(){
    // console.log("called");
    let name=document.getElementById("name");
    let amount =document.getElementById("amount");
    let type=entrytype.value;
    if(amount.value<0){
        // console.log("s");
        return alert("negative value can not be entered");
        
    }
    if(name.value==""||amount.value==0){
        return alert("Enter valid details");
    }
    if(type==0&&amount.value>rembalance ){
        return alert("expense is greater than balance");
    }
    let x=(type==1)?"income":"expense";
    const element=[name.value,amount.value,x];
    addnewtransaction(element);
    updatedisplay(type,Number(amount.value));
}
function updatedisplay(type,amount){
    let totalincome=document.getElementById("totalincome");
    let totalexpense=document.getElementById("totalexpense");
     let totalbalance=document.getElementById("totalbalance");
    if(type==1){
        income +=amount;
        totalincome.innerText=income;
    }else{ 
        expense +=amount;
        console.log(totalexpense);
        totalexpense.innerText =expense;
    }
    rembalance=income-expense;
   totalbalance.innerText=rembalance;
}
function addnewtransaction( element){
    let table=document.getElementById("table");
    let newrow=document.createElement("tr");
    let tbody=document.getElementById("tbody");
    newrow.id="newrow";
    for(let i=0;i<element.length;i++){
        let newcol=document.createElement("th");
        newcol.innerText=element[i];
        newrow.appendChild(newcol);
    }
    tbody.insertBefore(newrow,tbody.firstChild);
}