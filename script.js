const roster=[['Maya R.','Theater','72','up','Limit belt rehearsal'],['Devon K.','VO','44','flat','Normal session OK'],['Priya S.','Touring','88','up','Rest + coach check'],['Lena M.','Choir','31','down','Green'],['Marco T.','Audiobook','63','up','Shorten block'],['Ari N.','Theater','54','flat','Retest AM']];
const tbody=document.getElementById('roster');
roster.forEach(r=>{const cls=r[2]>80?'red':r[2]>65?'yellow':'green';tbody.insertAdjacentHTML('beforeend',`<tr><td>${r[0]}</td><td>${r[1]}</td><td><span class="pill ${cls}">${r[2]}</span></td><td>${r[3]}</td><td>${r[4]}</td></tr>`)});
const vals=[38,42,51,67,72,88,61,44,39,56,64,71,52,47];
const bars=document.getElementById('bars');
vals.forEach(v=>bars.insertAdjacentHTML('beforeend',`<div class="bar" title="${v}" style="height:${v*1.8}px"></div>`));
