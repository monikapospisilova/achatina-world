document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("snailForm");
    const savedRecords = document.getElementById("savedRecords");
    const saveMessage = document.getElementById("saveMessage");
    const validationMessage = document.getElementById("validationMessage");

    const birthDate = document.getElementById("birthDate");
    const acquisitionDate = document.getElementById("acquisitionDate");

    const storageKey = "achatinaWorldRecords";

    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    birthDate.max = today;
    acquisitionDate.max = today;

    function validateDates() {

        birthDate.setCustomValidity("");

        if (
            birthDate.value &&
            acquisitionDate.value &&
            birthDate.value > acquisitionDate.value
        ) {
            birthDate.setCustomValidity(
                "Datum narození nesmí být pozdější než datum pořízení."
            );
        }

    }

    birthDate.addEventListener("input", validateDates);
    acquisitionDate.addEventListener("input", validateDates);

    function getRecords() {

        try {
            const records = JSON.parse(
                localStorage.getItem(storageKey) || "[]"
            );

            return Array.isArray(records) ? records : [];

        } catch (error) {
            return [];
        }

    }

    function saveRecords(records) {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(records)
            );

            return true;

        } catch (error) {

            alert("Záznam se nepodařilo uložit.");
            return false;

        }

    }

    function formatDate(date) {

        if (!date) {
            return "Neuvedeno";
        }

        return new Date(
            date + "T00:00:00"
        ).toLocaleDateString("cs-CZ");

    }

    function escapeHTML(value) {

        const element = document.createElement("div");
        element.textContent = String(value ?? "");

        return element.innerHTML;

    }

    function formatValue(value, unit) {

        return value !== "" && value != null
            ? escapeHTML(value) + " " + unit
            : "Neuvedeno";

    }

    function renderRecords() {

        const records = getRecords();

        savedRecords.innerHTML = "";

        if (records.length === 0) {

            savedRecords.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-secondary">
                        Zatím nebyl uložen žádný záznam.
                    </div>
                </div>
            `;

            return;

        }

        records.forEach(function (record) {

            const column = document.createElement("div");

            column.className = "col-12 col-md-6";

            column.innerHTML = `
                <article class="card record-card h-100">

                    <div class="card-body d-flex flex-column">

                        <h3 class="card-title">
                            ${escapeHTML(record.snailName)}
                        </h3>

                        <p class="fst-italic text-muted">
                            ${escapeHTML(record.species)}
                        </p>

                        <hr>

                        <p><strong>Datum narození:</strong>
                            ${formatDate(record.birthDate)}</p>

                        <p><strong>Datum pořízení:</strong>
                            ${formatDate(record.acquisitionDate)}</p>

                        <p><strong>Hmotnost:</strong>
                            ${formatValue(record.weight, "g")}</p>

                        <p><strong>Délka ulity:</strong>
                            ${formatValue(record.shellLength, "cm")}</p>

                        <p><strong>Barevná forma:</strong>
                            ${escapeHTML(record.colorForm || "Neuvedeno")}</p>

                        <p><strong>Teplota:</strong>
                            ${formatValue(record.temperature, "°C")}</p>

                        <p><strong>Vlhkost:</strong>
                            ${formatValue(record.humidity, "%")}</p>

                        <p><strong>Substrát:</strong>
                            ${escapeHTML(record.substrate || "Neuvedeno")}</p>

                        <p><strong>Typ chovu:</strong>
                            ${escapeHTML(record.breedingType)}</p>

                        <p><strong>Vybavení:</strong>
                            ${escapeHTML(
                (record.equipment || []).join(", ") || "Neuvedeno"
            )}</p>

                        <p><strong>Zdravotní stav:</strong>
                            ${escapeHTML(record.health)}</p>

                        <p class="record-notes"><strong>Poznámky:</strong> ${escapeHTML(record.notes || "Neuvedeno")}</p>

                        <button type="button"
                            class="btn btn-outline-danger mt-auto delete-record">
                            Odstranit záznam
                        </button>

                    </div>

                </article>
            `;

            column.querySelector(".delete-record")
                .addEventListener("click", function () {

                    if (!confirm("Opravdu chcete odstranit tento záznam?")) {
                        return;
                    }

                    const updatedRecords = getRecords().filter(
                        item => item.id !== record.id
                    );

                    if (saveRecords(updatedRecords)) {
                        renderRecords();
                    }

                });

            savedRecords.appendChild(column);

        });

    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        saveMessage.classList.add("d-none");
        validationMessage.classList.add("d-none");

        validateDates();

        form.classList.add("was-validated");

        if (!form.checkValidity()) {

            validationMessage.classList.remove("d-none");

            const firstInvalid = form.querySelector(":invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }

        const formData = new FormData(form);

        const record = {

            id: Date.now().toString(),

            snailName: formData.get("snailName").trim(),
            species: formData.get("species"),

            birthDate: formData.get("birthDate"),
            acquisitionDate: formData.get("acquisitionDate"),

            weight: formData.get("weight"),
            shellLength: formData.get("shellLength"),
            colorForm: formData.get("colorForm"),

            temperature: formData.get("temperature"),
            humidity: formData.get("humidity"),
            substrate: formData.get("substrate"),

            breedingType: formData.get("breedingType"),
            equipment: formData.getAll("equipment"),

            health: formData.get("health"),
            notes: formData.get("notes")

        };

        const records = getRecords();

        records.push(record);

        if (saveRecords(records)) {

            form.reset();

            renderRecords();

            saveMessage.classList.remove("d-none");

        }

    });

    form.addEventListener("input", function () {

        saveMessage.classList.add("d-none");

        if (
            form.classList.contains("was-validated") &&
            form.checkValidity()
        ) {
            validationMessage.classList.add("d-none");
        }

    });

    form.addEventListener("reset", function () {

        saveMessage.classList.add("d-none");
        validationMessage.classList.add("d-none");

        form.classList.remove("was-validated");

        birthDate.setCustomValidity("");

    });

    renderRecords();

});
