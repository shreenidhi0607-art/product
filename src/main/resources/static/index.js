var apiBaseUrl = (window.location.protocol === 'file:' || window.location.origin === 'null')
    ? 'http://localhost:8080'
    : window.location.origin;

function getAll() {
    var xhttp = new XMLHttpRequest();
    xhttp.open('GET', apiBaseUrl + '/customers', true);
    xhttp.send();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            try {
                var data = JSON.parse(xhttp.responseText);
            } catch (e) {
                document.getElementById('demo').innerText = 'Invalid JSON response';
                console.error('Invalid JSON', e, xhttp.responseText);
                return;
            }
            document.getElementById('demo').innerHTML = renderTable(data);
            console.log('Fetched customers', data);
        }
    };
}

function renderTable(customers) {
    if (!Array.isArray(customers)) customers = [customers];
    if (customers.length === 0) return '<p>No customers found</p>';
    var html = '<table id="customers-table" style="width: 100%; border-collapse: collapse; border: 1px solid #ddd;">';
    html += '<thead>';
    html += '<tr>';
    html += '<th style="padding: 12px 14px; text-align: left; font-weight: 600; border: 1px solid #ddd;">ID</th>';
    html += '<th style="padding: 12px 14px; text-align: left; font-weight: 600; border: 1px solid #ddd;">Customer Type</th>';
    html += '<th style="padding: 12px 14px; text-align: left; font-weight: 600; border: 1px solid #ddd;">Full Name</th>';
    html += '<th style="padding: 12px 14px; text-align: left; font-weight: 600; border: 1px solid #ddd;">Email</th>';
    html += '<th style="padding: 12px 14px; text-align: left; font-weight: 600; border: 1px solid #ddd;">Phone Number</th>';
    html += '</tr></thead><tbody id="customers-tbody">';
    customers.forEach(function(customer) {
        html += '<tr>';
        html += '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.id || '') + '</td>';
        html += '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.customerType || '') + '</td>';
        html += '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.fullName || '') + '</td>';
        html += '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.email || '') + '</td>';
        html += '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.phnNo || '') + '</td>';
        html += '</tr>';
    });
    html += '</tbody></table>';
    return html;
}

function appendCustomerRow(customer) {
    var tbody = document.getElementById('customers-tbody');
    if (!tbody) {
        // If table isn't present, re-render entire list from server
        getAll();
        return;
    }
    var tr = document.createElement('tr');
    tr.innerHTML =
        '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.id || '') + '</td>' +
        '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.customerType || '') + '</td>' +
        '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.fullName || '') + '</td>' +
        '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.email || '') + '</td>' +
        '<td style="padding: 12px 14px; border: 1px solid #ddd;">' + (customer.phnNo || '') + '</td>';
    tbody.appendChild(tr);
}

function addCustomer() {
    var customerType = prompt('Enter customer type:');
    if (!customerType) {
        alert('Customer type is required.');
        return;
    }

    var fullName = prompt('Enter full name:');
    if (!fullName) {
        alert('Full name is required.');
        return;
    }

    var email = prompt('Enter email:');
    if (!email) {
        alert('Email is required.');
        return;
    }

    var phnNo = prompt('Enter phone number:');
    if (!phnNo) {
        alert('Phone number is required.');
        return;
    }

    if (!/^\d+$/.test(phnNo.trim())) {
        alert('Phone number must contain only digits.');
        return;
    }

    var customer = {
        customerType: customerType,
        fullName: fullName,
        email: email,
        phnNo: phnNo.trim()
    };

    var xhttp = new XMLHttpRequest();
    xhttp.open('POST', apiBaseUrl + '/customers', true);
    xhttp.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4) {
            if (this.status == 200 || this.status == 201) {
                // Try to parse saved customer returned by server and append to table
                try {
                    var saved = JSON.parse(xhttp.responseText);
                    appendCustomerRow(saved);
                } catch (e) {
                    // Fallback to reloading full list if response isn't JSON
                    console.warn('Could not parse saved customer, refreshing list', e);
                    getAll();
                }
                alert('Customer added successfully.');
            } else {
                alert('Failed to add customer.');
                console.error('Error adding customer', xhttp.status, xhttp.responseText);
            }
        }
    };
    xhttp.onerror = function() {
        alert('Network error while adding customer.');
    };
    xhttp.send(JSON.stringify(customer));
}
