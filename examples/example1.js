import {Dropdown} from "../src/components/dropdown.js";
import {Modal} from "../src/components/modal.js";
import {Note} from "../src/components/note.js";

new Note();

const dropDown = new Dropdown("#dropdown1");
const dropDown2 = new Dropdown("#dropdown2");
const modal1 = new Modal("#modal1", false);

document.getElementById('note-1').setAttribute('theme','warning');
document.getElementById('note-1').setAttribute('theme','danger');
/*
const bearer = "bear!";
fetch('/api.php?q=elements/list/2', {}).then(r => r.json()).then(r => console.log(r));
fetch('/api.php?q=elesments/list/2', {
    method: 'GET',
    withCredentials: true,
    credentials: 'include',
    headers: {
        'Authorization': bearer,
        'Content-Type': 'application/json'
    }}).then(r => r.json()).then(r => console.log(r));

fetch('/api.php?q=elements/list', {
    method: 'POST',
    body: JSON.stringify({test: 123}),
    withCredentials: true,
    credentials: 'include',
    headers: {
        'Authorization': bearer,
        'Content-Type': 'application/json'
    }}).then(r => r.json()).then(r => console.log(r));
*/
document.querySelector("#modal1-btn-ok")?.addEventListener('click', event => {
    modal1.close();
});
document.querySelector("#trig-modal1")?.addEventListener('click', event => {
    modal1.open();
});
document.querySelectorAll(".toggle-sidebar-btn").forEach(btn => {
    btn.addEventListener('click', event => {
        const v = document.querySelector(".sidebar").style.left;
        document.querySelector(".sidebar").style.left = (v === "" || v === "-280px") ? "0" : "-280px";
    });
});

document.addEventListener('DOMContentLoaded', function() {

    // BODY CLICK
    document.addEventListener('click', event =>  {
        dropDown.autoclose(event);
        dropDown2.autoclose(event);
    });

    // ESCAPE KEY
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            dropDown.close();
            dropDown2.close();
            if (modal1.isClosable) modal1.close();
        }
    });
});