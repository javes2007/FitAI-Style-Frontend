/* FitAI Style — interacciones visuales seguras y responsive */
(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const upload = $("#consultorDrop");
  const input = $("#consultorArchivo");
  const preview = $("#consultorPreview");
  const image = $("#consultorPreviewImg");
  if (upload && input && preview && image) {
    const setPreview = file => {
      if (!file) return;
      if (!["image/jpeg","image/png","image/webp"].includes(file.type)) {
        window.alert("Usa una imagen JPG, PNG o WEBP.");
        input.value = "";
        return;
      }
      if (file.size > 16 * 1024 * 1024) {
        window.alert("La imagen no puede superar 16 MB.");
        input.value = "";
        return;
      }
      if (window.fitaiConsultorPreviewUrl) URL.revokeObjectURL(window.fitaiConsultorPreviewUrl);
      window.fitaiConsultorPreviewUrl = URL.createObjectURL(file);
      image.src = window.fitaiConsultorPreviewUrl;
      preview.hidden = false;
      upload.classList.add("has-preview");
    };
    input.addEventListener("change", () => setPreview(input.files?.[0]));
    upload.addEventListener("dragover", event => { event.preventDefault(); upload.classList.add("drag"); });
    upload.addEventListener("dragleave", () => upload.classList.remove("drag"));
    upload.addEventListener("drop", event => {
      event.preventDefault();
      upload.classList.remove("drag");
      const file = event.dataTransfer?.files?.[0];
      if (!file) return;
      try { input.files = event.dataTransfer.files; } catch {}
      setPreview(file);
      if (typeof window.prepararConsultorArchivo === "function") window.prepararConsultorArchivo(file);
    });
  }
  const avatarInput = $("#photoInput");
  const avatarPreview = $("#photo");
  if (avatarInput && avatarPreview) {
    avatarInput.addEventListener("change", () => {
      const file = avatarInput.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      if (file.size > 16 * 1024 * 1024) {
        window.alert("La imagen no puede superar 16 MB.");
        avatarInput.value = "";
        return;
      }
      if (avatarPreview.dataset.objectUrl) URL.revokeObjectURL(avatarPreview.dataset.objectUrl);
      const url = URL.createObjectURL(file);
      avatarPreview.dataset.objectUrl = url;
      avatarPreview.src = url;
      avatarPreview.classList.add("is-visible");
    });
  }
})();
