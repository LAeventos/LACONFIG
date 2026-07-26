(() => {
  "use strict";

  const TEMPLATE_CONFIG = {
    whatsapp: "5511999999999",
    instagramUrl: "https://instagram.com/laeventos"
  };

  const PRODUCTS = {
    "Pista Paris/Galáxia": {
      image: "assets/images/equipamento-01.svg",
      description: "Pista iluminada para transformar a área principal da festa e valorizar as fotos e vídeos do evento.",
      features: ["Montagem inclusa", "Iluminação LED", "Tamanhos variados"],
      options: [
        { id: "compacta", name: "Pista Compacta", detail: "Ideal para eventos menores e espaços reduzidos.", badge: "Essencial" },
        { id: "media", name: "Pista Média", detail: "Equilíbrio entre presença visual e espaço disponível.", badge: "Mais escolhida" },
        { id: "grande", name: "Pista Grande", detail: "Maior impacto para salões amplos e grandes festas.", badge: "Premium" }
      ],
      extras: ["Personalização visual", "Montagem antecipada"]
    },
    "Totem Retrô": {
      image: "assets/images/equipamento-02.svg",
      description: "Experiência fotográfica com visual retrô para divertir os convidados e criar lembranças do evento.",
      features: ["Fotos digitais", "Operador no evento", "Layout personalizado"],
      options: [
        { id: "digital", name: "Pacote Digital", detail: "Fotos enviadas digitalmente, sem impressão.", badge: "Econômico" },
        { id: "impressao", name: "Com Impressão", detail: "Fotos digitais e impressões durante o evento.", badge: "Mais escolhida" },
        { id: "premium", name: "Retrô Premium", detail: "Impressão, acessórios e personalização completa.", badge: "Premium" }
      ],
      extras: ["Álbum de recordações", "Moldura personalizada"]
    },
    "Cabine Inglesa": {
      image: "assets/images/equipamento-03.svg",
      description: "Cenário clássico e marcante que funciona como atração, decoração e ponto de fotografia.",
      features: ["Cenário temático", "Fotos digitais", "Acompanhamento"],
      options: [
        { id: "cenario", name: "Somente Cenário", detail: "Cabine montada como espaço para fotos dos convidados.", badge: "Essencial" },
        { id: "digital", name: "Cabine Digital", detail: "Cenário com captura e entrega digital das fotos.", badge: "Popular" },
        { id: "impressao", name: "Cabine com Impressão", detail: "Fotos digitais e impressões personalizadas.", badge: "Completo" }
      ],
      extras: ["Acessórios temáticos", "Álbum para mensagens"]
    },
    "Máquina de Pelúcia": {
      image: "assets/images/equipamento-04.svg",
      description: "Atração interativa para festas, ações promocionais e ativações de marca com brindes.",
      features: ["Alta interação", "Brindes personalizáveis", "Uso livre no evento"],
      options: [
        { id: "simples", name: "Máquina Simples", detail: "Estrutura padrão para pelúcias ou brindes.", badge: "Essencial" },
        { id: "led", name: "Máquina LED", detail: "Visual iluminado para maior destaque no evento.", badge: "Destaque" },
        { id: "personalizada", name: "Máquina Personalizada", detail: "Adesivação e comunicação visual da marca ou festa.", badge: "Premium" }
      ],
      extras: ["Reposição de brindes", "Adesivação completa"]
    },
    "Realidade Virtual": {
      image: "assets/images/equipamento-05.svg",
      description: "Experiência imersiva e tecnológica para entreter convidados ou criar ações de marca.",
      features: ["Equipamento higienizado", "Monitor responsável", "Experiências variadas"],
      options: [
        { id: "individual", name: "Estação Individual", detail: "Uma estação de realidade virtual para interação alternada.", badge: "Essencial" },
        { id: "dupla", name: "Estação Dupla", detail: "Duas estações para reduzir filas e ampliar a experiência.", badge: "Mais escolhida" },
        { id: "arena", name: "Arena VR", detail: "Estrutura ampliada para eventos com maior público.", badge: "Premium" }
      ],
      extras: ["TV para exibição", "Experiência personalizada"]
    },
    "Plataforma 360": {
      image: "assets/images/equipamento-06.svg",
      video: "assets/videos/plataforma-360-demo.mp4",
      description: "Produção de vídeos em movimento, prontos para compartilhar nas redes sociais.",
      features: ["Vídeos digitais", "Iluminação inclusa", "Compartilhamento rápido"],
      options: [
        { id: "2h", name: "Pacote 2 horas", detail: "Para eventos menores ou como atração pontual.", badge: "Essencial" },
        { id: "3h", name: "Pacote 3 horas", detail: "Boa duração para atender a maioria dos convidados.", badge: "Mais escolhida" },
        { id: "4h", name: "Pacote 4 horas", detail: "Maior disponibilidade para festas e eventos longos.", badge: "Completo" }
      ],
      extras: ["Vídeo personalizado", "Tapete e separadores"]
    },
    "Totem Fotográfico": {
      image: "assets/images/equipamento-07.svg",
      description: "Fotos rápidas e personalizadas para registrar os convidados durante o evento.",
      features: ["Uso intuitivo", "Layout personalizado", "Fotos digitais"],
      options: [
        { id: "digital", name: "Totem Digital", detail: "Fotos digitais sem impressão.", badge: "Econômico" },
        { id: "impressao", name: "Totem com Impressão", detail: "Impressões personalizadas durante o evento.", badge: "Popular" },
        { id: "gif", name: "Totem Foto + GIF", detail: "Fotos, GIFs e conteúdo digital para redes sociais.", badge: "Interativo" }
      ],
      extras: ["Acessórios para fotos", "Álbum de recordações"]
    },
    "Plataforma Aérea": {
      image: "assets/images/equipamento-08.svg",
      description: "Experiência visual diferenciada para produzir fotos e vídeos com maior impacto.",
      features: ["Operação acompanhada", "Iluminação inclusa", "Conteúdo digital"],
      options: [
        { id: "compacta", name: "Estrutura Compacta", detail: "Indicada para espaços menores e ativações pontuais.", badge: "Essencial" },
        { id: "standard", name: "Estrutura Standard", detail: "Equilíbrio entre impacto, espaço e capacidade.", badge: "Mais escolhida" },
        { id: "show", name: "Experiência Show", detail: "Estrutura completa com iluminação e personalização.", badge: "Premium" }
      ],
      extras: ["Identidade visual", "Iluminação especial"]
    }
  };

  const selections = new Map();
  const cards = [...document.querySelectorAll(".equipment-card")];
  const selectedSummary = document.getElementById("selectedSummary");
  const selectedTags = document.getElementById("selectedTags");
  const selectedEquipmentInput = document.getElementById("selectedEquipmentInput");
  const budgetForm = document.getElementById("budgetForm");

  const modal = document.getElementById("productModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalFeatures = document.getElementById("modalFeatures");
  const packageOptions = document.getElementById("packageOptions");
  const extrasSection = document.getElementById("modalExtrasSection");
  const modalExtras = document.getElementById("modalExtras");
  const modalSelectionText = document.getElementById("modalSelectionText");
  const addOptionBtn = document.getElementById("addOptionBtn");
  const optionalVideo = document.getElementById("optionalVideo");
  const videoToggleBtn = document.getElementById("videoToggleBtn");
  const videoFrame = document.getElementById("videoFrame");
  const modalVideo = document.getElementById("modalVideo");

  let activeProductName = "";
  let activeOptionId = "";

  function selectionLabel(selection) {
    const extras = selection.extras.length ? ` + ${selection.extras.join(", ")}` : "";
    return `${selection.product}: ${selection.option}${extras}`;
  }

  function syncSelected() {
    const values = [...selections.values()];
    selectedEquipmentInput.value = values.map(selectionLabel).join(" | ");
    selectedSummary.hidden = values.length === 0;

    selectedTags.innerHTML = values
      .map(item => `<button type="button" data-remove="${item.product}" title="Remover">${item.product}: ${item.option} ×</button>`)
      .join("");

    cards.forEach(card => {
      card.classList.toggle("selected", selections.has(card.dataset.equipment));
    });

    selectedTags.querySelectorAll("[data-remove]").forEach(button => {
      button.addEventListener("click", () => {
        selections.delete(button.dataset.remove);
        syncSelected();
      });
    });
  }

  function updateModalSelection() {
    const product = PRODUCTS[activeProductName];
    const option = product?.options.find(item => item.id === activeOptionId);

    if (!option) {
      modalSelectionText.textContent = "Escolha uma opção acima";
      addOptionBtn.disabled = true;
      return;
    }

    const extras = [...modalExtras.querySelectorAll("input:checked")].map(input => input.value);
    modalSelectionText.textContent = `${option.name}${extras.length ? " + " + extras.join(", ") : ""}`;
    addOptionBtn.disabled = false;
  }

  function openProductModal(productName) {
    const product = PRODUCTS[productName];
    if (!product) return;

    activeProductName = productName;
    const current = selections.get(productName);
    activeOptionId = current?.optionId || "";

    modalImage.src = product.image;
    modalImage.alt = productName;
    modalTitle.textContent = productName;
    modalDescription.textContent = product.description;
    modalFeatures.innerHTML = product.features.map(feature => `<span>${feature}</span>`).join("");

    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    videoFrame.hidden = true;
    videoToggleBtn.setAttribute("aria-expanded", "false");
    videoToggleBtn.textContent = "▶ Ver vídeo do equipamento";

    if (product.video) {
      optionalVideo.hidden = false;
      modalVideo.src = product.video;
      modalVideo.load();
    } else {
      optionalVideo.hidden = true;
    }

    packageOptions.innerHTML = product.options.map(option => `
      <label class="package-option">
        <input type="radio" name="productPackage" value="${option.id}" ${activeOptionId === option.id ? "checked" : ""}>
        <span>
          <strong>${option.name}</strong>
          <small>${option.detail}</small>
        </span>
        <span class="package-badge">${option.badge}</span>
      </label>
    `).join("");

    const currentExtras = new Set(current?.extras || []);
    modalExtras.innerHTML = product.extras.map(extra => `
      <label class="extra-option">
        <input type="checkbox" value="${extra}" ${currentExtras.has(extra) ? "checked" : ""}>
        ${extra}
      </label>
    `).join("");
    extrasSection.hidden = product.extras.length === 0;

    packageOptions.querySelectorAll("input").forEach(input => {
      input.addEventListener("change", () => {
        activeOptionId = input.value;
        updateModalSelection();
      });
    });

    modalExtras.querySelectorAll("input").forEach(input => {
      input.addEventListener("change", updateModalSelection);
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    updateModalSelection();
    setTimeout(() => modal.querySelector(".modal-close").focus(), 0);
  }

  function closeModal() {
    if (modal.hidden || modal.classList.contains("closing")) return;

    modalVideo.pause();
    modal.classList.add("closing");

    window.setTimeout(() => {
      modal.hidden = true;
      modal.classList.remove("closing");
      document.body.classList.remove("modal-open");
      activeProductName = "";
      activeOptionId = "";
    }, 200);
  }

  cards.forEach(card => {
    const detailsButton = card.querySelector(".details-btn");
    const selectCard = card.querySelector(".select-card");
    const name = card.dataset.equipment;

    detailsButton.addEventListener("click", () => openProductModal(name));
    selectCard.addEventListener("click", () => openProductModal(name));
  });

  modal.querySelectorAll("[data-close-modal]").forEach(element => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  videoToggleBtn.addEventListener("click", () => {
    const willOpen = videoFrame.hidden;
    videoFrame.hidden = !willOpen;
    videoToggleBtn.setAttribute("aria-expanded", String(willOpen));
    videoToggleBtn.textContent = willOpen
      ? "Ocultar vídeo"
      : "▶ Ver vídeo do equipamento";

    if (!willOpen) {
      modalVideo.pause();
    }
  });

  addOptionBtn.addEventListener("click", () => {
    const product = PRODUCTS[activeProductName];
    const option = product.options.find(item => item.id === activeOptionId);
    if (!option) return;

    const extras = [...modalExtras.querySelectorAll("input:checked")].map(input => input.value);

    selections.set(activeProductName, {
      product: activeProductName,
      optionId: option.id,
      option: option.name,
      extras
    });

    syncSelected();
    closeModal();
    selectedSummary.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelectorAll("[data-instagram-link]").forEach(link => {
    link.href = TEMPLATE_CONFIG.instagramUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  budgetForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!budgetForm.reportValidity()) return;

    if (selections.size === 0) {
      const continueWithoutEquipment = window.confirm(
        "Você ainda não escolheu nenhuma opção de equipamento. Deseja enviar mesmo assim?"
      );

      if (!continueWithoutEquipment) {
        document.getElementById("equipmentGrid").scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    const formData = new FormData(budgetForm);
    const messageLines = ["Olá! Gostaria de solicitar um orçamento.", ""];

    formData.forEach((value, key) => {
      messageLines.push(`*${key}:* ${value || "Não informado"}`);
    });

    const message = encodeURIComponent(messageLines.join("\n"));
    window.open(
      `https://wa.me/${TEMPLATE_CONFIG.whatsapp}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  syncSelected();
})();