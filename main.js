function viewDetails() {
    alert("Viewing employee details");
}

function editContact() {
    alert("Editing contact");
}

function deleteContact() {
    let confirmDelete = confirm("Are you sure you want to delete?");
    
    if (confirmDelete) {
        alert("Deleted!");
    }
}