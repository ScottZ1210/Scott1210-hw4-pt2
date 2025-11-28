// File: main.js pt2
// GUI Assignment: Multiplcation Table
// THis webpage is to get used to using javascript and creating a user input webpage to create the size of the multiplcation table
// Scott Zalomis, Umass Lowell Computer Science, scott_zalomis@cs.uml.edu
// Copyright (c) 2025 by Scott. All rights reserved. May be freely copied or
// excerpted for educational purposes with credit to the author.
// updated by SZ on October 25, 2025 at 5:00PM 

$(document).ready(function () {
    $("#tabs").tabs();
    let tabIndex = 1;
    
    $.validator.addMethod("lessOrEqual", function (value, element, param) {
        return Number(value) >= Number($(param).val());
    });
    //This checks to see if the inputted number is valid betweek -50 and 50
    $("#tableForm").validate({
        rules: {
            startRow: {
                required: true,
                number: true,
                range: [-50, 50]
            },
            endRow: {
                required: true,
                number: true,
                range: [-50, 50],
                lessOrEqual: "#startRow"
            },
            startCol: {
                required: true,
                number: true,
                range: [-50, 50]
            },
            endCol: {
                required: true,
                number: true,
                range: [-50, 50],
                lessOrEqual: "#startCol"
            }
        },
        //These are the error messages displayed when invalid input is inputted
        messages: {
            startRow: {
                required: "Please enter a starting row.",
                number: "Must be a number.",
                range: "Value must be between -50 and 50."
            },
            endRow: {
                required: "Please enter an ending row.",
                number: "Must be a number.",
                range: "Value must be between -50 and 50.",
                lessOrEqual: "Ending row must be ≥ starting row."
            },
            startCol: {
                required: "Please enter a starting column.",
                number: "Must be a number.",
                range: "Value must be between -50 and 50."
            },
            endCol: {
                required: "Please enter an ending column.",
                number: "Must be a number.",
                range: "Value must be between -50 and 50.",
                lessOrEqual: "Ending column must be ≥ starting column."
            }
        },

        submitHandler: function () {
            const startRow = Number($("#startRow").val());
            const endRow   = Number($("#endRow").val());
            const startCol = Number($("#startCol").val());
            const endCol   = Number($("#endCol").val());

            // Create the New Tabs
            const tabId = `table-${tabIndex}`;
            const tabLabel = `${startRow}-${endRow} | ${startCol}-${endCol}`;

            $("#tabs ul").append(
                `<li><a href="#${tabId}">${tabLabel}</a></li>`
            );

            $("#tabs").append(
                `<div id="${tabId}" class="tableTab"></div>`
            );

            $("#tabs").tabs("refresh");
            $("#tabs").tabs("option", "active", tabIndex);

            createTable(startRow, endRow, startCol, endCol, `#${tabId}`);

            tabIndex++;
        }
    });

     $("#tabs").on("click", ".delete-tab", function () {
        const tab = $(this).closest("li");
        const panelId = tab.remove().attr("aria-controls");
        $("#" + panelId).remove();
        $("#tabs").tabs("refresh");
    });

    //Button that clears the tables
    $("#clearButton").on("click", function () {
        $("#tableForm")[0].reset();
        $("#tableForm").validate().resetForm();
        $("input").removeClass("error valid");
    });

    //The addition of the sliders to each input
    const sliderOptions = {
        min: -50,
        max: 50,
        step: 1,
        value: 0
    };
    //Attaches the sliders underneath the user input
    bindSlider("#startRow", "#startRowSlider");
    bindSlider("#endRow", "#endRowSlider");
    bindSlider("#startCol", "#startColSlider");
    bindSlider("#endCol", "#endColSlider");

    //This takes the slider and displays the number to the input box
    function bindSlider(inputId, sliderId) {
        $(sliderId).slider({
            ...sliderOptions,
            slide: function (event, ui) {
                $(inputId).val(ui.value).trigger("change");
            }
        });
        $(inputId).on("input change", function () {
            const val = Number(this.value);
            if (!isNaN(val)) {
                $(sliderId).slider("value", val);
            }
        });
    }
});

//This function creates the Multiplcation Table
function createTable(startRow, endRow, startCol, endCol, target) {
    const tableContainer = typeof target === "string" ? document.querySelector(target): target;
    const table = document.createElement("table");
    
    // Header row
    const headerRow = document.createElement("tr");
    const emptyCell = document.createElement("th");
    headerRow.appendChild(emptyCell);
    for (let c = startCol; c <= endCol; c++) {
        const th = document.createElement("th");
        th.textContent = c;
        headerRow.appendChild(th);
    }
    table.appendChild(headerRow);

    // Data rows
    for (let r = startRow; r <= endRow; r++) {
        const row = document.createElement("tr");
        const th = document.createElement("th");
        th.textContent = r;
        row.appendChild(th);
        for (let c = startCol; c <= endCol; c++) {
            const td = document.createElement("td");
            td.textContent = r * c;
            row.appendChild(td);
        }
        table.appendChild(row);
    }
    tableContainer.appendChild(table);
}