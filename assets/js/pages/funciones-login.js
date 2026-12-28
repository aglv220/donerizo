/**** FUNCIONES LOGIN ****/

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";

const frm_login = document.getElementById("frm-login");

// VALIDAR CAMPOS DE FORMULARIO DE LOGIN

function validar_inputs() {
  let campo1 = document.getElementById("txt-usuario").value;
  let campo2 = document.getElementById("txt-password").value;

  if (campo1 == "" && campo2 == "") {
    toggle_modal({ tipo_modal: 2, detalle: "Ingrese su usuario y contraseña" });
  } else if (campo1 == "" || campo2 == "") {
    toggle_modal({ tipo_modal: 2, detalle: "Ingrese los campos faltantes" });
  } else if (campo2.length < 8) {
    toggle_modal({
      tipo_modal: 2,
      detalle: "La contraseña debe ser mayor o igual a 8 caracteres",
    });
  } else {
    // INICIO DE SESIÓN CORRECTO

    function_success();
  }
}

function function_error() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de validación",
    detalle: "La contraseña ingresada es incorrecta",
  });
}

function function_noexist() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de validación",
    detalle: "El usuario ingresado no existe",
  });
}

function function_success() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 1,
    titulo: "Inicio de sesión correcto",
    detalle:
      "Usuario validado correctamente, será redireccionado a la página principal",
    hide_button: true,
  });

  frm_login.reset();

  setTimeout(() => {
    // REDIRECCIONAR A PAGINA PRINCIPAL
    location.href = "index.html";
  }, 1000);
}
