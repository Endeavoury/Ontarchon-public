const state={schemes:[],scheme:null,selected:null,statistics:null,hierarchy:[],editingScheme:false,editingConcept:false,view:'list',canWrite:false};
const $=selector=>document.querySelector(selector);
const runtime=window.ONTARCHON_RUNTIME||{};
function configureNavigation(){const link=(id,url)=>{const element=$(id);if(element&&url)element.setAttribute('href',url)};link('#nexus-link',runtime.nexusUrl);link('#audit-link',runtime.nexusUrl&&`${runtime.nexusUrl.replace(/\/$/,'')}/audit`);link('#ontology-link',runtime.ontologyUrl)}
const list=value=>(value||'').split('\n').map(item=>item.trim()).filter(Boolean);
const semanticRelations=value=>list(value).map(line=>{const [predicate,doelUri,extern]=line.split('|').map(part=>part.trim());return{predicate,doelUri,extern:extern==='true'}});
const harmonizationRelations=value=>list(value).map(line=>{const [type,doelUri]=line.split('|').map(part=>part.trim());return{type,doelUri}});
const translations=value=>list(value).map(line=>{const [taal,voorkeursterm,definitie,alternatives='']=line.split('|').map(part=>part.trim());return{taal,voorkeursterm,definitie:definitie||null,alternatieveTermen:alternatives.split(';').map(item=>item.trim()).filter(Boolean)}});
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function headers(){return {'Content-Type':'application/json'}}
function applyAccess(){state.canWrite=true;['new-scheme','empty-create','edit-scheme','new-concept','clone-scheme','import-scheme','manage-collections'].forEach(id=>{const element=$('#'+id);if(element)element.hidden=!state.canWrite});}
function requireWrite(){if(state.canWrite)return true;notify('Read-only access. Meld aan met schrijfrechten om gegevens te wijzigen.',true);return false}
async function request(url,options={}){if(options.method&&options.method!=='GET'&&!state.canWrite)throw new Error('Read-only access. Meld aan met schrijfrechten om gegevens te wijzigen.');const response=await fetch(url,options);if(!response.ok){let detail;try{detail=await response.json()}catch{detail={error:response.statusText}}throw new Error(detail.error||Object.values(detail.errors||{}).flat().join(' ')||`HTTP ${response.status}`)}return response.status===204?null:response.json()}
function notify(message,error=false){const status=$('#status'),badge=$('#api-status');status.textContent=message;status.classList.toggle('toast-error',error);badge.textContent=error?'API niet beschikbaar':'Lexicon API online';badge.setAttribute('tone',error?'danger':'success');clearTimeout(notify.timer);notify.timer=setTimeout(()=>{status.textContent='API verbonden';status.classList.remove('toast-error')},3500)}
function formState(form,busy,error=''){form.setAttribute('aria-busy',String(busy));const feedback=form.querySelector('.form-feedback');if(feedback){feedback.textContent=error;feedback.hidden=!error}form.querySelectorAll('kanonis-button').forEach(button=>{if(button.getAttribute('type')==='submit')button.toggleAttribute('loading',busy);button.toggleAttribute('disabled',busy)})}
async function submitForm(form,action){if(form.getAttribute('aria-busy')==='true')return;formState(form,true);try{await action()}catch(error){formState(form,false,error.message);form.querySelector('input, textarea, select')?.focus();notify(error.message,true);return}formState(form,false)}
function confirmAction(message,label='Verwijderen'){return new Promise(resolve=>{const dialog=$('#confirm-dialog');let settled=false;const cancel=()=>{if(settled)return;settled=true;resolve(false)},finish=value=>{if(settled)return;settled=true;dialog.removeEventListener('kanonis-close',cancel);dialog.close();resolve(value)};dialog.addEventListener('kanonis-close',cancel,{once:true});$('#confirm-message').textContent=message;$('#confirm-action').textContent=label;$('#confirm-action').onclick=()=>finish(true);$('#confirm-cancel').onclick=()=>finish(false);dialog.show()})}

async function load(preferred){
  try{
    state.schemes=await request('/v1/schemes');
    renderSchemes();
    const id=preferred||state.scheme?.begrippenkader.id||state.schemes[0]?.id;
    if(id)await selectScheme(id);else{$('#empty').hidden=false;$('#workspace').hidden=true}
    notify(`${state.schemes.length} vocabularia beschikbaar`);
  }catch(error){notify(error.message,true)}
}

function renderSchemes(){
  $('#scheme-list').innerHTML=state.schemes.map(item=>`<kanonis-tree-item class="scheme-link" ${state.scheme?.begrippenkader.id===item.id?'active':''} value="${esc(item.id)}" label="${esc(item.naam)} · ${item.aantalBegrippen}"></kanonis-tree-item>`).join('');
  document.querySelectorAll('.scheme-link').forEach(item=>item.addEventListener('kanonis-tree-activate',()=>selectScheme(item.getAttribute('value'))));
}

async function selectScheme(id,conceptId){
  const encoded=encodeURIComponent(id);
  [state.scheme,state.statistics,state.hierarchy]=await Promise.all([request(`/v1/schemes/${encoded}`),request(`/v1/schemes/${encoded}/statistics`),request(`/v1/schemes/${encoded}/hierarchy`)]);
  state.selected=state.scheme.begrippen.find(item=>item.id===(conceptId||state.selected?.id))||state.scheme.begrippen[0]||null;
  $('#empty').hidden=true;$('#workspace').hidden=false;renderSchemes();renderWorkspace();
}

function renderWorkspace(){
  const scheme=state.scheme,stats=state.statistics;
  $('#scheme-header').heading=scheme.begrippenkader.naam;
  $('#scheme-header').description=scheme.begrippenkader.beschrijving;
  $('#concept-count').value=String(stats.begrippen);
  $('#collection-count').value=String(stats.collecties);
  $('#top-count').value=String(stats.topbegrippen);
  $('#language-count').value=String(stats.talen);
  $('#relation-count').value=String(stats.semantischeRelaties+stats.harmonisatierelaties);
  $('#publication-metric').value=scheme.begrippenkader.status||'—';
  $('#publication-metric').detail=scheme.begrippenkader.versie?`Versie ${scheme.begrippenkader.versie}`:'Geen versie';
  renderConcepts();renderHierarchy();renderDetail();setView(state.view);
}

function renderConcepts(){
  const term=$('#search').value.trim().toLowerCase();
  const concepts=state.scheme.begrippen.filter(item=>!term||`${item.voorkeursterm} ${item.definitie} ${item.code} ${(item.alternatieveTermen||[]).join(' ')}`.toLowerCase().includes(term)).sort((a,b)=>a.voorkeursterm.localeCompare(b.voorkeursterm));
  $('#concept-list').innerHTML=concepts.map(item=>`<kanonis-tree-item class="concept-item" ${state.selected?.id===item.id?'active':''} value="${esc(item.id)}" label="${esc(item.voorkeursterm)}"></kanonis-tree-item>`).join('')||'<kanonis-empty-state heading="Geen begrippen gevonden" description="Pas de zoekterm aan."></kanonis-empty-state>';
  document.querySelectorAll('.concept-item').forEach(item=>item.addEventListener('kanonis-tree-activate',event=>{event.stopPropagation();selectConcept(item.getAttribute('value'))}));
}

function renderHierarchy(){
  const branch=nodes=>nodes.map(item=>`<kanonis-tree-item class="hierarchy-item" value="${esc(item.id)}" label="${esc(item.label)}" ${item.children.length?'expanded':''}>${branch(item.children)}</kanonis-tree-item>`).join('');
  $('#hierarchy').innerHTML=state.hierarchy.length?branch(state.hierarchy):'<kanonis-empty-state heading="Geen hiërarchie" description="Leg bredere begripsrelaties vast om de boom op te bouwen."></kanonis-empty-state>';
  $('#hierarchy').querySelectorAll('.hierarchy-item').forEach(item=>item.addEventListener('kanonis-tree-activate',event=>{event.stopPropagation();selectConcept(item.getAttribute('value'))}));
}

function selectConcept(id){state.selected=state.scheme.begrippen.find(item=>item.id===id);renderConcepts();renderDetail()}
function setView(view){state.view=view;$('#concept-list').hidden=view!=='list';$('#hierarchy').hidden=view!=='tree';$('#list-view').variant=view==='list'?'primary':'secondary';$('#tree-view').variant=view==='tree'?'primary':'secondary'}

function renderDetail(){
  const item=state.selected;
  if(!item){$('#concept-detail').innerHTML='<kanonis-empty-state heading="Nog geen begrippen" description="Voeg het eerste begrip aan dit kader toe."></kanonis-empty-state>';return}
  const relations=[...item.semantischeRelaties.map(relation=>`${relation.predicate} → ${relation.doelUri}${relation.extern?' (extern)':''}`),...item.harmonisatierelaties.map(relation=>`${relation.type} → ${relation.doelUri}`)];
  const notes=[['Toelichting',item.toelichting],['Redactionele notitie',item.redactioneleNotitie],['Geschiedenis',item.geschiedenisNotitie]].filter(([,value])=>value);
  $('#concept-detail').innerHTML=`<div class="detail-head"><div><span class="eyebrow">Begrip</span><h2>${esc(item.voorkeursterm)}</h2></div><div class="detail-actions"><kanonis-badge>${esc(item.code)}</kanonis-badge><kanonis-status-badge tone="${item.status==='vervallen'?'warning':'success'}">${esc(item.status||'Niet geclassificeerd')}</kanonis-status-badge>${state.canWrite?'<kanonis-button variant="secondary" size="small" id="edit-selected">Wijzigen</kanonis-button>':''}</div></div><p class="definition">${esc(item.definitie)}</p>${item.uitleg?`<div class="semantic-link"><strong>Uitleg</strong><span>${esc(item.uitleg)}</span></div>`:''}<dl class="detail-grid"><div><dt>Stabiele URI</dt><dd>${esc(item.uri)}</dd></div><div><dt>Taal</dt><dd>${esc(item.taal)}</dd></div><div><dt>In kader</dt><dd>${esc(item.inKader)}</dd></div><div><dt>Bron</dt><dd>${esc(item.heeftBron||'—')}</dd></div></dl>${item.alternatieveTermen.length?`<h3>Alternatieve termen</h3><div class="alt-list">${item.alternatieveTermen.map(term=>`<kanonis-badge>${esc(term)}</kanonis-badge>`).join('')}</div>`:''}${(item.vertalingen||[]).length?`<h3>Vertalingen</h3><ul>${item.vertalingen.map(label=>`<li><strong>${esc(label.taal)}</strong>: ${esc(label.voorkeursterm)}${label.definitie?` — ${esc(label.definitie)}`:''}</li>`).join('')}</ul>`:''}${notes.map(([label,value])=>`<h3>${label}</h3><p>${esc(value)}</p>`).join('')}<h3>Semantische relaties</h3>${relations.length?relations.map(relation=>`<div class="semantic-link"><strong>${esc(relation.split(' → ')[0])}</strong><code>${esc(relation.split(' → ').slice(1).join(' → '))}</code></div>`).join(''):'<kanonis-empty-state heading="Geen semantische relaties" description="Voor dit begrip zijn nog geen relaties vastgelegd."></kanonis-empty-state>'}`;
  $('#edit-selected')?.addEventListener('click',()=>openConcept(item));
}

function openScheme(scheme){
  if(!requireWrite())return;
  state.editingScheme=!!scheme;const form=$('#scheme-form');form.reset();
  formState(form,false);
  $('#scheme-dialog').heading=scheme?'Vocabulaire wijzigen':'Nieuw vocabulaire';$('#delete-scheme').hidden=!scheme;
  if(scheme)for(const [key,value] of Object.entries(scheme.begrippenkader))if(form.elements[key])form.elements[key].value=value??'';
  $('#scheme-dialog').show();
}

function openConcept(concept){
  if(!requireWrite())return;
  state.editingConcept=!!concept;const form=$('#concept-form');form.reset();
  formState(form,false);
  $('#concept-dialog').heading=concept?'Begrip wijzigen':'Nieuw begrip';$('#delete-concept').hidden=!concept;
  const source=concept||{taal:state.scheme.begrippenkader.taal,status:'concept',uri:`${state.scheme.begrippenkader.uri.replace(/\/$/,'')}/begrip/`};
  for(const [key,value] of Object.entries(source)){if(!form.elements[key]||['semantischeRelaties','harmonisatierelaties','vertalingen'].includes(key))continue;form.elements[key].value=Array.isArray(value)?value.join('\n'):value??''}
  form.elements.semantischeRelaties.value=(concept?.semantischeRelaties||[]).map(item=>`${item.predicate} | ${item.doelUri} | ${item.extern}`).join('\n');
  form.elements.harmonisatierelaties.value=(concept?.harmonisatierelaties||[]).map(item=>`${item.type} | ${item.doelUri}`).join('\n');
  form.elements.vertalingen.value=(concept?.vertalingen||[]).map(item=>`${item.taal} | ${item.voorkeursterm} | ${item.definitie||''} | ${(item.alternatieveTermen||[]).join('; ')}`).join('\n');
  $('#concept-dialog').show();
}

function openCollections(collection){
  if(!requireWrite())return;
  const collections=state.scheme.collecties||[],selector=$('#collection-selector');
  selector.innerHTML='<option value="">Nieuwe collectie</option>'+collections.map(item=>`<option value="${esc(item.id)}">${esc(item.label)}</option>`).join('');
  selector.value=collection?.id||'';fillCollection(collection);$('#collection-dialog').show();
}

function fillCollection(collection){
  const form=$('#collection-form');form.reset();formState(form,false);$('#collection-selector').value=collection?.id||'';
  const source=collection||{taal:state.scheme.begrippenkader.taal,uri:`${state.scheme.begrippenkader.uri.replace(/\/$/,'')}/collectie/`,leden:[]};
  for(const [key,value] of Object.entries(source))if(form.elements[key])form.elements[key].value=Array.isArray(value)?value.join('\n'):value??'';
  $('#delete-collection').hidden=!collection;
}

$('#scheme-form').onsubmit=async event=>{
  event.preventDefault();if(!requireWrite())return;const data=Object.fromEntries(new FormData(event.currentTarget));const old=state.scheme;
  const scheme={nlSbbVersie:old?.nlSbbVersie||'1.0 (NL-SBB 2024-10-10)',begrippenkader:{id:data.id,uri:data.uri,naam:data.naam,beschrijving:data.beschrijving,taal:data.taal,type:data.type,versie:data.versie||null,status:data.status||null,uitgever:data.uitgever||null,licentie:data.licentie||null,contact:data.contact||null},begrippen:state.editingScheme?old.begrippen.map(item=>({...item,inKader:data.uri})):[]};
  await submitForm(event.currentTarget,async()=>{const url=state.editingScheme?`/v1/schemes/${encodeURIComponent(old.begrippenkader.id)}`:'/v1/schemes';await request(url,{method:state.editingScheme?'PUT':'POST',headers:headers(),body:JSON.stringify(scheme)});$('#scheme-dialog').close();state.scheme=null;await load(scheme.begrippenkader.id);notify('Vocabulaire opgeslagen')})
};

$('#concept-form').onsubmit=async event=>{
  event.preventDefault();if(!requireWrite())return;const data=Object.fromEntries(new FormData(event.currentTarget));const old=state.selected;
  const concept={id:data.id,uri:data.uri,voorkeursterm:data.voorkeursterm,taal:data.taal,definitie:data.definitie,uitleg:data.uitleg||null,alternatieveTermen:list(data.alternatieveTermen),code:data.code,inKader:state.scheme.begrippenkader.uri,heeftBron:data.heeftBron||null,bovenliggendeBegrippen:list(data.bovenliggendeBegrippen),semantischeRelaties:semanticRelations(data.semantischeRelaties),harmonisatierelaties:harmonizationRelations(data.harmonisatierelaties),toelichting:data.toelichting||null,redactioneleNotitie:data.redactioneleNotitie||null,geschiedenisNotitie:data.geschiedenisNotitie||null,status:data.status||null,vertalingen:translations(data.vertalingen)};
  await submitForm(event.currentTarget,async()=>{const base=`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}/concepts`;await request(state.editingConcept?`${base}/${encodeURIComponent(old.id)}`:base,{method:state.editingConcept?'PUT':'POST',headers:headers(),body:JSON.stringify(concept)});$('#concept-dialog').close();await selectScheme(state.scheme.begrippenkader.id,concept.id);notify('Begrip opgeslagen')})
};

$('#collection-selector').onchange=event=>fillCollection((state.scheme.collecties||[]).find(item=>item.id===event.target.value));
$('#collection-form').onsubmit=async event=>{
  event.preventDefault();if(!requireWrite())return;const data=Object.fromEntries(new FormData(event.currentTarget)),oldId=$('#collection-selector').value;
  const collection={id:data.id,uri:data.uri,label:data.label,taal:data.taal,beschrijving:data.beschrijving||null,leden:list(data.leden)};
  const base=`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}/collections`;
  await submitForm(event.currentTarget,async()=>{await request(oldId?`${base}/${encodeURIComponent(oldId)}`:base,{method:oldId?'PUT':'POST',headers:headers(),body:JSON.stringify(collection)});await selectScheme(state.scheme.begrippenkader.id);openCollections((state.scheme.collecties||[]).find(item=>item.id===collection.id));notify('Collectie opgeslagen')})
};
$('#delete-collection').onclick=async()=>{if(!requireWrite())return;const id=$('#collection-selector').value;if(!id||!await confirmAction('Deze collectie definitief verwijderen?'))return;try{await request(`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}/collections/${encodeURIComponent(id)}`,{method:'DELETE',headers:headers()});await selectScheme(state.scheme.begrippenkader.id);openCollections();notify('Collectie verwijderd')}catch(error){notify(error.message,true)}};

async function downloadVocabulary(button){
  const response=await fetch(`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}`,{headers:{Accept:button.dataset.format}});
  if(!response.ok)throw new Error(`Export mislukt: HTTP ${response.status}`);
  const blob=await response.blob(),link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`${state.scheme.begrippenkader.id}.${button.dataset.extension}`;link.click();URL.revokeObjectURL(link.href);
}

document.querySelectorAll('.export').forEach(button=>button.onclick=()=>downloadVocabulary(button).catch(error=>notify(error.message,true)));
$('#validate-scheme').onclick=async()=>{try{const report=await request(`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}/validation`),issues=[...report.fouten,...report.waarschuwingen];$('#validation-result').innerHTML=`<div class="validation-summary"><div><strong>${report.geldig?'Geldig':'Actie nodig'}</strong><span>Status</span></div><div><strong>${report.fouten.length}</strong><span>Fouten</span></div><div><strong>${report.waarschuwingen.length}</strong><span>Waarschuwingen</span></div></div>${issues.length?`<ul class="validation-issues">${issues.map(issue=>`<li>${esc(issue)}</li>`).join('')}</ul>`:'<kanonis-empty-state heading="Geen kwaliteitsproblemen" description="Dit begrippenkader voldoet aan alle controles."></kanonis-empty-state>'}`;$('#validation-dialog').show()}catch(error){notify(error.message,true)}};
$('#clone-scheme').onclick=()=>{if(!requireWrite())return;const source=state.scheme.begrippenkader,form=$('#clone-form');form.reset();formState(form,false);form.elements.id.value=`${source.id}-copy`;form.elements.naam.value=`${source.naam} (kopie)`;form.elements.uri.value=`${source.uri.replace(/\/$/,'')}-copy`;$('#clone-dialog').show()};
$('#clone-form').onsubmit=async event=>{event.preventDefault();if(!requireWrite())return;const source=state.scheme.begrippenkader,data=Object.fromEntries(new FormData(event.currentTarget));await submitForm(event.currentTarget,async()=>{await request(`/v1/schemes/${encodeURIComponent(source.id)}/clone`,{method:'POST',headers:headers(),body:JSON.stringify(data)});$('#clone-dialog').close();await load(data.id);notify('Vocabulaire gedupliceerd')})};
$('#import-scheme').onclick=()=>{if(requireWrite())$('#import-file').click()};
$('#import-file').onchange=async event=>{if(!requireWrite())return;const file=event.target.files[0];if(!file)return;try{const scheme=JSON.parse(await file.text());await request('/v1/schemes/import',{method:'POST',headers:headers(),body:JSON.stringify(scheme)});$('#scheme-dialog').close();await load(scheme.begrippenkader.id);notify('Vocabulaire geïmporteerd')}catch(error){notify(error.message,true)}finally{event.target.value=''}};

$('#global-search').addEventListener('kanonis-input',()=>{clearTimeout(state.searchTimer);state.searchTimer=setTimeout(async()=>{const query=$('#global-search').value.trim(),container=$('#global-results');if(!query){container.hidden=true;container.innerHTML='';return}try{const results=await request(`/v1/search?q=${encodeURIComponent(query)}&limit=30`);container.innerHTML=results.map(item=>`<button type="button" class="global-result" data-scheme="${esc(item.schemeId)}" data-concept="${esc(item.conceptId)}"><strong>${esc(item.voorkeursterm)}</strong><small>${esc(item.schemeNaam)} · ${esc(item.taal)} · ${esc(item.code)}</small></button>`).join('')||'<p>Geen resultaten.</p>';container.hidden=false;container.querySelectorAll('.global-result').forEach(item=>item.onclick=()=>{selectScheme(item.dataset.scheme,item.dataset.concept);container.hidden=true})}catch(error){notify(error.message,true)}},180)});

$('#delete-scheme').onclick=async()=>{if(!requireWrite()||!await confirmAction(`Vocabulaire '${state.scheme.begrippenkader.naam}' definitief verwijderen?`))return;try{await request(`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}`,{method:'DELETE',headers:headers()});$('#scheme-dialog').close();state.scheme=null;await load();notify('Vocabulaire verwijderd')}catch(error){notify(error.message,true)}};
$('#delete-concept').onclick=async()=>{if(!requireWrite()||!await confirmAction(`Begrip '${state.selected.voorkeursterm}' definitief verwijderen?`))return;try{await request(`/v1/schemes/${encodeURIComponent(state.scheme.begrippenkader.id)}/concepts/${encodeURIComponent(state.selected.id)}`,{method:'DELETE',headers:headers()});$('#concept-dialog').close();state.selected=null;await selectScheme(state.scheme.begrippenkader.id);notify('Begrip verwijderd')}catch(error){notify(error.message,true)}};
document.querySelectorAll('.close').forEach(button=>button.onclick=()=>button.closest('kanonis-dialog').close());
$('#new-scheme').onclick=()=>openScheme();$('#empty-create').onclick=()=>openScheme();$('#edit-scheme').onclick=()=>openScheme(state.scheme);$('#new-concept').onclick=()=>openConcept();$('#manage-collections').onclick=()=>openCollections();$('#search').addEventListener('kanonis-input',renderConcepts);$('#list-view').onclick=()=>setView('list');$('#tree-view').onclick=()=>setView('tree');


customElements.whenDefined('kanonis-app-shell').then(()=>{configureNavigation();applyAccess();load()});
