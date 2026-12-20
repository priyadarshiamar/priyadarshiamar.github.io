function HideDivs()
{
    document.getElementById("divHome").style.display = "block";
    document.getElementById("divResearch").style.display = "none";
    document.getElementById("divTeaching").style.display = "none";
    document.getElementById("divDatasets").style.display = "none";
}

function SwitchPanes(pPaneID)
{
    var vPaneID = pPaneID;
    if (vPaneID == 'Home')
    {
        document.getElementById("divHome").style.display = "block";
        document.getElementById("divResearch").style.display = "none";
        document.getElementById("divTeaching").style.display = "none";
        document.getElementById("divDatasets").style.display = "none";
    }
    else if (vPaneID == 'Research')
    {
        document.getElementById("divHome").style.display = "none";
        document.getElementById("divResearch").style.display = "block";
        document.getElementById("divTeaching").style.display = "none";
        document.getElementById("divDatasets").style.display = "none";
    }
    else if (vPaneID == 'Teaching')
    {
        document.getElementById("divHome").style.display = "none";
        document.getElementById("divResearch").style.display = "none";
        document.getElementById("divTeaching").style.display = "block";
        document.getElementById("divDatasets").style.display = "none";
    }
    else if (vPaneID == 'Datasets')
    {
        document.getElementById("divHome").style.display = "none";
        document.getElementById("divResearch").style.display = "none";
        document.getElementById("divTeaching").style.display = "none";
        document.getElementById("divDatasets").style.display = "block";
    }
}

// Expand and collapse abstracts and dataset details
document.addEventListener("DOMContentLoaded", function() {
    const toggleLinks = document.querySelectorAll('.toggle-abstract');

    toggleLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent the default anchor click behavior
            const targetId = this.getAttribute('data-target'); // Get the target ID from the data attribute
            const abstractDiv = document.getElementById(targetId);
            abstractDiv.classList.toggle('hidden'); // Toggle the hidden class
        });
    });
});

