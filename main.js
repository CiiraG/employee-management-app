// ====== GLOBALS ======
let employees = JSON.parse(localStorage.getItem('employees')) || [];

// ====== ADD OR UPDATE EMPLOYEE ======
const employeeForm = document.getElementById('employeeForm');
const msg = document.getElementById('msg');
const editIndex = localStorage.getItem('editIndex');

if(employeeForm)
    {
    if(editIndex !== null)
        {
            const emp = employees[editIndex];
            document.getElementById('fullName').value = emp.name;
            document.getElementById('email').value = emp.email;
            document.getElementById('phone').value = emp.phone;
            document.getElementById('department').value = emp.department;
            document.getElementById('position').value = emp.position;
        }

    employeeForm.addEventListener('submit', function(e)
    {
        e.preventDefault();
        const employee = 
        {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            department: document.getElementById('department').value,
            position: document.getElementById('position').value
        };

        if(editIndex !== null)
        {
            employees[editIndex] = employee;
            localStorage.removeItem('editIndex');
            msg.innerText = "Employee updated successfully!";
        } 
        else     
        {
            employees.push(employee);
            msg.innerText = "Employee added successfully!";
        }

        localStorage.setItem('employees', JSON.stringify(employees));
        employeeForm.reset();
    });
}

// ====== VIEW CONTACTS ======
const tableBody = document.querySelector('table tbody');
if(tableBody)
    {
        employees.forEach((emp, index) => 
            {
                const row = tableBody.insertRow();
                row.innerHTML = `
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.phone}</td>
                <td>${emp.department}</td>
                <td>
                <button onclick="viewDetails(${index})">Details</button>
                <button onclick="editContact(${index})">Edit</button>
                <button onclick="deleteContact(${index})">Delete</button>
                </td>`;
            });
    }

// ====== FUNCTIONS ======
function viewDetails(index)
{
    const emp = employees[index];
    alert
    (
        `Name: ${emp.name}\nEmail: ${emp.email}\nPhone: ${emp.phone}\nDepartment: ${emp.department}\nPosition: ${emp.position}`
    );
}

function editContact(index)
{
    localStorage.setItem('editIndex', index);
    window.location.href = 'new-contact.html';
}

function deleteContact(index)
{
    const confirmDelete = confirm("Are you sure you want to delete this employee?");
    if(confirmDelete)
        {
            employees.splice(index, 1);
            localStorage.setItem('employees', JSON.stringify(employees));
            location.reload();
        }
}
 
//====SUBMIT BUTTON====
const employeeForm = document.getElementById('employeeForm');
const confirmBox = document.getElementById('confirmBox');
const msg = document.getElementById('msg');

employeeForm.addEventListener('submit', function(e) 
{
    e.preventDefault(); // stop form from submitting immediately
    confirmBox.style.display = 'flex'; // only now show the modal
});

// Handle YES click
document.querySelector('#confirmBox .yes').addEventListener('click', function() 
{
    const employees = JSON.parse(localStorage.getItem('employees') || "[]");
    employees.push
    ({
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        department: document.getElementById('department').value,
        position: document.getElementById('position').value
    });
    localStorage.setItem('employees', JSON.stringify(employees));

    employeeForm.reset(); // clear form
    msg.textContent = "Employee added successfully!";
    confirmBox.style.display = 'none'; // hide modal
});

// Handle NO click
document.querySelector('#confirmBox .no').addEventListener('click', function() 
{
    confirmBox.style.display = 'none'; // hide modal
});

// PROFILE INTERFACE
const profileInterface = document.getElementById('profileInterface');
let loggedIn = true; 
let userProfileImage = "avatar.jpg";

if (profileInterface)
{
    if(loggedIn)
    {
        profileInterface.innerHTML = `
        <div class="profile-pic">
            <img src="${userProfileImage}" alt="User Profile">
            <span class="status-dot"></span>
        </div>`;
    } 
    else 
    {
    profileInterface.innerHTML = `<span class="padlock">&#128274;</span>`;
    }
}