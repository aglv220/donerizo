/**** FUNCIONES PAGINA: PAGINA HISTORIAL DE PEDIDOS ****/

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";

var historicopedidos_list_json_url =
  "json-data/pedido/lista-historico-pedidos.json";

// VALIDAR CAMPOS BUSQUEDA Y FILTRAR HISTORIAL DE PEDIDOS

function filtrar_pedidos() {
  let txtnom = document.getElementById("txt-nombre").value;
  let cboest = document.getElementById("cbo-estado").value;
  let tbl_pedidos = document.querySelector(".tabla_pedidos");
  let btn_inicio = document.querySelector(".caja-enlace");

  if (txtnom == "" && cboest == "") {
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      titulo: "¡Búsqueda incorrecta!",
      detalle: "Ingrese al menos un campo de búsqueda",
    });
  } else {
    fetch_json_file({
      url_fetch: historicopedidos_list_json_url,
      func_response: {
        success: "mostrar_pedidos",
      },
    });
  }
}

function obtener_all_pedidos() {
  fetch_json_file({
    url_fetch: historicopedidos_list_json_url,
    func_response: {
      success: "mostrar_pedidos",
    },
  });
}

function mostrar_pedidos(data, modo) {
  let contenedor_tbl = document.querySelector(".tabla_pedidos");
  let contenedor_tbody = document.querySelector(".tabla_pedidos tbody");
  let btn_inicio = document.querySelector(".caja-enlace");
  let ipt_nom = document.getElementById("txt-nombre");
  let cbo_est = document.getElementById("cbo-estado");

  contenedor_tbody.innerHTML = "";

  data.rows.forEach((element) => {
    html_element = "";

    codigo_pedido = element.codigo_p;
    person_pedido = element.person_p;
    tipent_pedido = element.tipent_p;
    cantto_pedido = element.cantto_p;
    totped_pedido = element.totped_p;
    estped_pedido = element.estado_p;
    cssest_pedido = element.cssest_p;

    html_element += "<tr>";
    html_element += "<td><span>" + codigo_pedido + "</span></td>";
    html_element += "<td>" + person_pedido + "</td>";
    html_element += "<td>" + tipent_pedido + "</td>";
    html_element += "<td>" + cantto_pedido + "</td>";
    html_element += "<td>" + totped_pedido + "</td>";
    html_element +=
      '<td><span class="' +
      cssest_pedido +
      '">' +
      estped_pedido +
      "</span></td>";
    html_element += "</tr>";

    contenedor_tbody.innerHTML += html_element;
  });

  if (modo == "filtro") {
    contenedor_tbl.style.display = "none";
    btn_inicio.style.display = "none";

    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 3,
      titulo: "Cargando...",
      detalle: "Filtrando la información solicitada",
    });

    toggle_image_loading(true);

    setTimeout(() => {
      toggle_image_loading(false);

      // CERRAR MODAL DE CARGA
      cerrarModal(ID_modal);

      ipt_nom.value = "";
      cbo_est.value = "";

      setTimeout(() => {
        // MOSTRAR TABLA DE PEDIDOS
        contenedor_tbl.style.display = "table";
        // MOSTRAR BOTON INICIO
        btn_inicio.style.display = "block";
      }, 500);
    }, 2000);
  }
}

/*********** FUNCIONES QUE SE EJECUTAN AL CARGAR LA PAGINA ***********/

document.addEventListener("DOMContentLoaded", () => {
  obtener_all_pedidos();
});
