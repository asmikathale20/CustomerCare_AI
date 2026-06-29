const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearChat");

// -----------------------------
// Add Message
// -----------------------------

function addMessage(message, sender) {

    const div = document.createElement("div");

    div.className = sender === "user"
        ? "user-message"
        : "bot-message";

    div.innerHTML = message;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

}

// -----------------------------
// Typing Animation
// -----------------------------

function showTyping(){

    const typing = document.createElement("div");

    typing.className = "bot-message";

    typing.id = "typing";

    typing.innerHTML = "🤖 Typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

}

function removeTyping(){

    const typing = document.getElementById("typing");

    if(typing){

        typing.remove();

    }

}

// -----------------------------
// Send Message
// -----------------------------

async function sendMessage(){

    const message = userInput.value.trim();

    if(message==="") return;

    addMessage(message,"user");

    userInput.value="";

    showTyping();

    try{

        const response = await fetch("/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                message:message

            })

        });

        const data = await response.json();

        removeTyping();

        addMessage(
            `🤖 ${data.response}
            <br><br>
            <small>
            Intent : <b>${data.intent}</b><br>
            Confidence : <b>${data.confidence}%</b>
            </small>`,
            "bot"
        );

    }

    catch(error){

        removeTyping();

        addMessage(
            "⚠ Unable to connect to the server.",
            "bot"
        );

    }

}

// -----------------------------
// Events
// -----------------------------

sendBtn.addEventListener("click",sendMessage);

userInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

// -----------------------------
// Suggested Questions
// -----------------------------

document.querySelectorAll(".suggestion").forEach(button=>{

    button.addEventListener("click",()=>{

        userInput.value=button.innerText;

        sendMessage();

    });

});

// -----------------------------
// Clear Chat
// -----------------------------

clearBtn.addEventListener("click",()=>{

    chatBox.innerHTML=`

    <div class="bot-message">

        👋 Hello! I'm CustomerCare AI.

        <br><br>

        Ask me about:

        <ul>

            <li>📦 Orders</li>

            <li>🚚 Shipping</li>

            <li>💳 Payments</li>

            <li>🔄 Refunds</li>

            <li>❌ Cancellation</li>

        </ul>

    </div>

    `;

});