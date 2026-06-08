import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// SUPABASE
const SUPABASE_URL = "https://htfdnisdbpcubsllfyxa.supabase.co";
const SUPABASE_KEY = "sb_publishable_DXDgp0rhvyYw_gF8mdcIVg_QW1dJ9Jo";

const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

// DOM
const lista = document.getElementById("lista");
const alerta = document.getElementById("alerta");
const buscador = document.getElementById("buscador");

let productos = [];

// 🚀 INICIO SEGURO
function iniciarApp() {
    eventos();
    cargarProductos();
    realtime();
}

// espera DOM + módulo
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
    iniciarApp();
}

// 🔘 EVENTOS (ARREGLADO 100%)
function eventos() {

    const btn = document.getElementById("agregarBtn");

    if (btn) {
        btn.onclick = agregarProducto;
    } else {
        console.error("❌ No existe el botón agregarBtn");
    }

    if (buscador) {
        buscador.addEventListener("input", render);
    }
}

// 🔄 CARGAR
async function cargarProductos() {
    const { data, error } = await supabaseClient
        .from("stock")
        .select("*")
        .order("id");

    if (error) {
        console.error(error);
        return;
    }

    productos = data || [];
    render();
}