(() => {
  "use strict";

  const DEFAULT_PAGE_TEXTS = {
    equipmentLabel: "Equipamentos",
    equipmentTitle: "Conheça nossas opções",
    detailsButtonText: "Ver opções e detalhes",
    floatingButtonText: "Solicitar orçamento",
    budgetLabel: "Orçamento",
    budgetTitle: "Conte os detalhes do seu evento",
    budgetDescription: "Preencha as informações abaixo. Os equipamentos marcados serão incluídos automaticamente na mensagem.",
    submitButtonText: "Enviar orçamento pelo WhatsApp",
    formNote: "Ao clicar, o WhatsApp será aberto com as informações preenchidas.",
    modalEyebrow: "Opções disponíveis",
    optionLegend: "Escolha uma opção",
    extrasTitle: "Adicionais",
    selectedLabel: "Selecionado",
    modalDefaultSelection: "Escolha uma opção acima",
    addOptionText: "Adicionar ao orçamento",
    videoButtonText: "Ver vídeo do equipamento"
  };

  const DEFAULT_EQUIPMENT = [
    {name:"Pista Paris/Galáxia",cardDescription:"Pista iluminada para destacar a área principal da festa.",modalDescription:"Pista iluminada para transformar a área principal da festa e valorizar as fotos e vídeos do evento.",features:["Montagem inclusa","Iluminação LED","Tamanhos variados"],options:[{id:"compacta",name:"Pista Compacta",detail:"Ideal para eventos menores e espaços reduzidos.",badge:"Essencial"},{id:"media",name:"Pista Média",detail:"Equilíbrio entre presença visual e espaço disponível.",badge:"Mais escolhida"},{id:"grande",name:"Pista Grande",detail:"Maior impacto para salões amplos e grandes festas.",badge:"Premium"}],extras:["Personalização visual","Montagem antecipada"],image:"assets/images/equipamento-01.svg"},
    {name:"Totem Retrô",cardDescription:"Fotos com um visual marcante e interação para os convidados.",modalDescription:"Experiência fotográfica com visual retrô para divertir os convidados e criar lembranças do evento.",features:["Fotos digitais","Operador no evento","Layout personalizado"],options:[{id:"digital",name:"Pacote Digital",detail:"Fotos enviadas digitalmente, sem impressão.",badge:"Econômico"},{id:"impressao",name:"Com Impressão",detail:"Fotos digitais e impressões durante o evento.",badge:"Mais escolhida"},{id:"premium",name:"Retrô Premium",detail:"Impressão, acessórios e personalização completa.",badge:"Premium"}],extras:["Álbum de recordações","Moldura personalizada"],image:"assets/images/equipamento-02.svg"},
    {name:"Cabine Inglesa",cardDescription:"Um cenário clássico para fotos divertidas e memoráveis.",modalDescription:"Cenário clássico e marcante que funciona como atração, decoração e ponto de fotografia.",features:["Cenário temático","Fotos digitais","Acompanhamento"],options:[{id:"cenario",name:"Somente Cenário",detail:"Cabine montada como espaço para fotos dos convidados.",badge:"Essencial"},{id:"digital",name:"Cabine Digital",detail:"Cenário com captura e entrega digital das fotos.",badge:"Popular"},{id:"impressao",name:"Cabine com Impressão",detail:"Fotos digitais e impressões personalizadas.",badge:"Completo"}],extras:["Acessórios temáticos","Álbum para mensagens"],image:"assets/images/equipamento-03.svg"},
    {name:"Máquina de Pelúcia",cardDescription:"Uma atração interativa para ações, festas e ativações de marca.",modalDescription:"Atração interativa para festas, ações promocionais e ativações de marca com brindes.",features:["Alta interação","Brindes personalizáveis","Uso livre no evento"],options:[{id:"simples",name:"Máquina Simples",detail:"Estrutura padrão para pelúcias ou brindes.",badge:"Essencial"},{id:"led",name:"Máquina LED",detail:"Visual iluminado para maior destaque no evento.",badge:"Destaque"},{id:"personalizada",name:"Máquina Personalizada",detail:"Adesivação e comunicação visual da marca ou festa.",badge:"Premium"}],extras:["Reposição de brindes","Adesivação completa"],image:"assets/images/equipamento-04.svg"},
    {name:"Realidade Virtual",cardDescription:"Experiências imersivas para surpreender diferentes públicos.",modalDescription:"Experiência imersiva e tecnológica para entreter convidados ou criar ações de marca.",features:["Equipamento higienizado","Monitor responsável","Experiências variadas"],options:[{id:"individual",name:"Estação Individual",detail:"Uma estação de realidade virtual para interação alternada.",badge:"Essencial"},{id:"dupla",name:"Estação Dupla",detail:"Duas estações para reduzir filas e ampliar a experiência.",badge:"Mais escolhida"},{id:"arena",name:"Arena VR",detail:"Estrutura ampliada para eventos com maior público.",badge:"Premium"}],extras:["TV para exibição","Experiência personalizada"],image:"assets/images/equipamento-05.svg"},
    {name:"Plataforma 360",cardDescription:"Vídeos dinâmicos para compartilhar nas redes sociais.",modalDescription:"Produção de vídeos em movimento, prontos para compartilhar nas redes sociais.",features:["Vídeos digitais","Iluminação inclusa","Compartilhamento rápido"],options:[{id:"2h",name:"Pacote 2 horas",detail:"Para eventos menores ou como atração pontual.",badge:"Essencial"},{id:"3h",name:"Pacote 3 horas",detail:"Boa duração para atender a maioria dos convidados.",badge:"Mais escolhida"},{id:"4h",name:"Pacote 4 horas",detail:"Maior disponibilidade para festas e eventos longos.",badge:"Completo"}],extras:["Vídeo personalizado","Tapete e separadores"],image:"assets/images/equipamento-06.svg",video:"assets/videos/plataforma-360-demo.mp4"},
    {name:"Totem Fotográfico",cardDescription:"Fotos rápidas e personalizadas durante o evento.",modalDescription:"Fotos rápidas e personalizadas para registrar os convidados durante o evento.",features:["Uso intuitivo","Layout personalizado","Fotos digitais"],options:[{id:"digital",name:"Totem Digital",detail:"Fotos digitais sem impressão.",badge:"Econômico"},{id:"impressao",name:"Totem com Impressão",detail:"Impressões personalizadas durante o evento.",badge:"Popular"},{id:"gif",name:"Totem Foto + GIF",detail:"Fotos, GIFs e conteúdo digital para redes sociais.",badge:"Interativo"}],extras:["Acessórios para fotos","Álbum de recordações"],image:"assets/images/equipamento-07.svg"},
    {name:"Plataforma Aérea",cardDescription:"Uma experiência visual diferenciada para fotos e vídeos.",modalDescription:"Experiência visual diferenciada para produzir fotos e vídeos com maior impacto.",features:["Operação acompanhada","Iluminação inclusa","Conteúdo digital"],options:[{id:"compacta",name:"Estrutura Compacta",detail:"Indicada para espaços menores e ativações pontuais.",badge:"Essencial"},{id:"standard",name:"Estrutura Standard",detail:"Equilíbrio entre impacto, espaço e capacidade.",badge:"Mais escolhida"},{id:"show",name:"Experiência Show",detail:"Estrutura completa com iluminação e personalização.",badge:"Premium"}],extras:["Identidade visual","Iluminação especial"],image:"assets/images/equipamento-08.svg"}
  ];

  const state = {
    step: 1,
    model: "modelo-01",
    colors: {...LA_PALETTES[0]},
    info: {
      businessName: "LA Eventos",
      slogan: "Experiências inesquecíveis",
      mainTitle: "Transforme seu evento em uma experiência inesquecível",
      description: "Estrutura completa para momentos especiais.",
      whatsapp: "",
      instagram: "",
      buttonText: "Solicitar orçamento",
      serviceArea: ""
    },
    pageTexts: {...DEFAULT_PAGE_TEXTS},
    equipment: JSON.parse(JSON.stringify(DEFAULT_EQUIPMENT)),
    files: {logo:null, hero:null, equipmentImages:Array(8).fill(null), equipmentVideos:Array(8).fill(null)},
    dataUrls: {logo:"", hero:"", equipmentImages:Array(8).fill(""), equipmentVideos:Array(8).fill("")},
    formFields: [],
    heroTitleStyle: {width:760,size:72,x:0,y:0,align:"center",animation:"fade-up"},
    buttonStyles: {
      hero:{bg:"#ffffff",text:"#111111",border:"#ffffff",radius:10,borderWidth:0,effect:"lift"},
      details:{bg:"#e7e7e7",text:"#111111",border:"#777777",radius:12,borderWidth:2,effect:"metal"}
    }
  };

  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => [...ctx.querySelectorAll(s)];

  const els = {
    modelsGrid: $("#modelsGrid"),
    paletteGrid: $("#paletteGrid"),
    nextBtn: $("#nextBtn"),
    backBtn: $("#backBtn"),
    saveBtn: $("#saveBtn"),
    loadSavedBtn: $("#loadSavedBtn"),
    savedProjectInput: $("#savedProjectInput"),
    summaryModel: $("#summaryModel"),
    summaryStep: $("#summaryStep"),
    livePreview: $("#livePreview"),
    previewFrame: $("#previewFrame"),
    finalSummary: $("#finalSummary"),
    toast: $("#toast")
  };

  function readableTextColor(hex){
    const value=String(hex||"").trim().replace("#","");
    const normalized=value.length===3 ? value.split("").map(c=>c+c).join("") : value;
    if(!/^[0-9a-f]{6}$/i.test(normalized)) return "#171411";
    const rgb=[0,2,4].map(i=>parseInt(normalized.slice(i,i+2),16)/255);
    const linear=c=>c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4);
    const luminance=.2126*linear(rgb[0])+.7152*linear(rgb[1])+.0722*linear(rgb[2]);
    return luminance>.48 ? "#171411" : "#ffffff";
  }

  function toast(message){
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  function renderModels(){
    els.modelsGrid.innerHTML = LA_MODELS.map(model => `
      <article class="model-card ${state.model===model.id?"selected":""}" data-model="${model.id}">
        <div class="model-thumb" style="background-image:url('${model.image}')"><h3>${model.title}</h3></div>
        <div class="model-info"><strong>${model.name}</strong><small>${model.subtitle}</small></div>
      </article>`).join("");

    $$(".model-card", els.modelsGrid).forEach(card => card.addEventListener("click", () => {
      state.model = card.dataset.model;
      renderModels();
      updatePreview();
    }));
  }

  function renderPalettes(){
    els.paletteGrid.innerHTML = LA_PALETTES.map((p,i) => `
      <button type="button" class="palette-card ${state.colors.name===p.name?"active":""}" data-index="${i}"
        style="background:linear-gradient(135deg,${p.primary},${p.secondary});color:${p.text}">
        ${p.name}
      </button>`).join("");

    $$(".palette-card", els.paletteGrid).forEach(btn => btn.addEventListener("click", () => {
      state.colors = {...LA_PALETTES[Number(btn.dataset.index)]};
      syncColorInputs();
      renderPalettes();
      updatePreview();
    }));
  }

  function syncColorInputs(){
    $("#primaryColor").value = state.colors.primary;
    $("#secondaryColor").value = state.colors.secondary;
    $("#backgroundColor").value = state.colors.background;
    $("#textColor").value = state.colors.text;
  }

  function mimeForPath(path){
    const ext=String(path).split(".").pop().toLowerCase();
    return ({svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",mp4:"video/mp4",webm:"video/webm"})[ext]||"application/octet-stream";
  }

  function embeddedAssetUrl(template,path){
    const encoded=template?.binary?.[path];
    return typeof encoded==="string" ? `data:${mimeForPath(path)};base64,${encoded}` : "";
  }

  function effectCss(selector,style){
    const base=`${selector}{background:${style.bg}!important;color:${style.text}!important;border:${style.borderWidth}px solid ${style.border}!important;border-radius:${style.radius}px!important;position:relative;overflow:hidden;transition:.25s ease;}`;
    if(style.effect==="lift") return base+`${selector}:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(0,0,0,.28);}`;
    if(style.effect==="pulse") return base+`${selector}{animation:laBtnPulse 1.8s ease-in-out infinite;}@keyframes laBtnPulse{50%{transform:scale(1.035);box-shadow:0 0 0 7px color-mix(in srgb,${style.bg} 22%,transparent)}}`;
    if(style.effect==="shine") return base+`${selector}::after{content:"";position:absolute;top:-80%;left:-35%;width:25%;height:260%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);transform:rotate(20deg);animation:laBtnShine 2.4s linear infinite;}@keyframes laBtnShine{to{left:125%}}`;
    if(style.effect==="metal") return base+`${selector}{background:linear-gradient(180deg,color-mix(in srgb,${style.bg} 72%,white),${style.bg},color-mix(in srgb,${style.bg} 78%,black))!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.85),inset 0 -2px 3px rgba(0,0,0,.32),0 2px 4px rgba(0,0,0,.25);text-shadow:0 1px rgba(255,255,255,.35);}${selector}:hover{filter:brightness(1.08);}`;
    if(style.effect==="glass") return base+`${selector}{background:color-mix(in srgb,${style.bg} 58%,transparent)!important;backdrop-filter:blur(12px) saturate(145%);-webkit-backdrop-filter:blur(12px) saturate(145%);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 22px rgba(0,0,0,.18)!important;}`;
    if(style.effect==="neon") return base+`${selector}{box-shadow:0 0 7px ${style.border},0 0 18px color-mix(in srgb,${style.border} 70%,transparent),inset 0 0 9px color-mix(in srgb,${style.border} 35%,transparent)!important;text-shadow:0 0 7px currentColor;}${selector}:hover{filter:brightness(1.16);}`;
    return base;
  }

  function buildPreviewDocument(){
    const template=window.LA_TEMPLATE_DATA?.[state.model];
    if(!template) return "<!doctype html><p>Modelo não encontrado.</p>";
    let html=String(template.text["index.html"]||"");
    let css=String(template.text["style.css"]||"");
    let script=String(template.text["script.js"]||"");
    let config={}; try{config=JSON.parse(template.text["config.json"]||"{}");}catch{}
    ({html,script,config}=applyProjectToTemplate(html,script,config));

    const allPaths=[...Object.keys(template.binary||{})];
    allPaths.forEach(path=>{const url=embeddedAssetUrl(template,path); if(url){html=html.split(path).join(url);css=css.split(path).join(url);script=script.split(path).join(url);}});
    if(state.dataUrls.logo) html=html.replace(/(?:assets\/images\/logo-placeholder\.svg|assets\/midias\/identidade\/logo-cliente\.[a-z0-9]+)/gi,state.dataUrls.logo);
    if(state.dataUrls.hero){html=html.replace(/assets\/midias\/hero\/hero-cliente\.[a-z0-9]+/gi,state.dataUrls.hero);css=css.replace(/assets\/midias\/hero\/hero-cliente\.[a-z0-9]+/gi,state.dataUrls.hero);}
    state.dataUrls.equipmentImages.forEach((url,i)=>{if(!url)return;const n=String(i+1).padStart(2,"0");const re=new RegExp(`assets/(?:images|midias/equipamentos)/equipamento-${n}\\.[a-z0-9]+`,"gi");html=html.replace(re,url);css=css.replace(re,url);script=script.replace(re,url);});

    const hs=state.heroTitleStyle, bs=state.buttonStyles;
    const anim={"fade-up":"from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:translateY(0)}","zoom-in":"from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}","slide-left":"from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:translateX(0)}","none":""}[hs.animation]||"";
    css+=`\n:root{--primary:${state.colors.primary};--primary-dark:${state.colors.secondary};--background:${state.colors.background};--text:${state.colors.text};}\n.hero [data-generator-text="mainTitle"]{max-width:${hs.width}px!important;font-size:clamp(2rem,7vw,${hs.size}px)!important;text-align:${hs.align}!important;white-space:pre-line!important;position:relative!important;left:${hs.x}px!important;top:${hs.y}px!important;${hs.animation!=="none"?"animation:laHeroTitle .85s cubic-bezier(.2,.8,.2,1) both;":""}}\n${anim?`@keyframes laHeroTitle{${anim}}`:""}\n${effectCss('.hero .cta-button,.hero .btn-primary,.hero a[href*="whatsapp"],.hero button',bs.hero)}\n${effectCss('.details-btn,.equipment-card .details-btn',bs.details)}\nhtml{scroll-behavior:smooth}body{margin:0}`;
    const safeCss=css.replace(/<\/style/gi,"<\\/style"), safeScript=script.replace(/<\/script/gi,"<\\/script");
    html=html.replace(/<link[^>]+href=["']style\.css["'][^>]*>/i,`<style>${safeCss}</style>`);
    html=html.replace(/<script[^>]+src=["']script\.js["'][^>]*><\/script>/i,`<script>${safeScript}<\/script>`);
    html=html.replace(/<a([^>]+href=["'][^"']*whatsapp[^"']*["'][^>]*)>/gi,'<a$1 onclick="return false">');
    return html;
  }

  let previewTimer;
  function updatePreview(){
    const model = LA_MODELS.find(m => m.id === state.model) || LA_MODELS[0];
    els.summaryModel.textContent = model.name;
    els.livePreview.className = `live-preview ${els.livePreview.classList.contains("mobile") ? "mobile" : ""} ${state.model}`;
    clearTimeout(previewTimer);
    previewTimer=setTimeout(()=>{els.previewFrame.srcdoc=buildPreviewDocument();},120);
  }

  function showStep(step){
    state.step = Math.max(1, Math.min(6, step));
    $$(".step-screen").forEach((screen,i) => screen.classList.toggle("active", i+1 === state.step));
    $$(".progress-step").forEach((item,i) => {
      item.classList.toggle("active", i+1 === state.step);
      item.classList.toggle("completed", i+1 < state.step);
    });
    els.summaryStep.textContent = `${state.step} de 6`;
    els.backBtn.style.visibility = state.step === 1 ? "hidden" : "visible";
    els.nextBtn.style.display = state.step === 6 ? "none" : "inline-block";
    els.nextBtn.textContent = state.step === 5 ? "Revisar e exportar" : "Próxima etapa";
    if(state.step === 6) renderFinalSummary();
    window.scrollTo({top:0,behavior:"smooth"});
  }

  function escAttr(value){
    return String(value ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  }

  function splitList(value){
    return String(value || "").split(/\n|,/).map(v => v.trim()).filter(Boolean);
  }

  function renderEquipmentEditors(){
    const host = $("#equipmentEditors");
    host.innerHTML = state.equipment.map((item,index) => `
      <details class="equipment-editor" data-equipment-index="${index}">
        <summary><span>${String(index+1).padStart(2,"0")} — <b data-editor-title>${escAttr(item.name)}</b></span><small>Editar conteúdo</small></summary>
        <div class="equipment-editor-body">
          <div class="form-grid">
            <label class="field"><span>Nome do equipamento</span><input data-eq-field="name" value="${escAttr(item.name)}"></label>
            <label class="field"><span>Descrição do card</span><input data-eq-field="cardDescription" value="${escAttr(item.cardDescription)}"></label>
            <label class="field full"><span>Descrição completa do modal</span><textarea data-eq-field="modalDescription">${escAttr(item.modalDescription)}</textarea></label>
            <label class="field full"><span>Características</span><input data-eq-list="features" value="${escAttr(item.features.join(", "))}"><small class="field-help">Separe por vírgulas. Ex.: Montagem inclusa, Iluminação LED, Tamanhos variados</small></label>
            <label class="field full"><span>Adicionais</span><input data-eq-list="extras" value="${escAttr(item.extras.join(", "))}"><small class="field-help">Separe por vírgulas. Deixe vazio para não exibir adicionais.</small></label>
          </div>
          <div class="equipment-media-grid">
            <label class="equipment-media-upload">
              <input type="file" accept="image/*" data-equipment-image hidden>
              <span class="media-icon">🖼️</span>
              <span><b>Imagem deste equipamento</b><small data-image-file-name>${state.files.equipmentImages[index]?.name || "Selecionar imagem"}</small></span>
              <img data-equipment-image-preview class="equipment-media-preview ${state.dataUrls.equipmentImages[index] ? "" : "hidden"}" src="${state.dataUrls.equipmentImages[index] || ""}" alt="Prévia da imagem">
            </label>
            <label class="equipment-media-upload">
              <input type="file" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov" data-equipment-video hidden>
              <span class="media-icon">🎥</span>
              <span><b>Vídeo deste equipamento</b><small data-video-file-name>${state.files.equipmentVideos[index]?.name || "Selecionar vídeo (opcional)"}</small></span>
              <span class="video-selected ${state.files.equipmentVideos[index] ? "" : "hidden"}" data-video-selected>Vídeo selecionado</span>
            </label>
          </div>
          <div class="option-editor-grid">
            ${item.options.map((option,optIndex)=>`
              <div class="option-editor" data-option-index="${optIndex}">
                <strong>Opção ${optIndex+1}</strong>
                <label class="field"><span>Nome</span><input data-option-field="name" value="${escAttr(option.name)}"></label>
                <label class="field"><span>Descrição</span><textarea data-option-field="detail">${escAttr(option.detail)}</textarea></label>
                <label class="field"><span>Selo</span><input data-option-field="badge" value="${escAttr(option.badge)}"></label>
              </div>`).join("")}
          </div>
        </div>
      </details>`).join("");

    $$(".equipment-editor",host).forEach(editor => {
      const index = Number(editor.dataset.equipmentIndex);
      $$('[data-eq-field]',editor).forEach(input => input.addEventListener("input",()=>{
        state.equipment[index][input.dataset.eqField]=input.value;
        if(input.dataset.eqField==="name") editor.querySelector("[data-editor-title]").textContent=input.value||`Equipamento ${index+1}`;
        updatePreview();
      }));
      $$('[data-eq-list]',editor).forEach(input => input.addEventListener("input",()=>{
        state.equipment[index][input.dataset.eqList]=splitList(input.value);updatePreview();
      }));
      const imageInput=editor.querySelector("[data-equipment-image]");
      imageInput.addEventListener("change",async()=>{
        const file=imageInput.files[0]; if(!file) return;
        state.files.equipmentImages[index]=file;
        state.dataUrls.equipmentImages[index]=await readFile(file);
        editor.querySelector("[data-image-file-name]").textContent=file.name;
        const preview=editor.querySelector("[data-equipment-image-preview]");
        preview.src=state.dataUrls.equipmentImages[index]; preview.classList.remove("hidden");
        updatePreview();toast(`Imagem definida para ${state.equipment[index].name}.`);
      });
      const videoInput=editor.querySelector("[data-equipment-video]");
      videoInput.addEventListener("change",()=>{
        const file=videoInput.files[0]; if(!file) return;
        state.files.equipmentVideos[index]=file;
        editor.querySelector("[data-video-file-name]").textContent=file.name;
        editor.querySelector("[data-video-selected]").classList.remove("hidden");
        toast(`Vídeo definido para ${state.equipment[index].name}.`);
      });
      $$(".option-editor",editor).forEach(optionEditor=>{
        const optionIndex=Number(optionEditor.dataset.optionIndex);
        $$('[data-option-field]',optionEditor).forEach(input=>input.addEventListener("input",()=>{
          state.equipment[index].options[optionIndex][input.dataset.optionField]=input.value;updatePreview();
        }));
      });
    });
  }

  function bindPageTextFields(){
    Object.keys(state.pageTexts).forEach(key=>{
      const input=$("#"+key); if(!input) return;
      input.value=state.pageTexts[key];
      input.addEventListener("input",()=>{state.pageTexts[key]=input.value;updatePreview();});
    });
  }

  function syncHeroTitleControls(){
    const map={heroTitleWidth:"width",heroTitleSize:"size",heroTitleX:"x",heroTitleY:"y",heroTitleAlign:"align",heroTitleAnimation:"animation"};
    Object.entries(map).forEach(([id,key])=>{const input=$("#"+id);if(!input)return;input.value=state.heroTitleStyle[key];const out=$("#"+id+"Value");if(out)out.textContent=`${state.heroTitleStyle[key]} px`;});
  }

  function bindHeroTitleControls(){
    const map={heroTitleWidth:"width",heroTitleSize:"size",heroTitleX:"x",heroTitleY:"y",heroTitleAlign:"align",heroTitleAnimation:"animation"};
    Object.entries(map).forEach(([id,key])=>{const input=$("#"+id);if(!input)return;input.addEventListener("input",()=>{state.heroTitleStyle[key]=input.type==="range"?Number(input.value):input.value;const out=$("#"+id+"Value");if(out)out.textContent=`${input.value} px`;updatePreview();});});
    syncHeroTitleControls();
  }

  function syncButtonStyleControls(){
    const ids={heroButtonBg:["hero","bg"],heroButtonText:["hero","text"],heroButtonBorder:["hero","border"],heroButtonRadius:["hero","radius"],heroButtonBorderWidth:["hero","borderWidth"],heroButtonEffect:["hero","effect"],detailsButtonBg:["details","bg"],detailsButtonTextColor:["details","text"],detailsButtonBorder:["details","border"],detailsButtonRadius:["details","radius"],detailsButtonBorderWidth:["details","borderWidth"],detailsButtonEffect:["details","effect"]};
    Object.entries(ids).forEach(([id,[target,key]])=>{const el=$("#"+id);if(!el)return;el.value=state.buttonStyles[target][key];const out=$("#"+id+"Value");if(out)out.textContent=`${el.value} px`;});
  }
  function bindButtonStyleControls(){
    const ids={heroButtonBg:["hero","bg"],heroButtonText:["hero","text"],heroButtonBorder:["hero","border"],heroButtonRadius:["hero","radius"],heroButtonBorderWidth:["hero","borderWidth"],heroButtonEffect:["hero","effect"],detailsButtonBg:["details","bg"],detailsButtonTextColor:["details","text"],detailsButtonBorder:["details","border"],detailsButtonRadius:["details","radius"],detailsButtonBorderWidth:["details","borderWidth"],detailsButtonEffect:["details","effect"]};
    Object.entries(ids).forEach(([id,[target,key]])=>{const el=$("#"+id);if(!el)return;el.addEventListener("input",()=>{state.buttonStyles[target][key]=el.type==="range"?Number(el.value):el.value;const out=$("#"+id+"Value");if(out)out.textContent=`${el.value} px`;updatePreview();});});
    const presets={metal:{bg:"#d7d7d7",text:"#111111",border:"#777777",radius:12,borderWidth:2,effect:"metal"},glass:{bg:"#ffffff",text:"#111111",border:"#ffffff",radius:14,borderWidth:1,effect:"glass"},neon:{bg:"#111111",text:"#ffffff",border:"#8b5cf6",radius:10,borderWidth:2,effect:"neon"},clean:{bg:"#ffffff",text:"#111111",border:"#d0d0d0",radius:8,borderWidth:1,effect:"lift"}};
    $$("[data-details-preset]").forEach(btn=>btn.addEventListener("click",()=>{state.buttonStyles.details={...state.buttonStyles.details,...presets[btn.dataset.detailsPreset]};syncButtonStyleControls();updatePreview();}));
    syncButtonStyleControls();
  }

  function bindInfoFields(){
    Object.keys(state.info).forEach(key => {
      const input = $("#" + key);
      if(!input) return;
      input.value = state.info[key];
      input.addEventListener("input", () => {
        state.info[key] = input.value;
        updatePreview();
      });
    });
  }

  function bindColors(){
    const map = {
      primaryColor:"primary",
      secondaryColor:"secondary",
      backgroundColor:"background",
      textColor:"text"
    };
    Object.entries(map).forEach(([id,key]) => {
      $("#" + id).addEventListener("input", e => {
        state.colors = {...state.colors, name:"Personalizada", [key]:e.target.value};
        renderPalettes();
        updatePreview();
      });
    });
  }

  function readFile(file){
    return new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function bindDropZones(){
    $$(".drop-zone").forEach(zone => {
      const input = $("#" + zone.dataset.input);
      zone.addEventListener("click", () => input.click());
      ["dragenter","dragover"].forEach(evt => zone.addEventListener(evt, e => {
        e.preventDefault(); zone.classList.add("dragover");
      }));
      ["dragleave","drop"].forEach(evt => zone.addEventListener(evt, e => {
        e.preventDefault(); zone.classList.remove("dragover");
      }));
      zone.addEventListener("drop", e => {
        input.files = e.dataTransfer.files;
        input.dispatchEvent(new Event("change"));
      });
    });

    $("#logoInput").addEventListener("change", async e => {
      const file = e.target.files[0];
      if(!file) return;
      state.files.logo = file;
      state.dataUrls.logo = await readFile(file);
      $("#logoFileName").textContent = file.name;
      $("#logoUploadPreview").src = state.dataUrls.logo;
      $("#logoUploadPreview").classList.remove("hidden");
      updatePreview();
    });

    $("#heroInput").addEventListener("change", async e => {
      const file = e.target.files[0];
      if(!file) return;
      state.files.hero = file;
      state.dataUrls.hero = await readFile(file);
      $("#heroFileName").textContent = file.name;
      $("#heroUploadPreview").src = state.dataUrls.hero;
      $("#heroUploadPreview").classList.remove("hidden");
      updatePreview();
    });
  }

  function collectFormFields(){
    state.formFields = $$("#formFieldsGrid input:checked").map(input => input.value);
  }

  function renderFinalSummary(){
    collectFormFields();
    const model = LA_MODELS.find(m => m.id === state.model);
    els.finalSummary.innerHTML = `
      <p><span>Modelo</span><strong>${model.name}</strong></p>
      <p><span>Empresa</span><strong>${state.info.businessName || "Não informada"}</strong></p>
      <p><span>Paleta</span><strong>${state.colors.name}</strong></p>
      <p><span>Logo</span><strong>${state.files.logo?.name || "Não enviada"}</strong></p>
      <p><span>Imagem principal</span><strong>${state.files.hero?.name || "Não enviada"}</strong></p>
      <p><span>Imagens dos equipamentos</span><strong>${state.files.equipmentImages.filter(Boolean).length} de ${state.equipment.length}</strong></p>
      <p><span>Vídeos dos equipamentos</span><strong>${state.files.equipmentVideos.filter(Boolean).length}</strong></p>
      <p><span>Campos do orçamento</span><strong>${state.formFields.length}</strong></p>`;
  }

  function serializableState(){
    collectFormFields();
    return {
      version:"4.7",
      savedAt:new Date().toISOString(),
      step:state.step,
      model:state.model,
      colors:state.colors,
      info:state.info,
      pageTexts:state.pageTexts,
      equipment:state.equipment,
      fileNames:{
        logo:state.files.logo?.name || "",
        hero:state.files.hero?.name || "",
        equipmentImages:state.files.equipmentImages.map(file=>file?.name || ""),
        equipmentVideos:state.files.equipmentVideos.map(file=>file?.name || "")
      },
      formFields:state.formFields,
      heroTitleStyle:state.heroTitleStyle,
      buttonStyles:state.buttonStyles
    };
  }

  function saveProject(){
    const content=JSON.stringify(serializableState(),null,2);
    localStorage.setItem("laGeneratorProject",content);
    downloadBlob(content,"projeto-la-generator.json","application/json");
    toast("Projeto salvo no navegador e baixado em JSON.");
  }

  async function zipFileToFile(zip,path){
    const blob=await zip.file(path).async("blob");
    return new File([blob],path.split("/").pop(),{type:blob.type||"application/octet-stream"});
  }

  async function restoreSavedProject(saved,zip=null){
    state.model=saved.model||state.model;
    state.colors={...state.colors,...saved.colors};
    state.info={...state.info,...saved.info};
    state.pageTexts={...state.pageTexts,...saved.pageTexts};
    state.heroTitleStyle={...state.heroTitleStyle,...saved.heroTitleStyle};
    if(saved.buttonStyles){state.buttonStyles={hero:{...state.buttonStyles.hero,...saved.buttonStyles.hero},details:{...state.buttonStyles.details,...saved.buttonStyles.details}};}
    if(Array.isArray(saved.equipment)&&saved.equipment.length)state.equipment=saved.equipment;
    if(Array.isArray(saved.formFields))state.formFields=saved.formFields;
    state.files={logo:null,hero:null,equipmentImages:Array(state.equipment.length).fill(null),equipmentVideos:Array(state.equipment.length).fill(null)};
    state.dataUrls={logo:"",hero:"",equipmentImages:Array(state.equipment.length).fill(""),equipmentVideos:Array(state.equipment.length).fill("")};
    if(zip){
      const names=Object.keys(zip.files);
      const logoPath=names.find(n=>/^assets\/midias\/identidade\/logo-cliente\./i.test(n));
      const heroPath=names.find(n=>/^assets\/midias\/hero\/hero-cliente\./i.test(n));
      if(logoPath){state.files.logo=await zipFileToFile(zip,logoPath);state.dataUrls.logo=await readFile(state.files.logo);}
      if(heroPath){state.files.hero=await zipFileToFile(zip,heroPath);state.dataUrls.hero=await readFile(state.files.hero);}
      for(let i=0;i<state.equipment.length;i++){
        const num=String(i+1).padStart(2,"0");
        const imagePath=names.find(n=>new RegExp(`^assets/midias/equipamentos/equipamento-${num}\\.`,'i').test(n));
        const videoPath=names.find(n=>new RegExp(`^assets/midias/videos/equipamento-${num}\\.`,'i').test(n));
        if(imagePath){state.files.equipmentImages[i]=await zipFileToFile(zip,imagePath);state.dataUrls.equipmentImages[i]=await readFile(state.files.equipmentImages[i]);}
        if(videoPath)state.files.equipmentVideos[i]=await zipFileToFile(zip,videoPath);
      }
    }
    bindInfoValuesOnly();
    Object.keys(state.pageTexts).forEach(key=>{const input=$("#"+key);if(input)input.value=state.pageTexts[key]||"";});
    syncHeroTitleControls();syncButtonStyleControls();renderEquipmentEditors();syncColorInputs();renderModels();renderPalettes();updatePreview();showStep(saved.step||1);
    if(state.files.logo){$("#logoFileName").textContent=state.files.logo.name;$("#logoUploadPreview").src=state.dataUrls.logo;$("#logoUploadPreview").classList.remove("hidden");}
    if(state.files.hero){$("#heroFileName").textContent=state.files.hero.name;$("#heroUploadPreview").src=state.dataUrls.hero;$("#heroUploadPreview").classList.remove("hidden");}
  }

  async function loadProjectFile(file){
    if(!file)return;
    try{
      let saved,zip=null;
      if(file.name.toLowerCase().endsWith(".zip")){
        zip=await JSZip.loadAsync(file);
        const entry=zip.file("projeto-la-generator.json");
        if(!entry)throw new Error("Este ZIP não possui projeto-la-generator.json.");
        saved=JSON.parse(await entry.async("string"));
      }else saved=JSON.parse(await file.text());
      await restoreSavedProject(saved,zip);
      toast(zip?"Projeto e mídias carregados do ZIP.":"Projeto carregado do JSON.");
    }catch(err){console.error(err);toast(err.message||"Não foi possível carregar o projeto.");}
    finally{els.savedProjectInput.value="";}
  }

  function loadProject(){els.savedProjectInput.click();}

  function bindInfoValuesOnly(){
    Object.keys(state.info).forEach(key => {
      const input = $("#" + key);
      if(input) input.value = state.info[key] || "";
    });
  }

  function downloadBlob(content, filename, type){
    const blob = new Blob([content], {type});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeText(value){
    return String(value || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function generateLandingHtml(){
    collectFormFields();
    const fields = state.formFields.map(field => {
      const lower = field.toLowerCase();
      const type = lower.includes("data") ? "date" : lower.includes("telefone") ? "tel" : lower.includes("quantidade") || lower.includes("orçamento") ? "number" : "text";
      if(lower.includes("mensagem")) return `<label>${safeText(field)}<textarea name="${safeText(field)}"></textarea></label>`;
      return `<label>${safeText(field)}<input type="${type}" name="${safeText(field)}"></label>`;
    }).join("\n");

    const heroStyle = state.dataUrls.hero ? `background-image:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.2)),url('${state.dataUrls.hero}');` : "";
    const logo = state.dataUrls.logo ? `<img class="logo" src="${state.dataUrls.logo}" alt="Logo">` : "";

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeText(state.info.businessName || "Landing Page")}</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:"Sora",Arial,sans-serif;background:${state.colors.background};color:${state.colors.text}}
.hero{min-height:92vh;padding:32px 7%;display:flex;align-items:center;background:linear-gradient(135deg,${state.colors.secondary},${state.colors.primary});background-size:cover;background-position:center;${heroStyle}}
.content{max-width:720px}.logo{max-width:150px;max-height:90px;object-fit:contain;margin-bottom:24px}h1{font-size:clamp(2.5rem,7vw,5.5rem);line-height:.95;margin:.2em 0}.slogan{opacity:.85}.cta{display:inline-block;background:${state.colors.primary};color:#fff;padding:15px 20px;border-radius:10px;text-decoration:none;font-weight:bold}
.form-section{padding:70px 7%;max-width:900px;margin:auto}form{display:grid;grid-template-columns:1fr 1fr;gap:16px}label{display:grid;gap:7px;font-weight:bold}input,textarea{padding:14px;border-radius:10px;border:1px solid #ffffff33;background:#ffffff12;color:inherit}textarea{min-height:120px;grid-column:1/-1}.submit{grid-column:1/-1;border:0;padding:16px;border-radius:10px;background:${state.colors.primary};color:#fff;font-weight:bold;cursor:pointer}@media(max-width:650px){form{grid-template-columns:1fr}.submit,textarea{grid-column:auto}}
</style>
</head>
<body>
<section class="hero"><div class="content">${logo}<strong>${safeText(state.info.businessName)}</strong><p class="slogan">${safeText(state.info.slogan)}</p><h1>${safeText(state.info.mainTitle)}</h1><p>${safeText(state.info.description)}</p><a class="cta" href="#orcamento">${safeText(state.info.buttonText || "Solicitar orçamento")}</a></div></section>
<section id="orcamento" class="form-section"><h2>Solicite seu orçamento</h2><form id="budgetForm">${fields}<button class="submit" type="submit">Enviar pelo WhatsApp</button></form></section>
<script>
document.getElementById("budgetForm").addEventListener("submit",function(e){e.preventDefault();const data=new FormData(this);let text="Olá! Gostaria de solicitar um orçamento.%0A%0A";for(const [k,v] of data.entries()){text+=encodeURIComponent(k+": "+v)+"%0A"}window.open("https://wa.me/${safeText(state.info.whatsapp)}?text="+text,"_blank")});
<\/script>
</body></html>`;
  }


  function replaceTextInHtml(html, selector, value){
    if(!value) return html;
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll(selector).forEach(el => el.textContent = value);
    return "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  }

  function applyProjectToTemplate(html, script, config){
    const doc = new DOMParser().parseFromString(html, "text/html");
    const textMap = {
      businessName: state.info.businessName,
      slogan: state.info.slogan,
      mainTitle: state.info.mainTitle,
      description: state.info.description,
      instagram: state.info.instagram,
      serviceArea: state.info.serviceArea
    };
    Object.entries(textMap).forEach(([key,value]) => {
      if(!value) return;
      doc.querySelectorAll(`[data-generator-text="${key}"]`).forEach(el => el.textContent = value);
    });

    const setText=(selector,value)=>{ if(value!==undefined) doc.querySelectorAll(selector).forEach(el=>el.textContent=value); };
    setText(".equipment-section .section-heading > span",state.pageTexts.equipmentLabel);
    setText("#equipment-title",state.pageTexts.equipmentTitle);
    setText(".details-btn",state.pageTexts.detailsButtonText);
    setText(".budget-section .section-heading > span",state.pageTexts.budgetLabel);
    setText("#budget-title",state.pageTexts.budgetTitle);
    setText(".budget-section .section-heading > p",state.pageTexts.budgetDescription);
    setText(".submit-btn",state.pageTexts.submitButtonText);
    setText(".form-note",state.pageTexts.formNote);
    setText(".modal-eyebrow",state.pageTexts.modalEyebrow);
    setText(".package-fieldset legend",state.pageTexts.optionLegend);
    setText("#modalExtrasSection h3",state.pageTexts.extrasTitle);
    setText(".modal-selection-summary span",state.pageTexts.selectedLabel);
    setText("#modalSelectionText",state.pageTexts.modalDefaultSelection);
    setText("#addOptionBtn",state.pageTexts.addOptionText);
    setText(".floating-button",state.pageTexts.floatingButtonText);
    const videoBtn=doc.querySelector("#videoToggleBtn"); if(videoBtn) videoBtn.textContent=`▶ ${state.pageTexts.videoButtonText}`;

    const cards=[...doc.querySelectorAll(".equipment-card")];
    cards.forEach((card,index)=>{
      const item=state.equipment[index]; if(!item) return;
      card.dataset.equipment=item.name;
      const select=card.querySelector(".select-card"); if(select) select.setAttribute("aria-label",`Ver ${item.name}`);
      const img=card.querySelector("img"); if(img) img.alt=item.name;
      const title=card.querySelector("h3"); if(title) title.textContent=item.name;
      const desc=card.querySelector(".equipment-info p"); if(desc) desc.textContent=item.cardDescription;
    });

    if(state.info.instagram){
      doc.querySelectorAll("[data-instagram-link]").forEach(a => {
        const handle=state.info.instagram.replace(/^@/,"");
        a.href=`https://instagram.com/${handle}`;
        a.textContent=`@${handle}`;
      });
    }
    if(state.dataUrls.logo){
      const logo=doc.querySelector("[data-generator-image='logo']");
      if(logo) logo.src="assets/midias/identidade/logo-cliente.png";
    }
    // Usa o arquivo selecionado como fonte de verdade na exportação.
    // A imagem da Hero é aplicada diretamente no HTML exportado para não
    // depender apenas da variável usada pela prévia do Generator.
    if(state.files.hero || state.dataUrls.hero){
      const hero=doc.querySelector("[data-generator-image='hero']") || doc.querySelector(".hero");
      if(hero){
        hero.setAttribute("data-generator-image","hero");
        hero.style.setProperty("--hero-image", "url('assets/midias/hero/hero-cliente.jpg')");
        hero.style.setProperty("background-image", "linear-gradient(90deg, rgba(0,0,0,.62), rgba(0,0,0,.28)), url('assets/midias/hero/hero-cliente.jpg')");
        hero.style.setProperty("background-size", "cover");
        hero.style.setProperty("background-position", "center");
        hero.style.setProperty("background-repeat", "no-repeat");
      }
    }
    html="<!DOCTYPE html>\n"+doc.documentElement.outerHTML;

    if(state.info.whatsapp){
      script=script.replace(/whatsapp:\s*["'][^"']*["']/, `whatsapp: "${state.info.whatsapp.replace(/\D/g,"")}"`);
    }
    if(state.info.instagram){
      const handle=state.info.instagram.replace(/^@/,"");
      script=script.replace(/instagramUrl:\s*["'][^"']*["']/, `instagramUrl: "https://instagram.com/${handle}"`);
    }

    const products={};
    state.equipment.forEach((item,index)=>{
      const product={
        image:item.image || `assets/images/equipamento-${String(index+1).padStart(2,"0")}.svg`,
        description:item.modalDescription,
        features:item.features,
        options:item.options.map((opt,optIndex)=>({id:opt.id||`opcao-${optIndex+1}`,name:opt.name,detail:opt.detail,badge:opt.badge})),
        extras:item.extras
      };
      if(item.video) product.video=item.video;
      products[item.name]=product;
    });
    const override=`\n  const __LA_CUSTOM_PRODUCTS = ${JSON.stringify(products,null,2)};\n  Object.keys(PRODUCTS).forEach(key => delete PRODUCTS[key]);\n  Object.assign(PRODUCTS, __LA_CUSTOM_PRODUCTS);\n`;
    script=script.replace(/(\n  const selections = new Map\(\);)/,`${override}$1`);
    script=script.replaceAll('"Escolha uma opção acima"',JSON.stringify(state.pageTexts.modalDefaultSelection));
    script=script.replaceAll('"▶ Ver vídeo do equipamento"',JSON.stringify(`▶ ${state.pageTexts.videoButtonText}`));

    config.id=state.model;
    config.generatedBy="LA Generator 4.7";
    config.generatedAt=new Date().toISOString();
    config.palette={...(config.palette||{}),primary:state.colors.primary,primaryDark:state.colors.secondary,background:state.colors.background,text:state.colors.text};
    config.pageTexts=state.pageTexts;
    config.equipment=state.equipment;
    return {html,script,config};
  }

  async function fileToUint8(file){ return new Uint8Array(await file.arrayBuffer()); }

  function base64ToUint8(base64){
    const raw=atob(base64);
    const bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++) bytes[i]=raw.charCodeAt(i);
    return bytes;
  }

  async function fetchTemplateFile(path, binary=false){
    const match=path.match(/^templates\/(modelo-\d{2})\/(.+)$/);
    if(!match) throw new Error(`Caminho de template inválido: ${path}`);
    const [,modelId,relativePath]=match;
    const template=window.LA_TEMPLATE_DATA && window.LA_TEMPLATE_DATA[modelId];
    if(!template) throw new Error(`Template ${modelId} não foi incorporado ao Generator.`);
    if(binary){
      const encoded=template.binary[relativePath];
      if(typeof encoded!=="string") throw new Error(`Arquivo binário ausente: ${path}`);
      return base64ToUint8(encoded);
    }
    const content=template.text[relativePath];
    if(typeof content!=="string") throw new Error(`Arquivo de texto ausente: ${path}`);
    return content;
  }

  function cloneTemplateFiles(modelId){
    const template=window.LA_TEMPLATE_DATA && window.LA_TEMPLATE_DATA[modelId];
    if(!template) throw new Error(`Template ${modelId} não encontrado.`);
    const manifest=Array.isArray(template.manifest)
      ? template.manifest
      : [...Object.keys(template.text||{}),...Object.keys(template.binary||{})];
    const files=new Map();
    manifest.forEach(path => {
      if(Object.prototype.hasOwnProperty.call(template.text||{},path)) files.set(path,{binary:false,content:template.text[path]});
      else if(Object.prototype.hasOwnProperty.call(template.binary||{},path)) files.set(path,{binary:true,content:base64ToUint8(template.binary[path])});
      else throw new Error(`Arquivo ausente no template: ${modelId}/${path}`);
    });
    return files;
  }

  function replaceAssetReferences(content,replacements){
    let result=content;
    replacements.forEach(({from,to}) => { result=result.split(from).join(to); });
    return result;
  }

  async function exportCompleteZip(){
    const model=LA_MODELS.find(m=>m.id===state.model)||LA_MODELS[0];
    const btn=$("#downloadProjectBtn");
    const old=btn.textContent;
    btn.disabled=true; btn.textContent="Copiando template completo...";
    try{
      const files=cloneTemplateFiles(model.id);
      let html=String(files.get("index.html")?.content||"");
      let css=String(files.get("style.css")?.content||"");
      let script=String(files.get("script.js")?.content||"");
      const configRaw=String(files.get("config.json")?.content||"{}");
      let config=JSON.parse(configRaw);

      // A cor escolhida no campo "Cor do texto" precisa ser a mesma na prévia e no ZIP.
      // Não calculamos outra cor automaticamente durante a exportação.
      const selectedText=state.colors.text;
      const hs=state.heroTitleStyle;
      const animationCss={"fade-up":"@keyframes laHeroTitle{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:translateY(0)}}","zoom-in":"@keyframes laHeroTitle{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}","slide-left":"@keyframes laHeroTitle{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:translateX(0)}}","none":""}[hs.animation]||"";
      css += `\n/* Cores selecionadas no LA Generator 4.7 */\n:root{--primary:${state.colors.primary};--primary-dark:${state.colors.secondary};--background:${state.colors.background};--text:${selectedText};--muted:${selectedText};}\n/* Mantém a estrutura do modelo e aplica de verdade a cor escolhida no Generator */\n.hero{position:relative;isolation:isolate;}\n.hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.58),rgba(0,0,0,.52));pointer-events:none;}\n.hero,.hero h1,.hero h2,.hero h3,.hero p,.hero small,.hero .brand-name,.hero .slogan,.hero .intro-text{color:${selectedText}!important;}\n.hero h1,.hero h2,.hero .brand-name,.hero .slogan,.hero .intro-text{text-shadow:0 2px 8px rgba(0,0,0,.72); }\n.equipment-section,.equipment-section .section-heading h2,.equipment-section .section-heading p,.equipment-info,.equipment-info h3,.equipment-info p,.details-panel{color:${selectedText}!important;}\n.details-btn,.details-btn span,.select-card,.select-card h3,.select-card p{color:${selectedText}!important;}\n.hero [data-generator-text="mainTitle"]{max-width:${hs.width}px!important;font-size:clamp(2rem,7vw,${hs.size}px)!important;text-align:${hs.align}!important;white-space:pre-line!important;position:relative!important;left:${hs.x}px!important;top:${hs.y}px!important;text-wrap:balance;${hs.animation!=="none"?"animation:laHeroTitle .85s cubic-bezier(.2,.8,.2,1) both":""}}\n${animationCss}\n${effectCss('.hero .cta-button,.hero .btn-primary,.hero a[href*="whatsapp"],.hero button',state.buttonStyles.hero)}\n${effectCss('.details-btn,.equipment-card .details-btn',state.buttonStyles.details)}\n`;

      const replacements=[];
      if(state.files.logo){
        const ext=(state.files.logo.name.split(".").pop()||"png").replace(/[^a-z0-9]/gi,"").toLowerCase()||"png";
        const target=`assets/midias/identidade/logo-cliente.${ext}`;
        files.set(target,{binary:true,content:await fileToUint8(state.files.logo)});
        replacements.push({from:"assets/images/logo-placeholder.svg",to:target});
        html=html.split("assets/midias/identidade/logo-cliente.png").join(target);
      }

      if(state.files.hero){
        const ext=(state.files.hero.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"").toLowerCase()||"jpg";
        const target=`assets/midias/hero/hero-cliente.${ext}`;
        files.set(target,{binary:true,content:await fileToUint8(state.files.hero)});
        replacements.push({from:"assets/midias/hero/hero-cliente.jpg",to:target});
      }

      // Mapeamento individual: a mídia enviada dentro do Equipamento 01
      // sempre pertence ao card 01; Equipamento 02 ao card 02; e assim por diante.
      for(let i=0;i<state.equipment.length;i++){
        const number=String(i+1).padStart(2,"0");
        const imageFile=state.files.equipmentImages[i];
        if(imageFile){
          const sourcePath=[...files.keys()].find(path=>new RegExp(`^assets/images/equipamento-${number}\\.[^.]+$`).test(path));
          const ext=(imageFile.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"").toLowerCase()||"jpg";
          const target=`assets/midias/equipamentos/equipamento-${number}.${ext}`;
          files.set(target,{binary:true,content:await fileToUint8(imageFile)});
          if(sourcePath) replacements.push({from:sourcePath,to:target});
          state.equipment[i].image=target;
        }
        const videoFile=state.files.equipmentVideos[i];
        if(videoFile){
          const ext=(videoFile.name.split(".").pop()||"mp4").replace(/[^a-z0-9]/gi,"").toLowerCase()||"mp4";
          const target=`assets/midias/videos/equipamento-${number}.${ext}`;
          files.set(target,{binary:true,content:await fileToUint8(videoFile)});
          state.equipment[i].video=target;
        }
      }

      // Refaz os dados do template após definir os caminhos exatos das mídias.
      ({html,script,config}=applyProjectToTemplate(html,script,config));

      html=replaceAssetReferences(html,replacements);
      css=replaceAssetReferences(css,replacements);
      script=replaceAssetReferences(script,replacements);

      // Exportação segura: CSS e JavaScript são incorporados ao index.html.
      // Isso evita perda de formatação por caminhos locais e reduz falsos
      // positivos do Windows Defender contra arquivos .js extraídos de ZIPs.
      const safeCss=css.replace(/<\/style/gi,"<\\/style");
      const safeScript=script.replace(/<\/script/gi,"<\\/script");
      const styleTag=`<style data-la-generator-inline>\n${safeCss}\n</style>`;
      const scriptTag=`<script data-la-generator-inline>\n${safeScript}\n<\/script>`;

      if(/<link[^>]+href=["']style\.css["'][^>]*>/i.test(html)){
        html=html.replace(/<link[^>]+href=["']style\.css["'][^>]*>/i,styleTag);
      }else{
        html=html.replace(/<\/head>/i,`${styleTag}\n</head>`);
      }

      if(/<script[^>]+src=["']script\.js["'][^>]*><\/script>/i.test(html)){
        html=html.replace(/<script[^>]+src=["']script\.js["'][^>]*><\/script>/i,scriptTag);
      }else{
        html=html.replace(/<\/body>/i,`${scriptTag}\n</body>`);
      }

      files.set("index.html",{binary:false,content:html});
      files.delete("style.css");
      files.delete("script.js");
      files.set("config.json",{binary:false,content:JSON.stringify(config,null,2)});

      const readme=String(files.get("README.md")?.content||"");
      files.set("README.md",{binary:false,content:readme+`\n\n## Publicação\nEste pacote foi gerado pelo LA Generator 4.7. Envie TODO o conteúdo desta pasta para a raiz do repositório do GitHub Pages. O arquivo index.html já está na raiz.\n`});
      files.set("projeto-la-generator.json",{binary:false,content:JSON.stringify(serializableState(),null,2)});

      const zip=new JSZip();
      for(const [path,file] of files.entries()) zip.file(path,file.content);
      const blob=await zip.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:6}});
      const url=URL.createObjectURL(blob); const a=document.createElement("a");
      const slug=(state.info.businessName||"cliente").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
      a.href=url; a.download=`site-${state.model}-${slug}.zip`; a.click();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
      toast(`ZIP completo gerado: ${files.size} arquivos copiados.`);
    }catch(err){
      console.error(err);
      toast(`Erro ao gerar ZIP: ${err.message||"verifique os arquivos"}`);
    }finally{
      btn.disabled=false; btn.textContent=old;
    }
  }

  function init(){
    renderModels();
    renderPalettes();
    syncColorInputs();
    bindInfoFields();
    bindHeroTitleControls();
    bindButtonStyleControls();
    bindPageTextFields();
    renderEquipmentEditors();
    bindColors();
    bindDropZones();
    updatePreview();
    showStep(1);

    els.nextBtn.addEventListener("click", () => showStep(state.step + 1));
    els.backBtn.addEventListener("click", () => showStep(state.step - 1));
    els.saveBtn.addEventListener("click", saveProject);
    els.loadSavedBtn.addEventListener("click", loadProject);
    els.savedProjectInput.addEventListener("change",e=>loadProjectFile(e.target.files[0]));
    $$(".progress-step").forEach(btn => btn.addEventListener("click", () => showStep(Number(btn.dataset.step))));
    $$(".device-btn").forEach(btn => btn.addEventListener("click", () => {
      $$(".device-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      els.livePreview.classList.toggle("mobile", btn.dataset.device === "mobile");
    }));
    $("#downloadJsonBtn").addEventListener("click", () => downloadBlob(JSON.stringify(serializableState(), null, 2), "projeto-la-generator.json", "application/json"));
    $("#downloadProjectBtn").addEventListener("click", exportCompleteZip);
  }

  document.addEventListener("DOMContentLoaded", init);
})();