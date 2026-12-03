// InvestPro Demo Transaction Notifications

const demoUsers = [
    "Adam🧑‍⚕️",
    "Michael🧑‍🏭",
    "David🧑‍🔧",
    "Sarah🧑‍🔬",
    "Daniel 🕵️",
    "Grace🙅",
    "Samuel 🙍",
    "Esther 🙎",
    "Joseph p 🧖",
    "Mary 🤵",
    "John 💂",
    "Faith 🧑‍🍳 ",
    "Ibrahim mobi 🧑‍⚖️",
    "Okafor .c. 👲",
    "Ebube Kenneth 🧑‍🦲",
    "Usman 🧒",
    "Hassan Jameel 👶",
    "Atedola 🧑‍🦱",
    "jezebel BTR 🧔",
    "Nzube 🤵",
    "George Washington 🧑‍💻",
    "kira dev💂",
    "Blueruby 🧑‍✈️",
    "Investor 🥷",
    "Ik Sandhu 🧟",
    "Beatrice 🧕",
    "Promotion 🙅",
    "👑 king satent ",
    "John Deere 👷",
    "R-python 🥷",
    "Nasiru p 🥷",
    "Lucy ❤️",
    "Mather 🥀",
    "mesoma purity 💁",
    "Mujahid 🇹🇷",
    "Arizona 🥷",
    "Sanjitan 👨‍❤️‍💋‍👨",
    "luta rex 🇹🇷",
    "Don Pedro 🙍",
    "Aisha 🧑‍🦰",
    "Greatest 🧑‍💼",
    "Sebastian ",
    "Amina 🤵",
    "Beshuru ",
    "Tochukwu🧑‍🏫",
    "Ephemia 🧑‍🦳",
    "bola🧑‍🦰",
    "Juelz 👷",
    "jude 🧑‍💼",
    "TEREZ 💂",
    "chidalu🤵 ",
    "Micheal🧑‍🏫 ",
    "Gabriel🧑‍🏫 ",
    "Dera 🙋",
    
      
];

const demoTransactions = [
    { action: "withdrew", amounts: [12, 20, 35, 50, 100] },
    { action: "deposited", amounts: [15, 25, 40, 75, 120] },
    { action: "started a Starter Plan", amounts: [10, 20, 30] },
    { action: "started 🏧POS Flooat Plan", amounts: [50, 100, 200] },
    { action: "Invited ", amounts: [3, 2, 5, 4, 1]
        
    }
];

function getCurrentTime() {
    return new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function showDemoActivity() {
    let popup = document.getElementById("demoActivityPopup");

    if (!popup) {
        popup = document.createElement("div");
        popup.id = "demoActivityPopup";
        popup.className = "demo-activity-popup";
        document.body.appendChild(popup);
    }

    const name =
        demoUsers[Math.floor(Math.random() * demoUsers.length)];

    const transaction =
        demoTransactions[
            Math.floor(Math.random() * demoTransactions.length)
        ];

    const amount =
        transaction.amounts[
            Math.floor(Math.random() * transaction.amounts.length)
        ];

    const time = getCurrentTime();

    popup.innerHTML = `
        <div class="demo-activity-label">
            Investpro Live Transaction 🛑
        </div>

        <div class="demo-activity-content">
            <strong>${name}</strong>
            <p>${transaction.action} $${amount}</p>
            <span>Time: ${time}</span>
        </div>
    `;

    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 5000);
}

setTimeout(() => {
    showDemoActivity();

    setInterval(showDemoActivity, 10000);
}, 5000);