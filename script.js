const L = (n, q, f) => [n, q, f];
const DATA = [
{id:"t1",m:"Tema 1 · Conceptos",t:"Tema 1. Conceptos y aplicaciones del Big Data",i:"Qué es el Big Data, por qué se caracteriza por las 5 V y cómo se diferencia de los datos de siempre.",
 s:[["Temas",[L("Introducción al Big Data y fundamentos","Conjuntos de datos tan grandes, rápidos o variados que las herramientas tradicionales no pueden almacenarlos ni procesarlos. Viene de redes sociales, sensores, transacciones, imágenes y registros de uso.","Se generan más datos cada año que en toda la historia anterior; entenderlos es una ventaja profesional y empresarial."),L("Las 5 V del Big Data","Volumen: cantidad enorme. Velocidad: llegada y procesamiento rápidos. Variedad: texto, imágenes, video y tablas. Veracidad: confiabilidad de los datos. Valor: la utilidad real que se obtiene de ellos.","La V de Veracidad y la de Valor ganan peso: sin datos confiables y con propósito, más volumen no significa mejores decisiones."),L("Diferencias entre Big Data y datos tradicionales","Los tradicionales son estructurados, caben en una base de datos y se procesan en un servidor. El Big Data es mixto, crece sin parar y exige sistemas distribuidos y esquemas flexibles.","Las organizaciones combinan ambos mundos en plataformas unificadas, por lo que hay que dominar los dos enfoques."),L("Impacto del Big Data en la IA y el procesamiento de datos","Los modelos de IA aprenden de grandes cantidades de datos: más y mejores datos significan modelos más precisos. El Big Data aporta los datos y la infraestructura para entrenarlos.","Los modelos de lenguaje y la IA generativa se construyen sobre datos masivos; quien gestione bien esos datos será clave en la IA del futuro.")]]]},
{id:"t2",m:"Tema 2 · Entorno y herramientas",t:"Tema 2: Entorno del Big Data y Herramientas de Procesamiento",i:"La infraestructura que hace posible trabajar con datos que no caben en una sola máquina.",
 s:[["Temas",[L("Arquitecturas distribuidas","Muchos computadores (nodos) que trabajan juntos como un solo sistema, repartiendo los datos y el trabajo. Escalan agregando más nodos y toleran fallas.","La arquitectura distribuida es la base de la nube, los buscadores y los grandes modelos de IA; entenderla es indispensable."),L("Sistemas de procesamiento en tiempo real","Analizan los datos en el instante en que llegan, con latencias de segundos o milisegundos. Usan sistemas de mensajería como Apache Kafka y motores como Flink o Spark Streaming.","Fraudes, alertas, recomendaciones y vehículos conectados exigen decisiones inmediatas, no reportes del día siguiente."),L("Principios del almacenamiento distribuido","Los datos se dividen en bloques, se replican en varios nodos y se coordinan: HDFS, almacenamiento de objetos en la nube y bases NoSQL. Siguen el teorema CAP: consistencia, disponibilidad y tolerancia a particiones.","El almacenamiento de objetos, los lagos de datos y los lakehouses con formatos como Parquet, Iceberg y Delta Lake son el estándar actual."),L("Entornos de computación en la nube para Big Data","Servicios como AWS, Azure y Google Cloud ofrecen almacenamiento y procesamiento bajo demanda: Databricks, BigQuery, Snowflake, EMR. Se paga por uso y se escala en minutos.","La nube y el modelo sin servidor reducen costos de entrada; controlar el gasto (FinOps) y la seguridad serán habilidades clave.")]]]},
{id:"t3",m:"Tema 3 · Procesamiento y análisis",t:"Tema 3: Procesamiento y Análisis de Datos Masivos",i:"Cómo transformar enormes volúmenes de datos en información útil, de forma rápida y eficiente.",
 s:[["Temas",[L("Procesamiento batch y stream","Batch procesa grandes lotes de datos acumulados en momentos programados. Stream procesa cada evento al llegar. La arquitectura moderna combina ambos, y Spark y Flink soportan los dos enfoques.","Cada vez más se prefiere el procesamiento continuo y unificado para tener datos frescos sin duplicar la lógica."),L("Paralelización de datos y optimización de recursos","Dividir los datos en particiones y procesarlas a la vez en distintos nodos o núcleos; equilibrar la carga, evitar el desbalance de datos y reducir el movimiento de datos por la red.","Con GPU y escalado automático, optimizar recursos significa ahorrar dinero y energía a gran escala."),L("Principios de algoritmos de procesamiento masivo","MapReduce: map transforma cada dato y reduce agrega los resultados. Algoritmos aproximados como filtros de Bloom, HyperLogLog y muestreo responden con poca memoria y gran velocidad.","Cuando los datos son enormes, una respuesta aproximada y rápida suele valer más que una exacta y lenta.")]]]},
{id:"t4",m:"Tema 4 · IA y calidad de datos",t:"Tema 4: Aplicaciones de IA para el procesamiento de datos",i:"Datos limpios y confiables: la condición para que la IA funcione bien.",
 s:[["Temas",[L("Criterios de calidad de datos masivos","Exactitud, completitud, consistencia, unicidad, oportunidad y validez. Se miden con reglas y perfiles automáticos antes de procesar y entrenar.","La observabilidad de datos y los contratos de datos detectan problemas en tiempo real antes de que dañen modelos y reportes."),L("Limpieza y preprocesamiento en Big Data","Normalizar formatos, corregir tipos, estandarizar categorías, escalar variables y transformar datos con herramientas distribuidas como Spark, Dask o Polars.","La limpieza automatizada con apoyo de IA acelera el trabajo, pero requiere reglas claras y supervisión humana."),L("Datos faltantes, duplicados y ruidosos","Faltantes: eliminar, imputar o marcar. Duplicados: detectarlos por claves exactas o por similitud. Ruidosos: valores atípicos y errores que se suavizan, filtran o corrigen.","Datos de baja calidad producen modelos sesgados y erróneos: depurar bien es la base de la IA confiable y responsable.")]]]}
];
const menu = document.getElementById("menu"), cont = document.getElementById("contenido"), q = document.getElementById("buscar");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function card(it){return `<div class="item" data-t="${esc((it[0]+" "+it[1]+" "+it[2]).toLowerCase())}"><b>${esc(it[0])}</b>${esc(it[1])}<span class="fut"><i>Hacia el futuro</i>${esc(it[2])}</span></div>`}
cont.innerHTML = DATA.map(d => `<article class="panel" id="p-${d.id}"><header data-id="${d.id}"><h2>${d.t}</h2><span class="mas" aria-hidden="true">+</span></header><div class="cuerpo"><div><div class="inner"><p class="intro">${d.i}</p>${d.art?d.art.map(p=>`<p class="art">${p}</p>`).join("")+`<p class="firma">${d.firma}</p>`:""}${d.era?`<div class="chips" role="group" aria-label="Época">${["todos","pasado","presente"].map((e,k)=>`<button class="chip${k?"":" on"}" data-era="${e}" type="button">${e[0].toUpperCase()+e.slice(1)}</button>`).join("")}</div>`:""}${(d.s||[]).map(s=>`<h3>${s[0]}</h3><div class="grid">${s[1].map(card).join("")}</div>`).join("")}</div></div></div></article>`).join("");
menu.innerHTML = DATA.map(d => `<button class="tab" type="button" data-id="${d.id}" aria-expanded="false" aria-controls="p-${d.id}">${d.m}</button>`).join("");
function set(id, open, scroll){
  document.getElementById("p-"+id).classList.toggle("abierto", open);
  menu.querySelector(`[data-id="${id}"]`).setAttribute("aria-expanded", open);
  if(open && scroll) document.getElementById("p-"+id).scrollIntoView({block:"start"});
}
function toggle(id){const p=document.getElementById("p-"+id);const open=!p.classList.contains("abierto");DATA.forEach(d=>set(d.id,false));set(id,open,true)}
menu.addEventListener("click", e => {const b=e.target.closest(".tab");if(b)toggle(b.dataset.id)});
cont.addEventListener("click", e => {
  const chip=e.target.closest(".chip");
  if(chip){const p=chip.closest(".panel");p.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===chip));
    p.querySelectorAll(".item").forEach(i=>i.classList.toggle("hide",chip.dataset.era!=="todos"&&i.dataset.e!==chip.dataset.era));return}
  const h=e.target.closest("header[data-id]");if(h)toggle(h.dataset.id);
});
document.getElementById("abrirTodo").onclick = () => DATA.forEach(d => set(d.id,true));
document.getElementById("cerrarTodo").onclick = () => DATA.forEach(d => set(d.id,false));
q.addEventListener("input", () => {
  const v=q.value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(i=>i.classList.toggle("hide",!!v&&!i.dataset.t.includes(v)));
  if(v) DATA.forEach(d=>{const has=document.querySelectorAll(`#p-${d.id} .item:not(.hide)`).length>0;set(d.id,has)});
});
set("t1", true);

// Corriente de datos: paquetes que fluyen y esquivan el cursor
const $ = id => document.getElementById(id), cv = $("fx"), cx = cv.getContext("2d");
const reducido = matchMedia("(prefers-reduced-motion:reduce)").matches, COL = ["#4f7cff", "#ec4899", "#c0c8d4"];
let W, H, S = [], mx = -999, my = -999, n = 0;
const nuevo = alAzar => ({x: alAzar ? Math.random() * W : -12, y: Math.random() * H, v: .6 + Math.random() * 2.2, r: 1 + Math.random() * 2.2, c: COL[Math.random() * 3 | 0], f: Math.random() * 6.3});
function ajustar(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;S=Array.from({length:Math.min(140,W/8|0)},()=>nuevo(true))}
function dibujar(){
  cx.clearRect(0,0,W,H);
  S.forEach((p,i) => {p.x+=p.v;p.f+=.03;let y=p.y+Math.sin(p.f)*10;const dy=y-my,d=Math.hypot(p.x-mx,dy);
    if(d<110&&d>0)y+=dy/d*(110-d)*.4;cx.globalAlpha=.8;cx.fillStyle=p.c;cx.fillRect(p.x,y,p.r*3.2,p.r);if(p.x>W)S[i]=nuevo(false)});
  cx.globalAlpha=1; if(!reducido) requestAnimationFrame(dibujar);
}
cv.parentElement.addEventListener("mousemove", e => {const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
addEventListener("resize", ajustar);
setInterval(() => {n += Math.floor(Math.random() * 9000) + 500; $("n").textContent = n.toLocaleString("es-CO")}, reducido ? 2000 : 120);
ajustar(); dibujar();
