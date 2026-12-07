const foods = [

    ["Mrkev", "Zelenina", "Vhodná"],
    ["Batát", "Zelenina", "Vhodná"],
    ["Cuketa", "Zelenina", "Vhodná"],
    ["Okurka", "Zelenina", "Vhodná"],
    ["Brokolice", "Zelenina", "Vhodná"],
    ["Dýně", "Zelenina", "Vhodná"],
    ["Máslová dýně", "Zelenina", "Vhodná"],
    ["Červená paprika", "Zelenina", "Vhodná"],
    ["Žlutá paprika", "Zelenina", "Vhodná"],
    ["Zelená paprika", "Zelenina", "Vhodná"],
    ["Květák", "Zelenina", "Vhodná"],
    ["Červená řepa", "Zelenina", "Vhodná"],
    ["Pastinák", "Zelenina", "Vhodná"],
    ["Zelené fazolky", "Zelenina", "Vhodná"],
    ["Hrášek", "Zelenina", "Vhodná"],
    ["Sladká kukuřice", "Zelenina", "Vhodná"],
    ["Chřest", "Zelenina", "Vhodná"],
    ["Římský salát", "Zelenina", "Vhodná"],
    ["Hlávkový salát", "Zelenina", "Vhodná"],
    ["Ledový salát", "Zelenina", "Vhodná"],
    ["Bílé zelí", "Zelenina", "Vhodná"],
    ["Červené zelí", "Zelenina", "Vhodná"],
    ["Kapusta", "Zelenina", "Vhodná"],
    ["Kadeřávek", "Zelenina", "Vhodná"],
    ["Celer", "Zelenina", "Vhodná"],

    ["Cibule", "Zelenina", "Nevhodná"],
    ["Česnek", "Zelenina", "Nevhodná"],
    ["Pórek", "Zelenina", "Nevhodná"],
    ["Křen", "Zelenina", "Nevhodná"],
    ["Chilli paprička", "Zelenina", "Nevhodná"],

    ["Jablko", "Ovoce", "Vhodná"],
    ["Hruška", "Ovoce", "Vhodná"],
    ["Banán", "Ovoce", "Vhodná"],
    ["Papája", "Ovoce", "Vhodná"],
    ["Mango", "Ovoce", "Vhodná"],
    ["Jahody", "Ovoce", "Vhodná"],
    ["Broskev", "Ovoce", "Vhodná"],
    ["Nektarinka", "Ovoce", "Vhodná"],
    ["Meruňka", "Ovoce", "Vhodná"],
    ["Meloun vodní", "Ovoce", "Vhodná"],
    ["Meloun cukrový", "Ovoce", "Vhodná"],
    ["Hroznové víno", "Ovoce", "Vhodná"],
    ["Sladká švestka", "Ovoce", "Vhodná"],
    ["Pitahaya", "Ovoce", "Vhodná"],

    ["Citron", "Ovoce", "Nevhodná"],
    ["Pomeranč", "Ovoce", "Nevhodná"],
    ["Grapefruit", "Ovoce", "Nevhodná"],
    ["Limetka", "Ovoce", "Nevhodná"],
    ["Ananas", "Ovoce", "Nevhodná"],

    ["Pampeliška - listy", "Rostlina", "Vhodná"],
    ["Bazalka", "Rostlina", "Vhodná"],
    ["Jetel", "Rostlina", "Vhodná"],
    ["Kopřiva", "Rostlina", "Vhodná"],
    ["Jitrocel větší", "Rostlina", "Vhodná"],
    ["Řeřicha", "Rostlina", "Vhodná"]

];

document.addEventListener("DOMContentLoaded", function () {

    const tableBody = document.querySelector("#foodTable tbody");

    foods.forEach(function (food) {

        const badgeClass = food[2] === "Vhodná"
            ? "text-bg-success"
            : "text-bg-danger";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${food[0]}</td>
            <td>${food[1]}</td>
            <td>
                <span class="badge ${badgeClass}">
                    ${food[2]}
                </span>
            </td>
        `;

        tableBody.appendChild(row);

    });

    new DataTable("#foodTable", {

        pageLength: 10,

        lengthMenu: [10, 25, 50, 100],

        searching: true,

        ordering: true,

        paging: true,

        info: true,

        scrollX: true,

        order: [[0, "asc"]],

        language: {
            search: "Vyhledat:",
            searchPlaceholder: "Název potraviny...",
            lengthMenu: "Zobrazit _MENU_ záznamů",
            info: "Zobrazeno _START_ až _END_ z _TOTAL_ záznamů",
            infoEmpty: "Žádné záznamy",
            infoFiltered: "(filtrováno z _MAX_ záznamů)",
            zeroRecords: "Nebyly nalezeny žádné odpovídající záznamy",
            emptyTable: "Tabulka neobsahuje žádná data",
            loadingRecords: "Načítání...",
            processing: "Zpracování...",
            paginate: {
                first: "První",
                last: "Poslední",
                next: "Další",
                previous: "Předchozí"
            }
        }

    });

});
