const app = document.querySelector('#app');
const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character]));
const state = { model: null, canWrite: true, classQuery: '' };
const runtime = window.ONTARCHON_RUNTIME || {};

function configureNavigation() {
  const link = (id, url) => { const element = $(id); if (element && url) element.href = url; };
  link('#nexus-link', runtime.nexusUrl);
  link('#audit-link', runtime.nexusUrl && runtime.nexusUrl.replace(/\/$/, '') + '/audit');
  link('#lexicon-link', runtime.lexiconUrl);
  link('#search-link', runtime.nexusUrl && runtime.nexusUrl.replace(/\/$/, '') + '/search');
}
function requireWrite() { if (state.canWrite) return true; toast('Read-only access. Meld aan met schrijfrechten om het model te wijzigen.', true); return false; }
function toast(message, error = false) { const badge = $('#ontology-status'); badge.textContent = message; badge.setAttribute('tone', error ? 'danger' : 'success'); }
function close(id) { $('#' + id).close(); }
function show(id) { $('#' + id).show(); }
function copyModel() { return structuredClone(state.model); }
function classLabel(id) { return state.model.klassen.find(item => item.id === id)?.label || id; }
function optionList(values, selected, empty = '') { return (empty ? '<option value="">' + empty + '</option>' : '') + values.map(item => '<option value="' + esc(item.id) + '">' + esc(item.label) + '</option>').join(''); }
function button(label, action, id, variant = 'secondary') { return state.canWrite ? '<kanonis-button size="small" variant="' + variant + '" class="entity-action" data-action="' + action + '" data-id="' + esc(id) + '">' + label + '</kanonis-button>' : ''; }
function panelButton(label, entity) { return state.canWrite ? '<kanonis-button slot="actions" size="small" class="new-entity" data-entity="' + entity + '"><kanonis-icon slot="prefix" name="plus"></kanonis-icon>' + label + '</kanonis-button>' : ''; }
function table(headers, rows) { return '<div class="table-scroll"><table><thead><tr>' + headers.map(value => '<th>' + esc(value) + '</th>').join('') + '</tr></thead><tbody>' + (rows || '<tr><td colspan="' + headers.length + '">Geen gegevens.</td></tr>') + '</tbody></table></div>'; }

async function persist(model) {
  if (!requireWrite()) return;
  const response = await fetch('/v1/ontology', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(model) });
  if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.error || 'HTTP ' + response.status); }
  state.model = await response.json(); render(); toast('Conceptueel model opgeslagen.');
}
async function load() {
  try { const response = await fetch('/v1/ontology'); if (!response.ok) throw new Error('HTTP ' + response.status); state.model = await response.json(); render(); }
  catch (error) { app.innerHTML = '<kanonis-alert tone="danger" heading="Ontology is niet beschikbaar">' + esc(error.message || error) + '</kanonis-alert>'; }
}

function render() {
  const model = state.model;
  const query = state.classQuery.trim().toLocaleLowerCase('nl');
  const classes = model.klassen.filter(item => !query || (item.id + ' ' + item.label + ' ' + item.definitie).toLocaleLowerCase('nl').includes(query));
  const classCards = classes.map(item => '<kanonis-card class="entity-card"><code>' + esc(item.id) + '</code><h3>' + esc(item.label) + '</h3><p>' + esc(item.definitie) + '</p><small>' + (item.bovenliggend ? 'Specialisatie van ' + esc(classLabel(item.bovenliggend)) : 'Zelfstandig conceptueel object') + '</small><div class="card-actions">' + button('Wijzig', 'edit-class', item.id) + button('Verwijder', 'delete-class', item.id, 'danger') + '</div></kanonis-card>').join('');
  const attributes = model.kenmerken.map(item => '<tr><td>' + esc(classLabel(item.informatieobject)) + '</td><td><strong>' + esc(item.label) + '</strong><small>' + esc(item.id) + '</small></td><td>' + esc(item.type) + '</td><td>' + esc(item.kardinaliteit) + '</td><td>' + esc(item.definitie) + '</td><td>' + button('Wijzig', 'edit-attribute', item.id) + button('Verwijder', 'delete-attribute', item.id, 'danger') + '</td></tr>').join('');
  const relations = model.relaties.map(item => '<article><div><strong>' + esc(classLabel(item.bron)) + '</strong><small>' + esc(item.bron) + '</small></div><span>— ' + esc(item.label) + ' →</span><div><strong>' + esc(classLabel(item.doel)) + '</strong><small>' + esc(item.predicate) + ' · ' + esc(item.kardinaliteit) + '</small></div><small>' + esc(item.definitie) + '</small><div class="relation-actions">' + button('Wijzig', 'edit-relation', item.id) + button('Verwijder', 'delete-relation', item.id, 'danger') + '</div></article>').join('');
  const mappings = model.nodeMappings.map((item, index) => '<tr><td>' + esc(classLabel(item.conceptId)) + '</td><td>' + esc(item.nodeId) + '</td><td>' + esc(item.objectType) + '</td><td>' + esc(item.relatie) + '</td><td>' + button('Wijzig', 'edit-mapping', index) + button('Verwijder', 'delete-mapping', index, 'danger') + '</td></tr>').join('');
  app.innerHTML = '<kanonis-breadcrumbs><kanonis-breadcrumb current>Ontology</kanonis-breadcrumb></kanonis-breadcrumbs>' +
    '<kanonis-page-header eyebrow="Ontarchon Ontology · MIM 2" heading="' + esc(model.naam) + '" description="' + esc(model.beschrijving) + '"><kanonis-button-group slot="actions" label="Ontology actions"><kanonis-button variant="secondary" href="model.json" target="_blank"><kanonis-icon slot="prefix" name="code"></kanonis-icon>Ontology API</kanonis-button>' + (state.canWrite ? '<kanonis-button id="edit-model"><kanonis-icon slot="prefix" name="edit"></kanonis-icon>Modelgegevens</kanonis-button>' : '') + '</kanonis-button-group></kanonis-page-header>' +
    (state.canWrite ? '<kanonis-alert tone="success" heading="Bewerkmodus actief">Wijzigingen worden als één consistent MIM-2-model opgeslagen.</kanonis-alert>' : '<kanonis-alert tone="info" heading="Read-only conceptueel model">Meld aan met schrijfrechten om objecten, kenmerken, relaties en koppelingen te beheren.</kanonis-alert>') +
    '<kanonis-kpi-grid columns="4" class="metrics"><kanonis-metric label="Informatieobjecten" value="' + model.klassen.length + '" detail="Conceptuele structuur" tone="accent"></kanonis-metric><kanonis-metric label="Kenmerken" value="' + model.kenmerken.length + '" detail="Relevante informatie"></kanonis-metric><kanonis-metric label="Relaties" value="' + model.relaties.length + '" detail="Met kardinaliteiten"></kanonis-metric><kanonis-metric label="Node-koppelingen" value="' + model.nodeMappings.length + '" detail="Naar MIM 3" tone="success"></kanonis-metric></kanonis-kpi-grid>' +
    '<kanonis-panel id="informatieobjecten" heading="Informatieobjecten" description="Beheer conceptuele objecten en hun specialisaties.">' + panelButton('Nieuw informatieobject', 'class') + '<div class="panel-tools"><kanonis-search-input id="class-filter" label="Filter informatieobjecten" placeholder="Naam, id of definitie" value="' + esc(state.classQuery) + '"></kanonis-search-input><span class="result-count">' + classes.length + ' van ' + model.klassen.length + ' objecten</span></div><div class="object-grid">' + (classCards || '<kanonis-empty-state heading="Geen informatieobjecten gevonden" description="Pas de zoekterm aan."></kanonis-empty-state>') + '</div></kanonis-panel>' +
    '<kanonis-panel id="kenmerken" heading="Kenmerken" description="Beheer relevante informatie per informatieobject.">' + panelButton('Nieuw kenmerk', 'attribute') + table(['Informatieobject', 'Kenmerk', 'Datatype', 'Kardinaliteit', 'Definitie', ''], attributes) + '</kanonis-panel>' +
    '<kanonis-panel id="relaties" heading="Relaties" description="Beheer structurele relaties en kardinaliteiten.">' + panelButton('Nieuwe relatie', 'relation') + '<div class="relation-list">' + (relations || '<kanonis-empty-state heading="Geen relaties" description="Voeg een structurele relatie toe."></kanonis-empty-state>') + '</div></kanonis-panel>' +
    '<kanonis-panel id="node-koppelingen" heading="Koppelingen naar Nodes" description="Verbind MIM-2 informatieobjecten met logische Node-objecttypen.">' + panelButton('Nieuwe koppeling', 'mapping') + table(['Informatieobject', 'Node', 'Logisch objecttype', 'Koppeling', ''], mappings) + '</kanonis-panel>';
  $('#class-filter')?.addEventListener('kanonis-input', event => { state.classQuery = event.detail.value; render(); });
  $('#edit-model')?.addEventListener('click', openModel);
  document.querySelectorAll('.new-entity').forEach(element => element.onclick = () => openEditor(element.dataset.entity));
  document.querySelectorAll('.entity-action').forEach(element => element.onclick = () => entityAction(element.dataset.action, element.dataset.id));
}

function openModel() { if (!requireWrite()) return; const form = $('#model-form'); ['id', 'naam', 'versie', 'beschrijving'].forEach(key => form.elements[key].value = state.model[key]); show('model-editor'); }
function openEditor(kind, item) {
  if (!requireWrite()) return;
  const form = $('#' + kind + '-form'); form.reset(); form.dataset.original = item?.id ?? item?.index ?? ''; form.querySelector('.form-feedback').hidden = true;
  if (kind === 'class') { form.elements.bovenliggend.innerHTML = optionList(state.model.klassen.filter(value => value.id !== item?.id), item?.bovenliggend, 'Geen bovenliggend object'); ['id', 'label', 'uri', 'definitie', 'bovenliggend'].forEach(key => form.elements[key].value = item?.[key] || ''); form.elements.id.readOnly = !!item; }
  if (kind === 'attribute') { form.elements.informatieobject.innerHTML = optionList(state.model.klassen); ['id', 'label', 'informatieobject', 'type', 'kardinaliteit', 'definitie'].forEach(key => form.elements[key].value = item?.[key] || ''); form.elements.id.readOnly = !!item; }
  if (kind === 'relation') { const choices = optionList(state.model.klassen); form.elements.bron.innerHTML = choices; form.elements.doel.innerHTML = choices; ['id', 'label', 'predicate', 'bron', 'doel', 'kardinaliteit', 'definitie'].forEach(key => form.elements[key].value = item?.[key] || ''); form.elements.id.readOnly = !!item; }
  if (kind === 'mapping') { form.elements.conceptId.innerHTML = optionList(state.model.klassen); ['conceptId', 'nodeId', 'objectType', 'relatie'].forEach(key => form.elements[key].value = item?.[key] || ''); }
  show(kind + '-editor');
}
async function submitEditor(kind, event) {
  event.preventDefault(); if (!requireWrite()) return;
  const form = event.currentTarget; const values = Object.fromEntries(new FormData(form)); const model = copyModel(); const original = form.dataset.original;
  if (kind === 'class') { const value = { id: values.id, label: values.label, definitie: values.definitie, uri: values.uri, bovenliggend: values.bovenliggend || null }; original ? model.klassen = model.klassen.map(item => item.id === original ? value : item) : model.klassen.push(value); }
  if (kind === 'attribute') { const value = { id: values.id, label: values.label, informatieobject: values.informatieobject, type: values.type, kardinaliteit: values.kardinaliteit, definitie: values.definitie }; original ? model.kenmerken = model.kenmerken.map(item => item.id === original ? value : item) : model.kenmerken.push(value); }
  if (kind === 'relation') { const value = { id: values.id, label: values.label, predicate: values.predicate, bron: values.bron, doel: values.doel, kardinaliteit: values.kardinaliteit, definitie: values.definitie }; original ? model.relaties = model.relaties.map(item => item.id === original ? value : item) : model.relaties.push(value); }
  if (kind === 'mapping') { const value = { conceptId: values.conceptId, nodeId: values.nodeId, objectType: values.objectType, relatie: values.relatie }; original !== '' ? model.nodeMappings[Number(original)] = value : model.nodeMappings.push(value); }
  try { await persist(model); close(kind + '-editor'); } catch (error) { const feedback = form.querySelector('.form-feedback'); feedback.textContent = error.message || error; feedback.hidden = false; }
}
async function entityAction(actionName, id) {
  if (!requireWrite()) return; const [operation, kind] = actionName.split('-');
  if (operation === 'edit') { const collection = { class: 'klassen', attribute: 'kenmerken', relation: 'relaties' }[kind]; return openEditor(kind, kind === 'mapping' ? { ...state.model.nodeMappings[Number(id)], index: id } : state.model[collection].find(item => item.id === id)); }
  const model = copyModel();
  if (kind === 'class') { const used = model.kenmerken.some(item => item.informatieobject === id) || model.relaties.some(item => item.bron === id || item.doel === id) || model.nodeMappings.some(item => item.conceptId === id) || model.klassen.some(item => item.bovenliggend === id); if (used) return toast('Verwijder eerst kenmerken, relaties, koppelingen en specialisaties van dit informatieobject.', true); model.klassen = model.klassen.filter(item => item.id !== id); }
  if (kind === 'attribute') model.kenmerken = model.kenmerken.filter(item => item.id !== id);
  if (kind === 'relation') model.relaties = model.relaties.filter(item => item.id !== id);
  if (kind === 'mapping') model.nodeMappings.splice(Number(id), 1);
  if (!await confirmAction('Deze wijziging wordt na opslaan onderdeel van het conceptuele model.')) return;
  try { await persist(model); } catch (error) { toast(error.message || error, true); }
}
function confirmAction(message) { return new Promise(resolve => { $('#confirm-message').textContent = message; $('#confirm-action').onclick = () => { close('confirm-dialog'); resolve(true); }; $('#confirm-cancel').onclick = () => { close('confirm-dialog'); resolve(false); }; show('confirm-dialog'); }); }

$('#model-form').onsubmit = async event => { event.preventDefault(); if (!requireWrite()) return; const values = Object.fromEntries(new FormData(event.currentTarget)); try { await persist({ ...copyModel(), ...values, mimLaag: 2 }); close('model-editor'); } catch (error) { $('#model-feedback').textContent = error.message || error; $('#model-feedback').hidden = false; } };
['class', 'attribute', 'relation', 'mapping'].forEach(kind => $('#' + kind + '-form').onsubmit = event => submitEditor(kind, event));
document.querySelectorAll('[data-close]').forEach(element => element.onclick = () => close(element.dataset.close));


customElements.whenDefined('kanonis-app-shell').then(() => { configureNavigation(); load(); });
