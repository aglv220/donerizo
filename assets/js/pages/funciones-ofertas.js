/**** FUNCIONES PAGINA: PAGINA OFERTAS ****/

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";

var platos_list_json_url = "json-data/plato/lista-platos.json";

// VALIDAR CAMPOS BUSQUEDA Y FILTRAR PLATOS

function filtrar_ofertas() {
  let txtnom = document.getElementById("txt-nombre").value;
  let txtdes = document.getElementById("txt-descripcion").value;
  let ctnofertas = document.getElementById("div-ctn-ofertas");
  let btn_inicio = document.querySelector(".caja-enlace");

  if (txtnom == "" && txtdes == "") {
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
        success: "mostrar_ofertas",
      },
    });
  }
}

function obtener_all_ofertas() {
  fetch_json_file({
    url_fetch: platos_list_json_url,
    func_response: {
      success: "mostrar_ofertas",
    },
  });
}

function mostrar_ofertas(data, modo) {
  let contenedor = document.getElementById("div-ctn-ofertas");
  let btn_inicio = document.querySelector(".caja-enlace");
  let ipt_nom = document.getElementById("txt-nombre");
  let ipt_det = document.getElementById("txt-descripcion");

  contenedor.innerHTML = "";

  data.rows.forEach((element) => {
    html_element = "";

    nombre_plato = element.nombre_p;
    detall_plato = element.detall_p;
    precog_plato = element.precog_p;
    precof_plato = element.precof_p;
    stocks_plato = element.stocks_p;
    nomimg_plato = element.nomimg_p;

    descnt_plato = parseFloat(precog_plato) - parseFloat(precof_plato);
    porctj_desct = ((descnt_plato / parseFloat(precog_plato)) * 100).toFixed(0);

    html_element += '<div class="caja-oferta">';
    html_element += '<div class="oferta-imagen">';
    html_element += '<img class="imagen-' + nomimg_plato + '">';
    html_element += "</div>";
    html_element += '<div class="oferta-detalle">';
    html_element += '<div class="oferta-info-dscto">';
    html_element += '<div class="oferta-nomprod">';
    html_element += "<h4>" + nombre_plato + "</h4>";
    html_element += "</div>";
    html_element += '<div class="oferta-valdesc">';
    html_element += "<span>";
    html_element += "- " + porctj_desct + "%";
    html_element += "</span>";
    html_element += "</div >";
    html_element += "</div >";
    html_element += "<p>" + detall_plato + "</p>";
    html_element += '<div class="oferta-precio">';
    html_element += "<span>";
    html_element += "<h5>S/. " + precog_plato + "</h5>";
    html_element += "</span>";
    html_element += "<span>";
    html_element += "<h5>S/. " + precof_plato + "</h5>";
    html_element += "</span>";
    html_element += "</div>";
    html_element += '<div class="oferta-info-stock">';
    html_element += '<div class="oferta-cantidad">';
    html_element +=
      '<h5 class="text-danger">¡' + stocks_plato + " últimas unidades!</h5>";
    html_element += "</div>";
    html_element += '<div class="oferta-compra">';
    html_element +=
      '<a href="form_pedido.html" class="boton-addpedido"><i class="fa fa-eye" aria-hidden="true"></i> Ver oferta</a>';
    html_element += "</div>";
    html_element += "</div>";
    html_element += "</div>";
    html_element += "</div>";

    contenedor.innerHTML += html_element;
  });

  if (modo == "filtro") {
    contenedor.style.display = "none";
    btn_inicio.style.display = "none";

    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 3,
      titulo: "Cargando...",
      detalle: "Buscando la mejor oferta para ti",
    });

    toggle_image_loading(true);

    setTimeout(() => {
      toggle_image_loading(false);

      // CERRAR MODAL DE CARGA
      cerrarModal(ID_modal);

      ipt_nom.value = "";
      ipt_det.value = "";

      setTimeout(() => {
        // MOSTRAR CONTENEDOR DE OFERTAS
        contenedor.style.display = "grid";
        // MOSTRAR BOTON INICIO
        btn_inicio.style.display = "block";
      }, 500);
    }, 2000);
  }
}

/*********** FUNCIONES QUE SE EJECUTAN AL CARGAR LA PAGINA ***********/

document.addEventListener("DOMContentLoaded", () => {
  obtener_all_ofertas();
});
