const csrfToken = document.querySelector("[name=csrfmiddlewaretoken]").value;
const subTopicUrl = document.querySelector("#sub-topic-url").getAttribute("data-url");

$(document).ready(function () {
    $('#tbl-topic').DataTable({
        // 1. Enable server-side processing
        "serverSide": true,

        // 2. Point to your Django API endpoint
        "ajax": {
            "url": "/api/get-topic/", // The API endpoint URL http://127.0.0.1:8000/api-topic/get-topic/
            "type": "POST",
            "headers": {
                "X-CSRFToken": csrfToken
            },
            // "data": function (d) {
            //     // IMPORTANT: The format=datatables query param tells DRF to use the DatatablesRenderer
            //     d.format = 'datatables';
            //     // If you are using POST requests, you might need to handle the CSRF token here
            // }
            "data": function (dt_obj) {
                dt_obj.page = Math.floor(dt_obj.start / dt_obj.length) + 1;

            },
            "dataSrc": "data",
            "error": function (xhr, error, thrown) {
                if (xhr.status === 401) {
                    // $("#site-list-table tbody td").html("<b class='text-danger'>An error occurred: " + thrown + " login url: " + `<a href="${loginUrl}">Link</a>` + "</b>");
                    console.log('An error occurred 1')
                }
                else {
                    // $("#site-list-table tbody td").html("<b class='text-danger'>An error occurred: " + thrown + "</b>");
                    console.log('An error occurred 2')
                }
            },

        },

        // 3. Define the columns
        "columns": [
            // { "data": "id" },
            {
                "data": null,
                render: (data, type, row, meta) => meta.row + meta.settings._iDisplayStart + 1
            },
            // { "data": "name" },

            {
                "data": null,
                "render": function (dt_obj) {
                    var url = subTopicUrl.replace("all", dt_obj.code);
                    var urls = `<a 
                        class="nav-link text-dark"
                        title="${dt_obj.code}"
                        href="${url}">
                        ${dt_obj.name}
                    </a>`;
                    return urls;
                }
            },
            { "data": "note" },
            {
                "data": null,
                "render": function (dt_obj) {
                    return formatDateTime(dt_obj.datetime);
                }
            }
        ],

        // Optional: Customize other DataTables features
        "processing": true,
        "pagingType": "full_numbers",
        "searchDelay": 500,
        "filter": true,
        "bSort": true,
    });
});


function formatDateTime(dt_str) {
    const date = new Date(dt_str);
    const pad = n => String(n).padStart(2, "0");

    const formatted = `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()} ` +
        `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    return formatted;
}
