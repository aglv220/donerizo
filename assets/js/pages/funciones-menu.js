/**** FUNCIONES PAGINA: MENU ****/

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";

var platos_list_json_url = "json-data/plato/lista-platos.json";

// VALIDAR CAMPOS BUSQUEDA Y FILTRAR INFORMACIÓN

function filtrar_resultados() {
  let ipt_nom = document.getElementById("txt-nombre");
  let ipt_det = document.getElementById("txt-descripcion");
  let txtnom = ipt_nom.value;
  let txtdes = ipt_det.value;
  let ctnplatos = document.getElementById("div-ctn-platos");
  let btn_inicio = document.querySelector(".caja-enlace");

  if (txtnom == "" && txtdes == "") {
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      titulo: "¡Búsqueda incorrecta!",
      detalle: "Ingrese al menos un campo de búsqueda",
    });
  } else {
    // VALIDACION CONFORME

    fetch_json_file({
      url_fetch: platos_list_json_url,
      func_response: {
        success: "mostrar_platos",
      },
    });
  }
}

function obtener_all_platos() {
  fetch_json_file({
    url_fetch: platos_list_json_url,
    func_response: {
      success: "mostrar_platos",
    },
  });
}

function mostrar_platos(data, modo) {
  let contenedor = document.getElementById("div-ctn-platos");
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
    nomimg_plato = element.nomimg_p;

    html_element += '<div class="caja-producto">';
    html_element += '<img class="producto-imagen imagen-' + nomimg_plato + '">';
    html_element += '<div class="producto-fondo">';
    html_element += "<h4>" + nombre_plato + "</h4>";
    html_element += "<p>" + detall_plato + "</p>";
    html_element += '<div class="producto-precio">';
    html_element += "<span>";
    html_element += "<h5>S/. " + precog_plato + "</h5>";
    html_element += "</span>";
    html_element += "<span>";
    html_element += "<h5>S/. " + precof_plato + "</h5>";
    html_element += "</span>";
    html_element += "</div>";
    html_element +=
      '<a href="form_pedido.html" class="boton-addpedido"><i class="fa fa-cart-plus" aria-hidden="true"></i> Agregar al pedido</a>';
    html_element += "</div>";
    html_element += "</div >";

    contenedor.innerHTML += html_element;
  });

  if (modo == "filtro") {
    contenedor.style.display = "none";
    btn_inicio.style.display = "none";

    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 3,
      titulo: "Cargando...",
      detalle: "Buscando los mejores platos para ti",
    });

    toggle_image_loading(true);

    setTimeout(() => {
      toggle_image_loading(false);

      // CERRAR MODAL DE CARGA
      cerrarModal(ID_modal);

      ipt_nom.value = "";
      ipt_det.value = "";

      setTimeout(() => {
        // MOSTRAR CONTENEDOR DE PLATOS
        contenedor.style.display = "grid";
        // MOSTRAR BOTON INICIO
        btn_inicio.style.display = "block";
      }, 500);
    }, 2000);
  }
}

/*********** FUNCIONES QUE SE EJECUTAN AL CARGAR LA PAGINA ***********/

document.addEventListener("DOMContentLoaded", () => {
  obtener_all_platos();
});
