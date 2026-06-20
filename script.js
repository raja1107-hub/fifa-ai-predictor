const matches = [
{
status:"Upcoming",
home:"Germany",
away:"Ivory Coast",
date:"20 Jun 2026",
time:"4:00 PM EDT",
location:"Toronto Stadium, Canada",
fullTimePrediction:"Germany 3-1 Ivory Coast",
firstHalfWinnerPrediction:"Germany",
aiReason1:"Germany have better attacking statistics.",
aiReason2:"Ivory Coast struggle against high pressing teams."
},
{
status:"Completed",
home:"Brazil",
away:"Haiti",
date:"19 Jun 2026",
time:"8:30 PM EDT",
location:"MetLife Stadium, USA",
result:"Brazil 3-0 Haiti",
completedOn:"19 Jun 2026 10:25 PM EDT",
aiReason1:"Brazil created more chances and dominated possession.",
aiReason2:"Haiti conceded several early opportunities."
}
];

const container =
document.getElementById("matches");

matches.forEach(match=>{

container.innerHTML += `
<div class="card">

<div class="badge">
${match.status}
</div>

<h2>
${match.home}
vs
${match.away}
</h2>

<p><b>Date:</b> ${match.date}</p>
<p><b>Time:</b> ${match.time}</p>
<p><b>Location:</b> ${match.location}</p>

${
match.status==="Completed"
?
`
<p><b>Final Score:</b>
${match.result}</p>

<p><b>Completed On:</b>
${match.completedOn}</p>
`
:
`
<p><b>Full-Time Prediction:</b>
${match.fullTimePrediction}</p>

<p><b>1st Half Winner Prediction:</b>
${match.firstHalfWinnerPrediction}</p>
`
}

<ul>
<li>${match.aiReason1}</li>
<li>${match.aiReason2}</li>
</ul>

</div>
`;
});
