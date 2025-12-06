tables = document.getElementsByTagName("table");

function downloadCSVFile(csv_data) {

    // Create CSV file object and feed our
    // csv_data into it
    csvFile = new Blob([csv_data], { type: "text/csv" });

    // Create to temporary link to initiate
    // download process
    let temp_link = document.createElement('a');

    // Download csv file
    temp_link.download = "tablef.csv";
    let url = window.URL.createObjectURL(csvFile);
    temp_link.href = url;

    // This link should not be displayed
    temp_link.style.display = "none";
    document.body.appendChild(temp_link);

    // Automatically click the link to trigger download 
    temp_link.click();
    document.body.removeChild(temp_link);
}

function getWorkbook(evt){
    //check if element to which the event handler has been attached is a table element
    if(evt.currentTarget.tagName == "TABLE"){    	
	    // Variable to store the final csv data
	    let csv_data = [];

	    // Get each row data
	    let rows = evt.currentTarget.getElementsByTagName('tr');
	    for (let i = 0; i < rows.length; i++) {

		// Get each column data
		let cols = rows[i].querySelectorAll('td,th');

		// Stores each csv row data
		let csvrow = [];
		for (let j = 0; j < cols.length; j++) {

		    // Get the text data of each cell of
		    // a row and push it to csvrow
		    csvrow.push(cols[j].innerHTML);
		}

		// Combine each column value with comma
		csv_data.push(csvrow.join(","));
	    }
	    // Combine each row data with new line character
	    csv_data = csv_data.join('\n');
	    
	    downloadCSVFile(csv_data);
    }
}

//Register click event for all tables 
for (let index = 0; index < tables.length; index++) {
    tables[index].onclick = getWorkbook;
}
