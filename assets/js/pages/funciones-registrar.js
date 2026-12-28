// VALIDAR CAMPOS DE FORMULARIO DE REGISTRO

// ID DE MODAL POR DEFECTO
let ID_modal = "modal-footer";

const frm_registrar = document.getElementById("frm-registrar");

function validar_tipodoc() {
  let select_tipdoc = document.getElementById("cbo-tipodoc").value;
  let input_nrodoc = document.getElementById("txt-documento");

  input_nrodoc.value = "";

  if (select_tipdoc == 1) {
    // SI ES DNI
    input_nrodoc.setAttribute("maxlength", 8);
  } else {
    // SI ES CARNET EXTRANJERIA
    input_nrodoc.setAttribute("maxlength", 9);
  }
}

function validar_inputs() {
  let txtnoms = document.getElementById("txt-nombres").value;
  let txtdocu = document.getElementById("txt-documento").value;
  let txtapes = document.getElementById("txt-apellidos").value;
  let txtemail = document.getElementById("txt-correo").value;
  let txtcelu = document.getElementById("txt-celular").value;
  let txtdire = document.getElementById("txt-direccion").value;
  let txtpass = document.getElementById("txt-password").value;
  let txtpassc = document.getElementById("txt-password-c").value;

  var v_nomb = txtnoms != "" ? true : false;
  var v_docu = txtdocu != "" ? true : false;
  var v_apes = txtapes != "" ? true : false;
  var v_emal = txtemail != "" ? true : false;
  var v_celu = txtcelu != "" ? true : false;
  var v_dire = txtdire != "" ? true : false;
  var v_pas1 = txtpass != "" ? true : false;
  var v_pas2 = txtpassc != "" ? true : false;

  // COMPARACION BOOLEANA DE LAS 2 CONTRASEÑAS
  var v_passigual = txtpass === txtpassc ? true : false;

  // VERIFICACION BOOLEANA DE LONGITUD DE DOCUMENTO
  var v_lengthdoc = txtdocu.length >= 8 && txtdocu.length < 10 ? true : false;

  // VERIFICACION BOOLEANA DE LONGITUD DE CELULAR
  var v_lengthcel = txtcelu.length == 9 ? true : false;

  // VERIFICACION BOOLEANA DE LONGITUD DE CONTRASEÑA
  var v_lengthpass = txtpass.length >= 8 && txtpassc.length >= 8 ? true : false;

  // VALIDAR QUE TODOS LOS INPUTS NO ESTEN VACIOS
  if (
    !v_nomb ||
    !v_docu ||
    !v_apes ||
    !v_emal ||
    !v_celu ||
    !v_dire ||
    !v_pas1 ||
    !v_pas2
  ) {
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      detalle: "Rellene los campos faltantes",
    });
  } else if (!v_passigual) {
    // VALIDAR SI LAS CONTRASEÑAS SON IGUALES
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      detalle: "Las contraseñas no coinciden",
    });
  } else if (!v_lengthpass) {
    // VALIDAR LA LONGITUD DE LA CONTRASEÑA
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      detalle: "Las contraseña debe tener como mínimo 8 caracteres",
    });
  } else if (!v_lengthdoc) {
    // VALIDAR LA LONGITUD DEL NRO. DE DOCUMENTO
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      detalle: "El número de documento debe tener entre 8 y 9 caracteres",
    });
  } else if (!v_lengthcel) {
    // VALIDAR LA LONGITUD DEL CELULAR
    toggle_modal({
      id_modal: ID_modal,
      tipo_modal: 2,
      detalle: "El número de celular debe tener 9 caracteres",
    });
  } else {
    // REDIRECCIONAR AL INICIO DE SESION

    function_success();
  }
}

function function_exist() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "El documento y/o correo ya se encuentra(n) registrado(s)",
  });
}

function function_success() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 1,
    titulo: "Registro completo",
    detalle:
      "Su usuario ha sido registrado con éxito, serás redireccionado al Login",
    hide_button: true,
  });

  frm_registrar.reset();

  setTimeout(() => {
    // REDIRECCIONAR A PAGINA DE LOGIN
    location.href = "login.html";
  }, 2500);
}

function function_error() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "Ha ocurrido un error al registrar los datos",
  });
}

function function_errordoc() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "El documento ingresado no es válido",
  });
}

function function_errorcelu() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "El celular ingresado no es válido",
  });
}

function function_errorpass() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "Las contraseñas no coinciden",
  });
}

function function_errorpasslong() {
  toggle_modal({
    id_modal: ID_modal,
    tipo_modal: 2,
    titulo: "Error de registro",
    detalle: "La longitud de la contraseña no cumple el mínimo requerido",
  });
}
