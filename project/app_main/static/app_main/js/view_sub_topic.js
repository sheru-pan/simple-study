const csrfToken = document.querySelector("[name=csrfmiddlewaretoken]").value;
const topicCode = document.querySelector("#topic-code").getAttribute("data-text");
let subTopicTable;

$(document).ready(function () {
    subTopicTable = $('#tbl-sub-topic').DataTable({
        // 1. Enable server-side processing
        "serverSide": true,

        // 2. Point to your Django API endpoint
        "ajax": {
            "url": "/sub-topic/api/get-sub-topic/", // The API endpoint URL http://127.0.0.1:8000/api-topic/get-topic/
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
                dt_obj.code = topicCode;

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
            { "data": "topic_id" },
            // { "data": "title" },
            {
                "data": null,
                "render": function (dt_obj) {
                    let setStr = `<a 
                        href="javascript:void(0)"
                        title="${dt_obj.option_label}" 
                        class="nav-link text-dark set-suggest-val"
                        s-id="${dt_obj.id}"
                        s-question="${dt_obj.question}"
                        s-answer="${dt_obj.answer || dt_obj.question}"
                        s-option="${dt_obj.option_label}">
                        ${dt_obj.option}
                        </a>`
                    return setStr;
                }
            },
            // { "data": "question" },
            {
                "data": null,
                "render": function (dt_obj) {
                    return dt_obj.question
                }
            },
            // { "data": "answer" },
            {
                "data": null,
                "render": function (dt_obj) {
                    return `<p title="${dt_obj.note}">${dt_obj.answer || dt_obj.question}</p>`
                }
            },
            // { "data": "note" },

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



// ======================================================================================


$(document).ready(function () {
    $(document).on('click', '.set-suggest-val', function () {
        document.getElementById("page-loader").classList.remove("d-none");
        let sId = $(this).attr('s-id');
        let sQuestion = $(this).attr('s-question');
        let sAnswer = $(this).attr('s-answer');
        let sOption = $(this).attr('s-option');
        document.getElementById('question-text').textContent = sQuestion
        document.getElementById('answer-text-hide').textContent = sAnswer
        document.getElementById('question-title').textContent = sOption
        // console.log('Working', sId)
        document.getElementById("page-loader").classList.add("d-none");

        document.getElementById("question-title").scrollIntoView({
            behavior: "smooth",
        });

    });

});

function randomClick() {
    document.getElementById("page-loader").classList.remove("d-none");
    let subTopicData = subTopicTable.rows({ page: 'current' }).data();
    if (subTopicData.length === 0) return;
    let randomRow = subTopicData[Math.floor(Math.random() * subTopicData.length)];
    document.getElementById('question-text').textContent = randomRow['question']
    document.getElementById('answer-text-hide').textContent = randomRow['answer']
    document.getElementById('question-title').textContent = randomRow['option_label']
    document.getElementById("page-loader").classList.add("d-none");
}

// function randomClick() {
//     let nodes = subTopicTable.rows({ page: 'current' }).nodes();
//     if (!nodes.length) return;
//     let randomNode = nodes[Math.floor(Math.random() * nodes.length)];
//     console.log(randomNode)
// }