/**** FUNCIONES PAGINA: FRM PEDIDO ****/

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";
// SECCION DE REGISTRO DE NUEVO PEDIDO
let sec_newpedido = document.querySelector(".s_frmpedidos");
// SECCION DE CONFIRMACION DE PEDIDO
let sec_loadpedido = document.querySelector(".s_loadpedidos");

var platos_list_json_url = "json-data/plato/lista-platos.json";

var pedidolisto_list_json_url = "json-data/pedido/lista-pedido.json";

var lista_datos_pedido = [];

// RESETEAR INPUTS CHECKBOX Y NUMBER DE TABLA

function resetear_inputs_tabla() {
  document
    .querySelectorAll(".tabla_frmpedido input[type='checkbox']:checked")
    .forEach((element, index) => {
      element.checked = false;
    });

  document
    .querySelectorAll(".tabla_frmpedido input[type='number']")
    .forEach((element, index) => {
      element.value = "0";
      element.disabled = true;
    });
}

// CANCELAR PEDIDO INGRESADO

function cancelar_pedido() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 3,
    titulo: "Cancelando...",
    detalle: "Se esta procediendo a cancelar el pedido",
  });

  resetear_inputs_tabla();

  setTimeout(() => {
    // CERRAR MODAL DE CARGA
    cerrarModal(ID_modal);
    // OCULTAR SECCION DE NUEVO PEDIDO
    sec_newpedido.style.display = "block";
    // MOSTRAR SECCION DE CONFIRMAR PEDIDO
    sec_loadpedido.style.display = "none";
    // VOLVER AL INICIO DE LA PAGINA
    window.scrollTo(0, 0);

    setTimeout(() => {
      toggle_modal({
        id_modal: ID_modal,
        tipo_modal: 1,
        titulo: "¡Pedido cancelado!",
        detalle: "El pedido ingresado ha sido cancelado con éxito",
      });
    }, 500);
  }, 2000);
}

// CONFIRMAR PEDIDO INGRESADO

function confirmar_pedido() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 3,
    titulo: "Cargando...",
    detalle: "Guardando y confirmando el pedido",
  });

  resetear_inputs_tabla();

  setTimeout(() => {
    // OCULTAR SECCION DE NUEVO PEDIDO
    sec_newpedido.style.display = "block";
    // MOSTRAR SECCION DE CONFIRMAR PEDIDO
    sec_loadpedido.style.display = "none";
    // VOLVER AL INICIO DE LA PAGINA
    window.scrollTo(0, 0);

    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 1,
      titulo: "¡Pedido confirmado!",
      detalle:
        "Tu pedido con código #2026-147 ha sido confirmado correctamente",
      delay_open: 500,
    });
  }, 2000);
}

// VALIDAR CAMPOS DE FORMULARIO Y ENVIAR PEDIDO

function validar_formulario() {
  let txtnomcom = document.getElementById("txt-nomcompleto").value;
  let txtdirecc = document.getElementById("txt-direccion").value;
  let txttelcel = document.getElementById("txt-celular").value;

  // CANTIDAD DE PLATOS SELECCIONADOS
  let platos_select = document.querySelectorAll(
    ".tabla_frmpedido input[type='checkbox']:checked",
  ).length;

  if (txtnomcom == "" && txtdirecc == "" && txttelcel == "") {
    // LOS DATOS DEL CLIENTE ESTAN VACIOS
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      titulo: "¡Datos faltantes!",
      detalle: "Ingrese la información solicitada para el pedido",
    });
  } else if (platos_select == 0) {
    // NO SE HA SELECCIONADO PLATO
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      titulo: "¡Sin selección de plato!",
      detalle: "Debe seleccionar al menos un plato de la lista",
    });
  } else {

    fetch_json_file({
      url_fetch: pedidolisto_list_json_url,
      func_response: {
        success: "mostrar_confirmacion_pedido",
      },
    });
  }
}

function mostrar_confirmacion_pedido(data, modo) {
  let contenedor = document.getElementById("ctn-confirm-pedido");
  let lblnomcomp = document.getElementById("lbl-nomcomp");
  let lbldirecci = document.getElementById("lbl-direcci");
  let lblcelular = document.getElementById("lbl-celular");

  let lblcanttotal = document.getElementById("lbl-canttotal");
  let lblmontototal = document.getElementById("lbl-montototal");

  contenedor.innerHTML = "";

  let data_user = data.datos_cliente;

  lblnomcomp.innerHTML = "Nombre completo: " + data_user.fullname_c;
  lbldirecci.innerHTML = "Dirección: " + data_user.address_c;
  lblcelular.innerHTML = "Celular: " + data_user.phone_c;

  let data_pedido = data.datos_pedido;

  let suma_cants = 0;
  let suma_total = 0;

  data_pedido.forEach((element) => {
    html_element = "";

    id_plato = element.id_p;
    nombre_plato = element.nombre_p;
    detall_plato = element.detall_p;
    precof_plato = element.precof_p;
    stocks_plato = element.stocks_p;
    nomimg_plato = element.nomimg_p;
    cantpd_plato = element.cantped_xplato;

    html_element += '<div class="caja-oferta">';
    html_element += '<div class="oferta-imagen">';
    html_element += '<img class="imagen-' + nomimg_plato + '">';
    html_element += "</div>";
    html_element += '<div class="oferta-detalle">';
    html_element += '<div class="oferta-info-dscto">';
    html_element += '<div class="oferta-nomprod">';
    html_element += "<h4>" + nombre_plato + "</h4>";
    html_element += "</div>";
    html_element += "</div>";
    html_element += "<p>" + detall_plato + "</p>";
    html_element += "<p>Precio: S/. " + precof_plato + "</p>";
    html_element += "<p>Cantidad: " + cantpd_plato + " unidad(es)</p>";
    html_element += "</div>";
    html_element += "</div>";

    cant_to_int = parseInt(cantpd_plato);
    data_to_push = { ID_plato: id_plato, CANT_plato: cant_to_int };

    lista_datos_pedido.push(data_to_push);

    suma_cants += parseInt(cantpd_plato);

    suma_total += parseFloat(precof_plato);

    contenedor.innerHTML += html_element;
  });

  lblcanttotal.innerHTML = "Cantidad total: " + suma_cants;
  lblmontototal.innerHTML = "Importe total: S/. " + suma_total;

  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 3,
    titulo: "Cargando...",
    detalle: "Procesando la información ingresada",
  });

  setTimeout(() => {
    // CERRAR MODAL DE CARGA
    cerrarModal(ID_modal);

    var valor_cookie = leer_cookie("COOKIE_SESSION_USER");
    if (valor_cookie == null && valor_cookie == "") {
      // LIMPIAR INPUTS
      document.getElementById("txt-nomcompleto").value = "";
      document.getElementById("txt-direccion").value = "";
      document.getElementById("txt-celular").value = "";
    }

    // OCULTAR SECCION DE NUEVO PEDIDO
    sec_newpedido.style.display = "none";
    // MOSTRAR SECCION DE CONFIRMAR PEDIDO
    sec_loadpedido.style.display = "block";
    // VOLVER AL INICIO DE LA PAGINA
    window.scrollTo(0, 0);
  }, 2000);
}

// VALIDAR CAMPOS BUSQUEDA Y FILTRAR PLATOS

function filtrar_platos() {
  let txtnomplato = document.getElementById("txt-nomplato").value;
  let txtdesplato = document.getElementById("txt-desplato").value;
  let tbl_platos = document.querySelector(".tabla_frmpedido");

  let ipt_nom = document.getElementById("txt-nomplato");
  let ipt_des = document.getElementById("txt-desplato");

  if (txtnomplato == "" && txtdesplato == "") {
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      titulo: "¡Búsqueda incorrecta!",
      detalle: "Ingrese al menos un campo de búsqueda",
    });
  } else {
    fetch_json_file({
      url_fetch: platos_list_json_url,
      func_response: {
        success: "mostrar_platos_activos",
      },
    });
  }
}

function obtener_all_platos_activos() {
  fetch_json_file({
    url_fetch: platos_list_json_url,
    func_response: {
      success: "mostrar_platos_activos",
    },
  });
}

function mostrar_platos_activos(data, modo) {
  let contenedor_tbl = document.querySelector(".tabla_frmpedido");
  let contenedor_tbody = document.querySelector(".tabla_frmpedido tbody");
  let ipt_nom = document.getElementById("txt-nomplato");
  let ipt_des = document.getElementById("txt-desplato");

  contenedor_tbody.innerHTML = "";

  data.rows.forEach((element) => {
    html_element = "";

    id_plato = element.id_p;
    nombre_plato = element.nombre_p;
    detall_plato = element.detall_p;
    precof_plato = element.precof_p;
    stocks_plato = element.stocks_p;

    html_element += "<tr>";
    html_element += "<td>";
    html_element += "<label>";
    html_element +=
      '<input js-id="' +
      id_plato +
      '" js-attr="selc-plat" class="chk-plato-sel" type="checkbox" onchange="validar_seleccion(this)">';
    html_element += nombre_plato;
    html_element += "</label>";
    html_element += "</td>";
    html_element += "<td>" + detall_plato + "</td>";
    html_element += "<td>S/. " + precof_plato + "</td>";
    html_element += "<td>";
    html_element +=
      '<input class="input-cantplat" type="number" min="0" max="' +
      stocks_plato +
      '" value="0" disabled>';
    html_element += "</td>";
    html_element += "</tr>";

    contenedor_tbody.innerHTML += html_element;
  });

  if (modo == "filtro") {
    contenedor_tbl.style.display = "none";

    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 3,
      titulo: "Cargando...",
      detalle: "Buscando tu plato de comida",
    });

    toggle_image_loading(true);

    setTimeout(() => {
      toggle_image_loading(false);

      // CERRAR MODAL DE CARGA
      cerrarModal(ID_modal);

      ipt_nom.value = "";
      ipt_des.value = "";

      setTimeout(() => {
        // MOSTRAR TABLA DE PLATOS
        contenedor_tbl.style.display = "table";
      }, 500);
    }, 2000);
  }
}

function validar_seleccion(elem) {
  parent_1 = elem.parentElement;
  parent_2 = parent_1.parentElement;
  parent_3 = parent_2.parentElement;

  inp_cantplat = parent_3.querySelector(".input-cantplat");

  if (elem.checked) {
    inp_cantplat.disabled = false;
    inp_cantplat.focus();
    inp_cantplat.value = 1;
  } else {
    inp_cantplat.value = 0;
    inp_cantplat.disabled = true;
  }
}

/*********** FUNCIONES QUE SE EJECUTAN AL CARGAR LA PAGINA ***********/

document.addEventListener("DOMContentLoaded", () => {
  obtener_all_platos_activos();
});
