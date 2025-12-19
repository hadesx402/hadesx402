// Navigation
document.querySelectorAll(".navItem").forEach(item=>{
  item.onclick=e=>{
    e.preventDefault();
    document.querySelectorAll(".navItem").forEach(n=>n.classList.remove("active"));
    item.classList.add("active");
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    document.getElementById(item.dataset.page).classList.add("active");
  };
});

// Copy contract
document.getElementById("copyContract").onclick=async()=>{
  await navigator.clipboard.writeText(
    document.getElementById("contractAddr").textContent
  );
  alert("Contract copied");
};

// Agents
const agents=[
  {name:"Routing Agent",desc:"Routes tasks and bills via hx402"},
  {name:"Search Agent",desc:"Private search with settlement"},
  {name:"Trading Agent",desc:"Automated trading assistant"}
];

const grid=document.getElementById("agentGrid");
const search=document.getElementById("search");

function renderAgents(q=""){
  grid.innerHTML="";
  agents.filter(a=>(a.name+a.desc).toLowerCase().includes(q.toLowerCase()))
    .forEach(a=>{
      const d=document.createElement("div");
      d.className="agent";
      d.innerHTML=`<h3>${a.name}</h3><p>${a.desc}</p>`;
      grid.appendChild(d);
    });
}
search.oninput=e=>renderAgents(e.target.value);
renderAgents();
