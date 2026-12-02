import readline from "readline"
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const todos=[];
const showMenu=()=>{
    console.log("\n1. Add a Task")
    console.log("2. View Task")
    console.log("3. Exit")
    rl.question("Choose an option :" , handleInput)
}

const handleInput=(opt)=>{
    if(opt==="1"){
        rl.question("Enter the Task : ",(task)=>{
            todos.push(task)
            console.log(`Task Added : ${task}`)
            showMenu();
        })
    }
   else if(opt==="2"){
       console.log("\n Your Todo List")
       todos.forEach((task,index)=>{
        console.log(`${index+1}. ${task} `)
       })
       showMenu();
    }
   else if(opt==="3"){
       console.log("\n Good Bye !!")
       rl.close();
    }
    else{
        console.log("\n No such options available")
        showMenu();
    }
}

showMenu();