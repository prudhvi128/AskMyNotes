export function initUpload() {
  // Elements
  const fileInput = document.getElementById("pdf-input");
  const filesContainer = document.getElementById("files-container");
  const emptyState = document.getElementById("empty-state");
  const fileCount = document.getElementById("file-count");

  // Delete Modal Elements
  const deleteModal = document.getElementById("delete-modal");
  const deleteDialog = document.getElementById("delete-dialog");
  const deleteMessage = document.getElementById("delete-message");
  const cancelDelete = document.getElementById("cancel-delete");
  const confirmDelete = document.getElementById("confirm-delete");

  // Toast Elements
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  const toastIcon = document.getElementById("toast-icon");

  // Store uploaded files
  const uploadedFiles = [];

  // -------------------------
  // Toast
  // -------------------------

  function showToast(message, icon = "info") {
    toastMessage.textContent = message;

    toastIcon.setAttribute("data-lucide", icon);
    lucide.createIcons();

    toast.classList.remove("hidden");

    requestAnimationFrame(() => {
      toast.classList.remove("opacity-0", "translate-y-3");
      toast.classList.add("opacity-100", "translate-y-0");
    });

    setTimeout(() => {
      toast.classList.remove("opacity-100", "translate-y-0");
      toast.classList.add("opacity-0", "translate-y-3");

      setTimeout(() => {
        toast.classList.add("hidden");
      }, 300);
    }, 2500);
  }

  // -------------------------
  // Delete Modal
  // -------------------------

  function openModal() {
    deleteModal.classList.remove("hidden");
    deleteModal.classList.add("flex");

    requestAnimationFrame(() => {
      deleteDialog.classList.remove("scale-95", "opacity-0");
      deleteDialog.classList.add("scale-100", "opacity-100");
    });
  }

  function closeModal() {
    deleteDialog.classList.remove("scale-100", "opacity-100");
    deleteDialog.classList.add("scale-95", "opacity-0");

    setTimeout(() => {
      deleteModal.classList.remove("flex");
      deleteModal.classList.add("hidden");
    }, 200);
  }

  // Close by clicking outside
  deleteModal.addEventListener("click", (e) => {
    if (e.target === deleteModal) {
      closeModal();
    }
  });

  // Close using ESC
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      !deleteModal.classList.contains("hidden")
    ) {
      closeModal();
    }
  });

  // -------------------------
  // Upload Files
  // -------------------------

  fileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];

    if (!file) return;

    // Check duplicate
    const alreadyExists = uploadedFiles.some(
      (uploadedFile) =>
        uploadedFile.name === file.name &&
        uploadedFile.size === file.size
    );

    if (alreadyExists) {
      showToast(`"${file.name}" is already uploaded.`, "triangle-alert");
      fileInput.value = "";
      return;
    }

    // Save file
    uploadedFiles.push(file);

    showToast(`"${file.name}" uploaded successfully.`, "circle-check-big");

    emptyState.classList.add("hidden");

    fileCount.textContent =
      uploadedFiles.length === 1
        ? "1 file"
        : `${uploadedFiles.length} files`;

    // Create card
    const card = document.createElement("div");

    card.className =
      "flex items-center justify-between p-3 rounded-xl border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5";

    card.innerHTML = `
      <div class="flex items-center justify-between w-full">

        <div>
          <p class="font-medium">${file.name}</p>

          <p class="text-sm text-gray-500 dark:text-white/50">
            ${(file.size / (1024 * 1024)).toFixed(2)} MB
          </p>
        </div>

        <button
          class="remove-btn p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10 transition"
        >
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>

      </div>
    `;

    filesContainer.appendChild(card);

    lucide.createIcons();

    const removeBtn = card.querySelector(".remove-btn");

    removeBtn.addEventListener("click", () => {
      deleteMessage.textContent = `Are you sure you want to delete "${file.name}"?`;

      openModal();

      confirmDelete.onclick = () => {
        // Remove from array
        const index = uploadedFiles.indexOf(file);

        if (index > -1) {
          uploadedFiles.splice(index, 1);
        }

        // Remove card
        card.remove();

        showToast(`"${file.name}" deleted.`, "trash-2");

        // Update file count
        fileCount.textContent =
          uploadedFiles.length === 1
            ? "1 file"
            : `${uploadedFiles.length} files`;

        // Show empty state
        if (uploadedFiles.length === 0) {
          emptyState.classList.remove("hidden");
        }

        closeModal();
      };

      cancelDelete.onclick = () => {
        closeModal();
      };
    });

    // Allow selecting same file again
    fileInput.value = "";
  });
}