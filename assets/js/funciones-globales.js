/********** VARIABLES GLOBALES DE LA PAGINA ***********/

var pathname = window.location.pathname;
var data_path = pathname.split("/");
var root_path = "/" + data_path[1] + "/";
var url = window.location.href;
var page_name = getPageName(url);

// VARIABLES DE CONFIGURACION
var CFG_ID_modal_DEF = "modal-footer";

var CFG_OPTS_modal_DEF = {
  id_modal: CFG_ID_modal_DEF,
  tipo_modal: 1,
  titulo: "Información",
  detalle: "Detalle del modal",
  hide_button: false,
  auto_close: false,
  open_modal: true,
  delay_open: 0,
};

var CFG_OPTS_fetch_DEF = { url_fetch: "controller", data_params: [] };

var CFG_OPTS_frmdata_DEF = { url_controller: "controller", form_element: "" };

/********** FUNCIONES GLOBALES DE LA PAGINA **********/

function getPageName(url) {
  var index = url.lastIndexOf("/") + 1;
  var filenameWithExtension = url.substr(index);
  var filename = filenameWithExtension.split(".")[0];
  return filename;
}

// FUNCION PARA CONSUMIR URL DE CONTROLADORES

function fetch_controller(opts_fetch = CFG_OPTS_fetch_DEF) {
  let url_controller = root_path + opts_fetch.url_fetch;
  let data_fetch = opts_fetch.data_params;

  // OBTENER KEYS DE ARRAY
  keys_array = Object.keys(opts_fetch);

  fetch(url_controller, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data_fetch),
  })
    .then((response) => response.json())
    .then((result) => {
      val_modo = false;

      keys_result = Object.keys(result);

      if (keys_result.indexOf("modo") != -1) {
        val_modo = result.modo;
      }

      val_result = result.status;
      val_data = result.data;

      if (keys_array.indexOf("func_response") != -1) {
        func_response = opts_fetch.func_response;

        keys_funcresp = Object.keys(func_response);
        idx_funcresp = keys_funcresp.indexOf(val_result);

        if (idx_funcresp != -1) {
          exec_funcresp = Object.values(func_response)[idx_funcresp];

          window[exec_funcresp](val_data, val_modo);
        }
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}

function fetch_json_file(opts_fetch = CFG_OPTS_fetch_DEF) {
  let url_controller = root_path + opts_fetch.url_fetch;

  // OBTENER KEYS DE ARRAY
  keys_array = Object.keys(opts_fetch);

  fetch(url_controller, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.json())
    .then((result) => {
      val_modo = false;

      keys_result = Object.keys(result);

      if (keys_result.indexOf("modo") != -1) {
        val_modo = result.modo;
      }

      val_result = "success";
      val_data = result;

      if (keys_array.indexOf("func_response") != -1) {
        func_response = opts_fetch.func_response;

        keys_funcresp = Object.keys(func_response);
        idx_funcresp = keys_funcresp.indexOf(val_result);

        if (idx_funcresp != -1) {
          exec_funcresp = Object.values(func_response)[idx_funcresp];

          window[exec_funcresp](val_data, val_modo);
        }
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}

function submit_data_form(options_sdfrm = CFG_OPTS_frmdata_DEF) {
  let frm_elem = options_sdfrm.form_element;
  let url_ctrl = root_path + options_sdfrm.url_controller;

  frm_elem.addEventListener("submit", async function (e) {
    e.preventDefault();

    const frm_elem = e.target;

    const data_frm = new FormData(frm_elem);

    try {
      const respuesta = await fetch(url_ctrl, {
        method: "POST",
        body: data_frm,
      });

      if (!respuesta.ok) {
        throw new Error(`Error en el servidor: ${respuesta.status}`);
      }

      const json_result = await respuesta.json();

      if (json_result.status === "success") {
        frm_elem.reset();
      }

      console.log(json_result.mensaje);
    } catch (error) {
      console.error("Error en la petición:", error);
    }
  });
}

function send_data_form(options_sdfrm = CFG_OPTS_frmdata_DEF) {
  // OBTENER KEYS DE ARRAY
  keys_array = Object.keys(options_sdfrm);

  let frm_elem = options_sdfrm.form_element;
  let url_ctrl = root_path + options_sdfrm.url_controller;
  let func_exec = false;

  const data_frm = new FormData(frm_elem);

  try {
    fetch(url_ctrl, {
      method: "POST",
      body: data_frm,
    })
      .then((response) => response.json())
      .then((result) => {
        val_result = result.status;

        if (keys_array.indexOf("func_response") != -1) {
          func_response = options_sdfrm.func_response;

          keys_funcresp = Object.keys(func_response);
          idx_funcresp = keys_funcresp.indexOf(val_result);

          if (idx_funcresp != -1) {
            exec_funcresp = Object.values(func_response)[idx_funcresp];

            window[exec_funcresp]();
          }
        }
      })
      .catch((error) => {
        console.error("Error en el servidor:", error);
      });
  } catch (error) {
    console.error("Error en la petición:", error);
  }
}

// FUNCION PARA ABRIR MODAL

function toggle_modal(opts_modal = CFG_OPTS_modal_DEF) {
  // OBTENER KEYS DE ARRAY
  keys_modal = Object.keys(opts_modal);

  let open_mdl = true;
  let ID_mdl = "modal-footer";

  // VALIDAR SI EXISTE EL ATRIBUTO
  if (keys_modal.indexOf("id_modal") != -1) {
    ID_mdl = opts_modal.id_modal;
  }

  // ELEMENTO HTML MODAL
  let elem_mdl = document.getElementById(ID_mdl);

  if (keys_modal.indexOf("open_modal") != -1) {
    open_mdl = opts_modal.open_modal;
  }

  if (open_mdl) {
    // ABRIR MODAL

    let tipo_mdl = opts_modal.tipo_modal;
    let titl_mdl = false;
    let deta_mdl = false;
    let hbtn_mdl = false;
    let autc_mdl = false;
    let dlay_mdl = 0;

    if (keys_modal.indexOf("titulo") != -1) {
      titl_mdl = opts_modal.titulo;
    }

    if (keys_modal.indexOf("detalle") != -1) {
      deta_mdl = opts_modal.detalle;
    }

    if (keys_modal.indexOf("hide_button") != -1) {
      hbtn_mdl = opts_modal.hide_button;
    }

    if (keys_modal.indexOf("auto_close") != -1) {
      autc_mdl = opts_modal.auto_close;
    }

    if (keys_modal.indexOf("delay_open") != -1) {
      dlay_mdl = opts_modal.delay_open;
    }

    setTimeout(() => {
      // QUITAR CLASE DE MODAL OCULTO
      elem_mdl.classList.remove("hide-modal");
      // COLOCAR CLASE DE MODAL VISIBLE
      elem_mdl.classList.add("show-modal");
    }, dlay_mdl);

    change_config_modal(tipo_mdl, titl_mdl, deta_mdl, hbtn_mdl);

    if (autc_mdl) {
      setTimeout(() => {
        cerrarModal();
      }, 1000);
    }
  } else {
    // CERRAR MODAL
    // COLOCAR CLASE DE MODAL OCULTO
    elem_mdl.classList.add("hide-modal");
    // QUITAR CLASE DE MODAL VISIBLE
    elem_mdl.classList.remove("show-modal");
  }
}

// FUNCION PARA CERRAR MODAL

function cerrarModal(id_modal = CFG_ID_modal_DEF) {
  let elem_modal = document.getElementById(id_modal);

  let btn_cerrar_modal = document.getElementById("btnclose-modal");

  btn_cerrar_modal.setAttribute("onclick", "cerrarModal('modal-footer')");

  elem_modal.classList.add("hide-modal");

  setTimeout(() => {
    elem_modal.classList.remove("show-modal");
  }, 500);
}

// FUNCION PARA CAMBIAR EL CONTENIDO DEL MODAL

function change_config_modal(
  tipo_msg = 1,
  titulo,
  detalle,
  hide_button = false,
) {
  // TITULO DEL MODAL
  let titulo_modal = document.getElementById("titulo-modal");
  // CONTENIDO DEL MODAL
  let content_modal = document.getElementById("texto-modal");
  // IMAGEN DEL MODAL
  let imagen_modal = document.getElementById("imagen-modal");
  // BOTON CERRAR DEL MODAL
  let btnclose_modal = document.getElementById("btnclose-modal");
  // BOTON PEQUEÑO CERRAR DEL MODAL
  let btnminiclose_modal = document.querySelector("span.icon-close");

  if (titulo != false) {
    // INSERTAR CONTENIDO EN EL TITULO DEL MODAL
    titulo_modal.innerHTML = titulo;
  }

  titulo_modal.classList.remove("text-color-red");
  titulo_modal.classList.remove("text-color-green");
  titulo_modal.classList.remove("text-color-darkblue");

  titulo_modal.classList.remove("loading-infinite");

  btnclose_modal.innerHTML = "× Cerrar";
  btnclose_modal.classList.remove("btn-color-blue");
  btnclose_modal.style.display = "block";
  btnminiclose_modal.style.display = "none";

  if (tipo_msg == 1) {
    // SUCCESS - POSITIVO SIN ERRORES
    titulo_modal.classList.add("text-color-green");
    imagen_modal.setAttribute(
      "src",
      "assets/media/images/img-personaje-success.png",
    );
    btnclose_modal.setAttribute("onclick", "cerrarModal('modal-footer')");
  } else if (tipo_msg == 2) {
    // ERROR - SE ENCONTRO PROBLEMAS
    titulo_modal.classList.add("text-color-red");
    imagen_modal.setAttribute(
      "src",
      "assets/media/images/img-personaje-question.png",
    );
    btnclose_modal.setAttribute("onclick", "cerrarModal('modal-footer')");
  } else if (tipo_msg == 3) {
    // LOADING - CARGA DE PANTALLA
    titulo_modal.classList.add("text-color-darkblue");
    titulo_modal.classList.add("loading-infinite");
    btnclose_modal.style.display = "none";
    imagen_modal.setAttribute(
      "src",
      "assets/media/images/img-personaje-waiting.png",
    );
    btnclose_modal.setAttribute("onclick", "cerrarModal('modal-footer')");
  } else if (tipo_msg == 4) {
    // BOTON DE CONFIRMACION
    titulo_modal.classList.add("text-color-blue");
    imagen_modal.setAttribute(
      "src",
      "assets/media/images/img-personaje-goodbye.png",
    );
    btnclose_modal.innerHTML = "✓ Confirmar";
    btnclose_modal.classList.add("btn-color-blue");
    btnminiclose_modal.style.display = "block";
  }

  if (detalle != false) {
    // INSERTAR CONTENIDO EN EL DETALLE DEL MODAL
    content_modal.innerHTML = detalle;
  }

  if (hide_button && (tipo_msg == 1 || tipo_msg == 2)) {
    btnclose_modal.style.display = "none";
  }
}

// FUNCION PARA MOSTRAR IMAGEN DE CARGA

function toggle_image_loading(
  show_img = true,
  img_elem = ".imagen-responsiva img",
) {
  let image_element = document.querySelector(img_elem);

  if (show_img) {
    // MOSTRAR
    image_element.classList.remove("d-none");

    image_element.classList.add("d-block");
  } else {
    // OCULTAR
    image_element.classList.add("d-none");

    setTimeout(() => {
      image_element.classList.remove("d-block");
    }, 500);
  }
}

// FUNCION PARA ABRIR MENU RESPONSIVO OCULTO

function toggle_menuresp() {
  let lista_menu_qs = document.querySelector(".menu-hidden-rsp");

  let menu_icon = document.querySelector(".menu-icon");

  let status_lstmenu = document.querySelector(".menu-hidden-rsp.show-menu");

  let visible_txtsuperior = document
    .querySelector(".seccion_txt_superior")
    .checkVisibility();

  menu_icon.classList.remove("rsp-fonttype-1");
  menu_icon.classList.remove("rsp-fonttype-2");
  menu_icon.classList.remove("rsp-fonttype-3");
  menu_icon.classList.remove("rsp-fonttype-4");

  if (status_lstmenu != null) {
    // SI ESTA VISIBLE - SE OCULTA

    menu_icon.innerHTML = "☰";

    if (visible_txtsuperior) {
      // TAMAÑO DE PANTALLAS PEQUEÑAS
      menu_icon.classList.add("rsp-fonttype-1"); //fontsize = 2.5;
    } else {
      // SI ES PARA MOVILES
      menu_icon.classList.add("rsp-fonttype-2"); //fontsize = 5;
    }

    lista_menu_qs.classList.add("hide-menu");

    setTimeout(() => {
      lista_menu_qs.classList.remove("show-menu");
    }, 500);

    menu_icon.classList.add("menu-anim-rotation");
  } else {
    // SI ESTA OCULTO - SE MUESTRA

    menu_icon.innerHTML = "&times;"; // X

    if (visible_txtsuperior) {
      // TAMAÑO DE PANTALLAS PEQUEÑAS
      menu_icon.classList.add("rsp-fonttype-3"); //fontsize = 4.5;
    } else {
      // SI ES PARA MOVILES
      menu_icon.classList.add("rsp-fonttype-4"); //fontsize = 6;
    }

    lista_menu_qs.classList.remove("hide-menu");

    lista_menu_qs.classList.add("show-menu");

    menu_icon.classList.add("menu-anim-rotation");
  }

  setTimeout(() => {
    menu_icon.classList.remove("menu-anim-rotation");
  }, 500);
}

// FUNCIONES PARA COOKIES

function crear_cookie(name, value, days2expire, path) {
  var date = new Date();
  date.setTime(date.getTime() + days2expire * 24 * 60 * 60 * 1000);
  var expires = date.toUTCString();
  document.cookie =
    name +
    "=" +
    value +
    ";" +
    "expires=" +
    expires +
    ";" +
    "path=" +
    path +
    ";";
}

function leer_cookie(name) {
  var cookie_value = "",
    current_cookie = "",
    name_expr = name + "=",
    all_cookies = document.cookie.split(";"),
    n = all_cookies.length;

  for (var i = 0; i < n; i++) {
    current_cookie = all_cookies[i].trim();
    if (current_cookie.indexOf(name_expr) == 0) {
      cookie_value = current_cookie.substring(
        name_expr.length,
        current_cookie.length,
      );
      break;
    }
  }
  return cookie_value;
}

function validar_cookie(name) {
  cookie_value = leer_cookie(name);
  console.log(cookie_value);
}

/*======================================================*/
/********* FUNCIONES PARA ENVIO DE INFORMACIÓN  *********/
/*======================================================*/

const btn_suscribe_footer = document.getElementById("btn-suscribirse");

/*btn_suscribe_footer.addEventListener('click', () => {
});*/

const frm_suscripcion = document.getElementById("frm-suscripcion");

// FUNCION PARA BOTON DE SUSCRIPCION

function function_error() {
  toggle_modal({
    id_modal: "modal-footer",
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "Ha ocurrido un error al registrar los datos",
  });
}

function function_exist() {
  toggle_modal({
    id_modal: "modal-footer",
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "El correo ya se encuentra registrado",
  });
}

function function_success() {
  toggle_modal({
    id_modal: "modal-footer",
    tipo_modal: 1,
    titulo: "Suscripción completa",
    detalle: "Los datos fueron registrados correctamente",
  });
  document.getElementById("txt-correo-sub").value = "";
}

function validar_suscripcion() {
  let correo_suscrip = document.getElementById("txt-correo-sub").value;

  if (correo_suscrip == "") {
    // ERROR - CAMPOS VACIOS

    toggle_modal({
      id_modal: "modal-footer",
      tipo_modal: 2,
      titulo: "¡ERROR!",
      detalle: "Ingrese su correo electrónico",
    });
  } else {
    // SUCCESS - NO TIENE CAMPOS VACIOS
    function_success();
  }
}

/*********** FUNCIONES QUE SE EJECUTAN AL CARGAR LA PAGINA ***********/

document.addEventListener("DOMContentLoaded", () => {
  validar_session_cookie();
});
