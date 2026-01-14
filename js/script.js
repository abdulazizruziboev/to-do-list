let todoID = null;
function dataCheck(){
    let data = localStorage.getItem("todo-list")||"data-null";
    if(data!="data-null") {
    if(JSON.parse(data).length==0) {
        todoID=1;
        toDoUI("data-null");
    } else  {
        let x = JSON.parse(data);
        x.forEach(el=>todoID=el.id+1);
        toDoUI(data)
    }
    } else {
        todoID=1;
        toDoUI("data-null");
    }
}
dataCheck();

function toDoUI(data) {
    let elToDoCardTemplate = document.querySelector("#todoCardTemplate");
    let elToDoListBox = document.getElementById("todoListBox");
    if(data!="data-null")  {
        elToDoListBox.innerHTML="";
        elToDoListBox.classList.remove("items-center","justify-center");
        let parsedData=JSON.parse(localStorage.getItem("todo-list"));
        parsedData.forEach(el=>{
            let elCloneCard = elToDoCardTemplate.cloneNode(true).content;
            elCloneCard.querySelector(".js-todo-title").textContent=el.title;
            elCloneCard.querySelector(".js-todo-text").textContent=el.text;
            elCloneCard.querySelector(".js-todo-time").textContent=el.createTime;
            elCloneCard.querySelector(".js-todo-date").textContent=el.createDate;
            elCloneCard.querySelector(".js-todo-delete").setAttribute("data-delete-id",el.id);
            elCloneCard.querySelector(".js-todo-edit").setAttribute("data-edit-id",el.id);
            elCloneCard.querySelector(".js-todo-finished").setAttribute("data-finished-bool",el.finished);
            elToDoListBox.append(elCloneCard);
        });
        document.querySelectorAll(".js-todo-delete").forEach(el=>{
            el.closest(".js-todo-card").setAttribute("data-card-id",el.getAttribute("data-delete-id"));
        });
       
        document.querySelectorAll(".js-todo-edit").forEach(el=>{
            el.addEventListener("click",(evt)=>{
                document.querySelector("#todoEditButton").setAttribute("data-edit-todo-button-id",evt.target.getAttribute("data-edit-id"));
            });
        });

        document.querySelectorAll(".js-todo-finished").forEach(el=>{
            el.closest(".js-todo-card").setAttribute("data-todo-finished",el.getAttribute("data-finished-bool"));            
       });
        document.querySelectorAll(".js-todo-card").forEach(el=>{
            if(el.getAttribute("data-todo-finished")=="true") {
                el.classList.remove("border-[#0003]","dark:border-[#666]");
                el.classList.add("border-[#ff00b7]","dark:border-[#ffa200]");
            } else if(el.getAttribute("data-todo-finished")=="false") {
                el.classList.remove("border-[#ff00b7]","dark:border-[#ffa200]");
                el.classList.add("border-[#0003]","dark:border-[#666]");
            }
            el.addEventListener("dblclick",(evt)=>{
            if(el.getAttribute("data-todo-finished")=="false") {
            evt.target.setAttribute("data-todo-finished","true");
            evt.target.classList.remove("border-[#0003]","dark:border-[#666]");
            evt.target.classList.add("border-[#ff00b7]","dark:border-[#ffa200]");
            let data = JSON.parse(localStorage.getItem("todo-list"));
            let newData=[];
            data.filter((el)=>{
                if(el.id==evt.target.getAttribute("data-card-id")) {                    
                    el["finished"]=true;
                    return newData.push(el);
                } else {
                    return newData.push(el);
                }
            });
            localStorage.setItem("todo-list",JSON.stringify(newData));
            } else if(el.getAttribute("data-todo-finished")=="true") {
            evt.target.setAttribute("data-todo-finished","false");
            evt.target.classList.remove("border-[#ff00b7]","dark:border-[#ffa200]");
            evt.target.classList.add("border-[#0003]","dark:border-[#666]");
            let data = JSON.parse(localStorage.getItem("todo-list"));
            let newData=[];
            data.filter((el)=>{
                if(el.id==evt.target.getAttribute("data-card-id")) {                    
                    el["finished"]=false;
                    return newData.push(el);
                } else {
                    return newData.push(el);
                }
            });
            localStorage.setItem("todo-list",JSON.stringify(newData));
            }
            })
        });

        
    } else if(data=="data-null"||data==[]) {
        elToDoListBox.innerHTML="";
        elToDoListBox.classList.add("items-center","justify-center");
        let text = document.createElement("span");
        text.textContent="ToDo list is empty :(";
        text.classList.add("text-[22px]","select-none");
        elToDoListBox.append(text);
    }
    document.querySelectorAll(".js-todo-delete")
    .forEach(el=>{
    el.addEventListener("click",(evt)=>{
       let oldData = JSON.parse(localStorage.getItem("todo-list"));
       let newData = [];
       oldData.forEach  (el=>{
        if(el.id!=evt.target.getAttribute("data-delete-id")){
            return newData.push(el);
        }
       })
       localStorage.setItem("todo-list",JSON.stringify(newData));
       deleteAlert();
       setTimeout(()=>dataCheck(),1200)
    });        
    })
};

function addedAlert() {
    let clone=document.querySelector("#addedAlertTemplate").cloneNode(true).content;
    document.querySelector("#addedAlertBox").append(clone);
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").classList.add("opacity-0","translate-x-1/2")
    },2000)
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").remove();
    },2500)
};

function editedAlert() {
    let clone=document.querySelector("#editedAlertTemplate").cloneNode(true).content;
    document.querySelector("#addedAlertBox").append(clone);
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").classList.add("opacity-0","translate-x-1/2")
    },2000)
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").remove();
    },2500)
};

function addedWarningAlert() {
    let clone=document.querySelector("#addedWarningTemplate").cloneNode(true).content;
    document.querySelector("#addedAlertBox").append(clone);
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").classList.add("opacity-0","translate-x-1/2")
    },2000)
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").remove();
    },2500)
};

function editedWarningAlert() {
    let clone=document.querySelector("#editedWarningTemplate").cloneNode(true).content;
    document.querySelector("#addedAlertBox").append(clone);
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").classList.add("opacity-0","translate-x-1/2")
    },2000)
    setTimeout(()=>{
        document.querySelector("#addedAlertBox").querySelector("[role='alert']").remove();
    },2500)
};


function deleteAlert() {
    let clone=document.querySelector("#deleteAlertTemplate").cloneNode(true).content;
    document.querySelector("#deleteAlertBox").append(clone);
    setTimeout(()=>{
        document.querySelector("#deleteAlertBox").querySelector("[role='alert']").classList.add("opacity-0","translate-x-1/2")
    },2000)
    setTimeout(()=>{
        document.querySelector("#deleteAlertBox").querySelector("[role='alert']").remove();
    },2500)
};

document.querySelector(".js-add-modal-btn").addEventListener("click",()=>{
    document.querySelector("#todoAddTitle").value='';
    document.querySelector("#todoAddText").value='';
})

document.querySelector("#todoAddButton").addEventListener("click",()=>{
    let todoInputs = [];
    document.querySelectorAll(".js-todo-add-input")
    .forEach(el=>{
        if(el.value.trim()=='') todoInputs.push('empty');
    });
    console.log("x",todoInputs);
    if(todoInputs=='') {
        const newToDoObj = {
            id: todoID,
            title: document.querySelector("#todoAddTitle").value.trim(),
            text: document.querySelector("#todoAddText").value.trim(),
            createTime:String(new Date().getHours()).padStart(2,"0")+":"+String(new Date().getMinutes()).padStart(2,"0"),
            createDate:String(new Date().getDay()).padStart(2,"0")+"/"+String(new Date().getMonth()).padStart(2,"0")+"/"+String(new Date().getFullYear()).padStart(2,"0"),
            finished: false
    };
        let update_data=JSON.parse(localStorage.getItem("todo-list"))||[];
        update_data.push(newToDoObj);
        let updated_data = JSON.stringify(update_data);
        localStorage.setItem("todo-list",updated_data);
        setTimeout(()=>{
        addedAlert();
        document.querySelector("#todoAddTitle").value='';
        document.querySelector("#todoAddText").value='';
        },500);
        dataCheck()
    } else {
        console.log(todoInputs);
        addedWarningAlert();
    }
})


document.querySelector("#todoEditButton").addEventListener("click",(evt)=>{
let oldData = JSON.parse(localStorage.getItem("todo-list"));
let newData = [];
let x=[];
oldData.forEach(el=>{
if(el.id==evt.target.getAttribute("data-edit-todo-button-id")) {
if(document.querySelector(".js-todo-edit-title").value.trim()!=''){
el.title=document.querySelector(".js-todo-edit-title").value.trim();
} else {
el.title=el.title;
x.push('');
};
if(document.querySelector(".js-todo-edit-text").value.trim()!=''){
el.text=document.querySelector(".js-todo-edit-text").value.trim();
} else {
el.text=el.text;
x.push('');
}
return newData.push(el);
} else {
return newData.push(el);
}
})
localStorage.setItem("todo-list",JSON.stringify(newData));
setTimeout(()=>{
document.querySelector("#addedAlertBox").innerHTML="";
document.querySelector(".js-todo-edit-title").value='';
document.querySelector(".js-todo-edit-text").value='';
},125)
setTimeout(()=>{
if(x==''){
    editedAlert();
} else {
    editedWarningAlert();
}
},500)
setTimeout(()=>dataCheck(),550)
});

document.querySelectorAll(".js-modal-cancel-btn").forEach
(el=>{
    el.addEventListener("click",()=>{
        document.querySelector("#todoAddTitle").value='';
        document.querySelector("#todoAddText").value='';
        document.querySelector(".js-todo-edit-title").value='';
        document.querySelector(".js-todo-edit-text").value='';
    });
})

document.querySelectorAll(".js-todo-edit").forEach(el=>el.addEventListener("click",()=>{
document.querySelector(".js-todo-edit-title").value='';
document.querySelector(".js-todo-edit-text").value='';
}))